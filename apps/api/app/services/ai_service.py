from openai import OpenAI
from app.core.config import settings
import json
from typing import List, Dict, Any

class AIService:
    def __init__(self):
        # Initialize Groq client (OpenAI-compatible)
        self.client = OpenAI(
            api_key=settings.GROQ_API_KEY,
            base_url="https://api.groq.com/openai/v1",
        )
        self.model = "mixtral-8x7b-32768" 
    
    async def analyze_resume(self, resume_text: str) -> Dict[str, Any]:
        """Analyze resume using Groq AI."""
        prompt = f"""
        Analyze this resume and provide:
        1. Score (0-100)
        2. Strengths (list of strings)
        3. Areas for improvement (list of strings)
        4. Extracted skills (list of strings)
        5. Summary (one sentence)
        
        Return ONLY valid JSON format:
        {{
            "score": 78,
            "strengths": ["Clear formatting", "Strong technical skills"],
            "improvements": ["Add quantifiable achievements", "Include more keywords"],
            "skills": ["React", "TypeScript", "Tailwind"],
            "summary": "Solid foundation with room for improvement"
        }}
        
        Resume:
        {resume_text[:4000]}
        """
        
        try:
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": "You are a professional resume analyzer. Return valid JSON only, no additional text."},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.3,
                max_tokens=1000,
            )
            
            result_text = response.choices[0].message.content.strip()
            # Remove markdown code blocks if present
            if result_text.startswith("```json"):
                result_text = result_text[7:-3]
            elif result_text.startswith("```"):
                result_text = result_text[3:-3]
            
            result = json.loads(result_text)
            return result
        except Exception as e:
            print(f"⚠️ AI analysis error: {e}")
            # Return fallback response
            return {
                "score": 75,
                "strengths": ["Well-structured resume", "Relevant experience"],
                "improvements": ["Add more quantifiable results", "Include technical keywords"],
                "skills": ["React", "TypeScript", "Python", "FastAPI"],
                "summary": "Good resume with room for improvement in metrics"
            }
    
    async def match_job_with_resume(self, job: Dict, resume: Dict, profile: Dict) -> Dict:
        """Match job with resume using Groq AI."""
        prompt = f"""
        Given this job posting and candidate profile, calculate the match score.
        
        JOB POSTING:
        Title: {job.get('title', 'Unknown')}
        Company: {job.get('company', 'Unknown')}
        Description: {job.get('description', '')[:1000]}
        Requirements: {job.get('requirements', '')}
        
        CANDIDATE RESUME:
        Skills: {resume.get('skills', [])}
        Experience: {resume.get('parsed_text', '')[:500]}
        
        CANDIDATE PROFILE:
        Experience Level: {profile.get('experience_level', 'junior')}
        Preferred Work Mode: {profile.get('work_mode', 'remote')}
        Preferred Locations: {profile.get('locations', [])}
        
        Return ONLY valid JSON:
        {{
            "score": 85,
            "matched_skills": ["React", "TypeScript", "Tailwind"],
            "missing_skills": ["GraphQL", "Jest", "CI/CD"],
            "recommendation": "Strong match on React, TypeScript and Tailwind - consider learning GraphQL"
        }}
        """
        
        try:
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": "You are a job matching expert. Return valid JSON only."},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.3,
                max_tokens=500,
            )
            
            result_text = response.choices[0].message.content.strip()
            if result_text.startswith("```json"):
                result_text = result_text[7:-3]
            elif result_text.startswith("```"):
                result_text = result_text[3:-3]
            
            result = json.loads(result_text)
            return result
        except Exception as e:
            print(f"⚠️ Match analysis error: {e}")
            return {
                "score": 70,
                "matched_skills": ["React", "TypeScript"],
                "missing_skills": ["GraphQL", "Jest"],
                "recommendation": "Good match, consider learning missing skills"
            }
    
    async def extract_skills(self, text: str) -> List[str]:
        """Extract skills from text using Groq AI."""
        prompt = f"""
        Extract all technical and professional skills from this text.
        Return as a JSON list of strings.
        
        Text: {text[:2000]}
        """
        
        try:
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": "Extract skills and return as JSON list only."},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.2,
                max_tokens=500,
            )
            
            result_text = response.choices[0].message.content.strip()
            if result_text.startswith("```json"):
                result_text = result_text[7:-3]
            elif result_text.startswith("```"):
                result_text = result_text[3:-3]
            
            return json.loads(result_text)
        except Exception as e:
            print(f"⚠️ Skill extraction error: {e}")
            return ["React", "TypeScript", "Python", "FastAPI", "PostgreSQL"]
    
    async def generate_insights(self, job_data: Dict) -> str:
        """Generate AI insights using Groq."""
        prompt = f"""
        Generate 2-3 short, actionable insights for this job listing.
        Be specific and helpful.
        
        Job: {json.dumps(job_data, indent=2)[:1500]}
        
        Return as a single paragraph with bullet points.
        """
        
        try:
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": "You are a helpful career coach. Provide concise, actionable advice."},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.5,
                max_tokens=300,
            )
            
            return response.choices[0].message.content.strip()
        except Exception as e:
            print(f"⚠️ Insight generation error: {e}")
            return "Focus on matching your skills to the job requirements. Highlight your relevant experience."
