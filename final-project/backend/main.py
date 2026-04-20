"""
FastAPI Backend for AI Resume Assistant
Exposes REST API for the multi-agent system
"""
import os
from typing import List, Optional
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv

load_dotenv()

# Import multi-agent system
import sys
sys.path.append(os.path.dirname(os.path.abspath(__file__)))
from agents.multi_agent import process_query

# ─── App Setup ───────────────────────────────────────────────────────────────

app = FastAPI(
    title="AI Resume Assistant API",
    description="Multi-agent AI system with Resume RAG and General AI capabilities",
    version="1.0.0"
)

# CORS - allow Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "https://*.vercel.app",
        os.getenv("FRONTEND_URL", "http://localhost:3000")
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ─── Request/Response Models ──────────────────────────────────────────────────

class Message(BaseModel):
    role: str  # "user" or "assistant"
    content: str


class ChatRequest(BaseModel):
    message: str
    conversation_history: Optional[List[Message]] = []


class ChatResponse(BaseModel):
    response: str
    agent_used: str
    route: str
    reasoning: str
    retrieved_docs_count: int


# ─── Routes ───────────────────────────────────────────────────────────────────

@app.get("/")
async def root():
    return {
        "status": "ok",
        "message": "AI Resume Assistant API is running",
        "endpoints": {
            "chat": "POST /api/chat",
            "health": "GET /api/health"
        }
    }


@app.get("/api/health")
async def health_check():
    api_key = os.getenv("GROQ_API_KEY")
    return {
        "status": "healthy",
        "groq_configured": bool(api_key and len(api_key) > 10),
        "agents": ["supervisor", "resume_rag", "general_ai", "clarify"], "llm": "llama-3.1-8b-instant (Groq)"
    }


@app.post("/api/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """Main chat endpoint - routes through multi-agent system."""

    # Validate API key
    if not os.getenv("GROQ_API_KEY"):
        raise HTTPException(
            status_code=500,
            detail="GROQ_API_KEY not configured on server"
        )

    if not request.message.strip():
        raise HTTPException(status_code=400, detail="Message cannot be empty")

    try:
        # Convert message history to dicts
        history = [
            {"role": msg.role, "content": msg.content}
            for msg in (request.conversation_history or [])
        ]

        # Process through multi-agent system
        result = process_query(
            query=request.message,
            conversation_history=history
        )

        return ChatResponse(**result)

    except Exception as e:
        print(f"Error processing query: {e}")
        raise HTTPException(
            status_code=500,
            detail=f"Error processing your request: {str(e)}"
        )


# ─── Run Server ───────────────────────────────────────────────────────────────

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=port,
        reload=True,
        log_level="info"
    )
