import os
import re
import time
import logging
from datetime import datetime, timezone
from typing import List, Optional

import requests
import pdfplumber
from pydantic import BaseModel, Field

from app import config

logger = logging.getLogger(__name__)


class PageData(BaseModel):
    page_number: int
    text: str
    chars: int
    words: int


class ParseResult(BaseModel):
    url: str
    success: bool
    pages: List[PageData] = Field(default_factory=list)
    total_pages: int = 0
    total_chars: int = 0
    total_words: int = 0
    pdf_size_bytes: int = 0
    error: Optional[str] = None
    extracted_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

    @property
    def full_text(self) -> str:
        return "\n\n".join(p.text for p in self.pages if p.text)


class PDFParser:
    _default_headers = {
        "User-Agent": (
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
            "AppleWebKit/537.36 (KHTML, like Gecko) "
            "Chrome/120.0.0.0 Safari/537.36"
        ),
        "Accept": "application/pdf,application/octet-stream,*/*",
    }

    def __init__(
        self,
        timeout: int = config.REQUEST_TIMEOUT,
        max_retries: int = config.MAX_RETRIES,
        min_text_length: int = config.MIN_TEXT_LENGTH,
        headers: Optional[dict] = None,
    ):
        self.timeout = timeout
        self.max_retries = max_retries
        self.min_text_length = min_text_length
        self.session = requests.Session()
        self.session.headers.update(headers or self._default_headers)

    @staticmethod
    def _clean_text(text: str) -> str:
        if not text:
            return ""
        text = re.sub(r"\n{3,}", "\n\n", text)
        text = text.replace("\x0c", "\n")
        text = re.sub(r"(\w)-\n(\w)", r"\1\2", text)
        text = re.sub(r" +", " ", text)
        return text.strip()

    def _download(self, url: str) -> Optional[bytes]:
        last_error = None
        for attempt in range(1, self.max_retries + 1):
            try:
                resp = self.session.get(url, timeout=self.timeout, allow_redirects=True)
                resp.raise_for_status()
                return resp.content
            except requests.RequestException as exc:
                last_error = str(exc)
                if attempt < self.max_retries:
                    time.sleep(2 ** attempt)
        logger.error(f"Download failed after {self.max_retries} attempts: {last_error}")
        return None

    def process(self, url: str) -> ParseResult:
        result = ParseResult(url=url, success=False)
        pdf_bytes = self._download(url)

        if pdf_bytes is None:
            result.error = "Failed to download PDF after maximum retries"
            return result

        result.pdf_size_bytes = len(pdf_bytes)
        temp_path = config.OUTPUT_DIR / f".tmp_{os.getpid()}_{int(time.time() * 1000)}.pdf"

        try:
            temp_path.write_bytes(pdf_bytes)
            with pdfplumber.open(temp_path) as pdf:
                result.total_pages = len(pdf.pages)
                for i, page in enumerate(pdf.pages, 1):
                    raw = page.extract_text() or ""
                    clean = self._clean_text(raw)
                    result.pages.append(
                        PageData(
                            page_number=i,
                            text=clean,
                            chars=len(clean),
                            words=len(clean.split()) if clean else 0,
                        )
                    )
                    result.total_chars += len(clean)
                    result.total_words += len(clean.split()) if clean else 0

            if result.total_chars < self.min_text_length:
                result.error = "Extracted text is very short; possible scanned/image PDF"

            result.success = True

        except Exception as exc:
            result.error = f"PDF parsing failed: {exc}"
            logger.exception("PDF parsing error")
        finally:
            if temp_path.exists():
                temp_path.unlink()

        return result