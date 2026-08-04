import asyncio
import json
import sys
from app.ingestion.telegram import TelegramIngestion

async def main():
    print("🔄 Starting job ingestion...")
    
    # Read JSON file if provided as argument
    if len(sys.argv) > 1:
        with open(sys.argv[1], 'r') as f:
            json_data = json.load(f)
    else:
        print("❌ Please provide JSON file path")
        print("Usage: python ingest_jobs.py jobs.json")
        return
    
    result = await TelegramIngestion.ingest_jobs_from_json(json_data)
    print(f"✅ Ingested {result['inserted']} jobs out of {result['total']}")

if __name__ == "__main__":
    asyncio.run(main())