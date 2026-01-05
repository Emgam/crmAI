import os
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from gemini_engine import GeminiEngine
from dotenv import load_dotenv
import uvicorn

# Load environment variables from .env file
load_dotenv()

app = FastAPI(title="CrmAI Local AI Service")

# Initialize Gemini AI Engine (One-time load on startup)
try:
    ai_engine = GeminiEngine()
    print("[OK] AI Service ready")
except Exception as e:
    print(f"[ERROR] Failed to initialize AI engine: {e}")
    ai_engine = None

class AnalysisRequest(BaseModel):
    text: str

class AnalysisResponse(BaseModel):
    priority: str
    summary: str
    keywords: list[str]

@app.get("/health")
def health():
    return {
        "status": "ok", 
        "engine": "gemini",
        "model_loaded": ai_engine is not None
    }

@app.post("/analyze", response_model=AnalysisResponse)
async def analyze_text(request: AnalysisRequest):
    if not ai_engine:
        raise HTTPException(
            status_code=503, 
            detail="AI engine not initialized. Check API key configuration."
        )
    
    if not request.text:
        return {
            "priority": "Low",
            "summary": "No data provided.",
            "keywords": []
        }
    
    try:
        result = ai_engine.analyze(request.text)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


if __name__ == "__main__":
    uvicorn.run(app, host="127.0.0.1", port=8000)
