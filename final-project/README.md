# 🤖 AI Resume Assistant

An **Intelligent Multi-Agent Resume Assistant** built with LangGraph, Next.js 14, FastAPI, ChromaDB, and Google Gemini.

> **Live Demo**: `https://your-app.vercel.app` ← *update after deployment*
> **GitHub**: `https://github.com/yourusername/ai-resume-assistant` ← *update after pushing*
> **Backend**: deployed on Railway (same repo, `/backend` directory)

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────┐
│           Next.js 14 Frontend (Vercel)           │
│  Chat UI · Dark/Light Theme · Agent Badges       │
│  Input box · Send button · Typing indicator      │
└──────────────────┬──────────────────────────────┘
                   │ REST API (POST /api/chat)
┌──────────────────▼──────────────────────────────┐
│        FastAPI Backend (Railway)                 │
└──────────────────┬──────────────────────────────┘
                   │
┌──────────────────▼──────────────────────────────┐
│        LangGraph Multi-Agent System              │
│                                                  │
│  ┌─────────────────────────────────────────┐    │
│  │     Agent 1: Supervisor (Router)        │    │
│  │  Reads query → routes to specialist     │    │
│  └──────┬──────────────┬──────────────┬───┘    │
│         │              │              │          │
│  ┌──────▼────┐  ┌──────▼────┐  ┌─────▼───┐    │
│  │ Agent 2:  │  │ Agent 3:  │  │ Clarify │    │
│  │ Resume RAG│  │ General AI│  │ Agent   │    │
│  │           │  │           │  │ (ELSE)  │    │
│  │ ChromaDB  │  │ Gemini    │  │         │    │
│  │ +Gemini   │  │ 1.5-flash │  │         │    │
│  └───────────┘  └───────────┘  └─────────┘    │
└─────────────────────────────────────────────────┘
```

### Agent Routing Logic
| Query Type | Agent Used |
|---|---|
| Resume, CV, career, skills, certifications | Resume RAG Agent (searches ChromaDB) |
| AI/ML concepts, frameworks, deep learning | General AI Agent (Gemini knowledge) |
| Off-topic / unclear | Clarify Agent (asks for clarification) |

---

## 🚀 Local Development

### Prerequisites
- Python 3.10+
- Node.js 18+
- Google Gemini API key → [Get one free here](https://aistudio.google.com/app/apikey)

### Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Edit .env → add your GEMINI_API_KEY
python main.py
# → Uvicorn running on http://localhost:8000
# → Swagger docs at http://localhost:8000/docs
```

### Frontend Setup
```bash
cd frontend
npm install
cp .env.local.example .env.local
# .env.local already has NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
npm run dev
# → App running on http://localhost:3000
```

### Test the agents
```bash
# Resume query → goes to Resume RAG Agent
curl -X POST http://localhost:8000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "What skills does a machine learning engineer have?", "conversation_history": []}'

# AI/ML query → goes to General AI Agent
curl -X POST http://localhost:8000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "How does attention mechanism work in transformers?", "conversation_history": []}'
```

---

## 🌐 Deployment

### Backend → Railway
1. Go to [railway.app](https://railway.app) → New Project → Deploy from GitHub
2. Set root directory to `backend`
3. Add environment variable: `GEMINI_API_KEY=your-key`
4. Generate domain → copy URL

### Frontend → Vercel
1. Go to [vercel.com](https://vercel.com) → New Project → Import GitHub repo
2. Set root directory to `frontend`
3. Add environment variable: `NEXT_PUBLIC_BACKEND_URL=https://your-railway-url`
4. Deploy → get live URL

---

## 🧪 Sample Queries to Try

**Resume queries (→ Resume RAG Agent):**
- "What skills does a machine learning engineer typically have?"
- "Show me experience examples for computer vision roles"
- "What certifications are common in AI engineering?"
- "What kind of projects do ML engineers work on?"

**AI/ML queries (→ General AI Agent):**
- "What is the difference between YOLO and Faster R-CNN?"
- "How does attention mechanism work in transformers?"
- "What are best practices for deploying ML models?"
- "Explain RAG systems and when to use them"

---

## 📁 Project Structure

```
ai-resume-assistant/
├── backend/
│   ├── agents/
│   │   └── multi_agent.py      # LangGraph: Supervisor + 3 agents
│   ├── data/
│   │   └── resumes.py          # 10 anonymized resume samples
│   ├── utils/
│   │   └── vector_store.py     # ChromaDB + Gemini embeddings
│   ├── main.py                 # FastAPI app + REST endpoints
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx        # Main chat page
│   │   │   └── api/chat/       # Next.js API proxy route
│   │   ├── components/
│   │   │   ├── chat/           # Header, Input, Messages, Typing
│   │   │   └── ui/             # Badge, Button, Tooltip
│   │   └── lib/                # API client + TypeScript types
│   └── package.json
├── LEARNING.md                 # Learning journal (750-1000 words)
└── README.md
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 (App Router), TypeScript, Tailwind CSS |
| Backend | FastAPI, Python 3.10+ |
| AI Orchestration | LangGraph (StateGraph with conditional routing) |
| LLM | Google Gemini 1.5 Flash |
| Vector DB | ChromaDB with Gemini text-embedding-001 |
| Deployment | Vercel (frontend) + Railway (backend) |
