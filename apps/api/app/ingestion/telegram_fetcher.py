import asyncio
import json
from datetime import datetime
from telethon import TelegramClient
from app.core.config import settings
from app.ingestion.telegram import TelegramIngestion

class TelegramJobFetcher:
    def __init__(self):
        self.api_id = settings.TELEGRAM_API_ID
        self.api_hash = settings.TELEGRAM_API_HASH
        self.phone = settings.TELEGRAM_PHONE
        self.channels = settings.TELEGRAM_CHANNELS
        self.client = None
        
    async def connect(self):
        """Connect to Telegram"""
        try:
            self.client = TelegramClient('session', self.api_id, self.api_hash)
            await self.client.start(phone=self.phone)
            print("✅ Connected to Telegram successfully!")
            return True
        except Exception as e:
            print(f"❌ Failed to connect to Telegram: {e}")
            return False
    
    async def fetch_jobs_from_channel(self, channel_name: str, limit: int = 30):
        """Fetch job messages from a Telegram channel"""
        try:
            # Get the channel entity
            entity = await self.client.get_entity(f"@{channel_name}")
            print(f"📡 Fetching from @{channel_name}...")
            
            # Get messages
            jobs = []
            count = 0
            
            async for message in self.client.iter_messages(entity, limit=limit):
                if message.text and self._is_job_message(message.text):
                    job_data = self._parse_job_message(message, channel_name)
                    if job_data:
                        jobs.append(job_data)
                        count += 1
                        print(f"   ✅ Found job #{count}: {job_data.get('title', 'Unknown')[:30]}...")
            
            print(f"📊 Found {len(jobs)} jobs from @{channel_name}")
            return jobs
            
        except Exception as e:
            print(f"❌ Error fetching from @{channel_name}: {e}")
            return []
    
    def _is_job_message(self, text: str) -> bool:
        """Check if message is a job posting"""
        job_keywords = [
            'hiring', 'vacancy', 'job', 'position', 'career',
            'ክፍት የስራ', 'ማስታወቂያ', 'መቅጠር', 'ስራ', 'ባንክ',
            'መሐንዲስ', 'ተቀጣሪ', 'ሹመት'
        ]
        text_lower = text.lower()
        return any(keyword in text_lower for keyword in job_keywords)
    
    def _parse_job_message(self, message, channel_name: str) -> dict:
        """Parse a job message into structured data"""
        text = message.text
        
        # Extract title
        title = self._extract_title(text)
        if not title:
            return None
        
        # Build job data
        job_data = {
            "external_id": f"telegram:{channel_name}:{message.id}",
            "source": "telegram",
            "channel": channel_name,
            "title": title,
            "company": self._extract_company(text),
            "location": self._extract_location(text),
            "description": text[:2000],
            "requirements": self._extract_requirements(text),
            "salary_range": self._extract_salary(text),
            "posted_at": message.date.isoformat() if message.date else None,
            "url": f"https://t.me/{channel_name}/{message.id}",
            "raw_html": None,
            "scraped_at": datetime.now().isoformat(),
            "ai_processed": False
        }
        
        return job_data
    
    def _extract_title(self, text: str) -> str:
        """Extract job title"""
        lines = text.split('\n')
        
        # Check for bold titles
        for line in lines[:5]:
            line = line.strip()
            if line.startswith('**') and line.endswith('**'):
                title = line.strip('*').strip()
                if len(title) > 3 and len(title) < 100:
                    return title
        
        # Check for "Job Title:"
        for line in lines[:5]:
            if 'Job Title:' in line:
                return line.split('Job Title:')[1].strip().strip('*').strip()
        
        # Check for "Position:"
        for line in lines[:5]:
            if 'Position:' in line:
                return line.split('Position:')[1].strip().strip('*').strip()
        
        # Use first non-empty line if it looks like a title
        for line in lines[:3]:
            line = line.strip()
            if len(line) > 5 and len(line) < 100 and ':' not in line:
                return line
        
        return "Unknown Position"
    
    def _extract_company(self, text: str) -> str:
        """Extract company name"""
        lines = text.split('\n')
        
        # Check for company patterns
        for line in lines[:10]:
            line = line.strip()
            if 'Company:' in line:
                return line.split('Company:')[1].split('\n')[0].strip().strip('*').strip()
            if 'at ' in line and len(line) < 50:
                parts = line.split('at ')
                if len(parts) > 1:
                    return parts[1].strip().strip('*').strip()
            if 'PLC' in line or 'S.C' in line or 'Company' in line:
                if len(line) < 50:
                    return line.strip().strip('*').strip()
        
        return "Unknown Company"
    
    def _extract_location(self, text: str) -> str:
        """Extract location"""
        lines = text.split('\n')
        
        for line in lines[:10]:
            line = line.strip()
            if 'Location:' in line:
                return line.split('Location:')[1].split('\n')[0].strip().strip('*').strip()
            if 'Addis Ababa' in line:
                return "Addis Ababa, Ethiopia"
            if 'Ethiopia' in line:
                return "Ethiopia"
        
        return "Ethiopia"
    
    def _extract_requirements(self, text: str) -> str:
        """Extract requirements"""
        lines = text.split('\n')
        requirements = []
        
        found_requirements = False
        for line in lines:
            line = line.strip()
            if 'Requirements:' in line or 'Qualification:' in line or 'Education:' in line:
                found_requirements = True
                continue
            if found_requirements and line and not line.startswith('**') and not line.startswith('•'):
                if len(line) > 5:
                    requirements.append(line)
        
        return ' '.join(requirements) if requirements else ""
    
    def _extract_salary(self, text: str) -> str:
        """Extract salary"""
        lines = text.split('\n')
        
        for line in lines[:15]:
            line = line.strip()
            if 'Salary:' in line:
                return line.split('Salary:')[1].split('\n')[0].strip().strip('*').strip()
            if 'ETB' in line and 'Monthly' in line:
                parts = line.split('ETB')
                if len(parts) > 1:
                    return f"{parts[0].strip()} ETB"
            if 'Birr' in line:
                return line.strip()
        
        return ""
    
    async def fetch_all_channels(self, limit: int = 30):
        """Fetch jobs from all configured channels"""
        all_jobs = []
        
        print(f"\n🔍 Fetching jobs from {len(self.channels)} channels...")
        print("=" * 50)
        
        for channel in self.channels:
            jobs = await self.fetch_jobs_from_channel(channel, limit)
            all_jobs.extend(jobs)
            
            # Wait to avoid rate limiting
            await asyncio.sleep(2)
        
        print("=" * 50)
        print(f"📊 Total jobs fetched: {len(all_jobs)}")
        return all_jobs
    
    async def fetch_and_store(self, limit: int = 30):
        """Fetch jobs from Telegram and store in Supabase"""
        print("\n🚀 Starting Telegram Job Fetcher")
        print("=" * 50)
        
        # Connect to Telegram
        if not await self.connect():
            return {"inserted": 0, "total": 0, "error": "Connection failed"}
        
        try:
            # Fetch jobs
            jobs = await self.fetch_all_channels(limit)
            
            if not jobs:
                print("❌ No jobs found")
                return {"inserted": 0, "total": 0}
            
            # Store jobs in database
            print(f"\n💾 Storing {len(jobs)} jobs in database...")
            result = await TelegramIngestion.ingest_jobs_from_json(jobs)
            
            print(f"✅ Successfully stored {result['inserted']} new jobs")
            return result
            
        except Exception as e:
            print(f"❌ Error: {e}")
            return {"inserted": 0, "total": 0, "error": str(e)}
        finally:
            await self.disconnect()
    
    async def disconnect(self):
        """Disconnect from Telegram"""
        if self.client:
            await self.client.disconnect()
            print("\n🔌 Disconnected from Telegram")