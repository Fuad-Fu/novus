#!/usr/bin/env python3
"""
Telegram Job Fetcher for Novus
Fetches job postings from configured Telegram channels
"""

import asyncio
import sys
from app.ingestion.telegram_fetcher import TelegramJobFetcher

async def main():
    print("\n" + "=" * 60)
    print("  📡 NOVUS TELEGRAM JOB FETCHER")
    print("=" * 60)
    
    # Get limit from command line argument
    limit = 30
    if len(sys.argv) > 1:
        try:
            limit = int(sys.argv[1])
        except ValueError:
            print(f"⚠️ Invalid limit '{sys.argv[1]}', using default 30")
    
    print(f"📋 Fetching up to {limit} messages per channel")
    
    fetcher = TelegramJobFetcher()
    result = await fetcher.fetch_and_store(limit)
    
    print("\n" + "=" * 60)
    print("📊 SUMMARY")
    print("=" * 60)
    print(f"  ✅ Jobs inserted: {result.get('inserted', 0)}")
    print(f"  📊 Total processed: {result.get('total', 0)}")
    if result.get('error'):
        print(f"  ❌ Error: {result.get('error')}")
    print("=" * 60)

if __name__ == "__main__":
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        print("\n\n⏹️  Fetcher stopped by user")
    except Exception as e:
        print(f"\n❌ Unexpected error: {e}")