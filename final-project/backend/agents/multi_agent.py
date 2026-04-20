"""
Multi-Agent System using LangGraph + Groq (llama-3.1-8b-instant)
Implements: Supervisor Agent, Resume RAG Agent, General AI Agent, Clarify Agent
"""
import os
import json
from typing import TypedDict, Literal, List

from langchain_groq import ChatGroq
from langchain_core.messages import HumanMessage, SystemMessage, AIMessage
from langchain_core.documents import Document
from langgraph.graph import StateGraph, END

import sys
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from utils.vector_store import get_retriever


# ─── LLM Factory ─────────────────────────────────────────────────────────────

def get_llm(temperature=0.0):
    """Returns Groq LLM using llama-3.1-8b-instant (free, fast, no quota issues)."""
    return ChatGroq(
        api_key=os.getenv("GROQ_API_KEY", ""),
        model="llama-3.1-8b-instant",
        temperature=temperature,
        max_tokens=1024
    )


# ─── State Definition 

class AgentState(TypedDict):
    messages: List[dict]       # Full conversation history
    query: str                 # Current user query
    route: str                 # "resume_rag" | "general_ai" | "clarify"
    retrieved_docs: List[str]  # Retrieved resume context (RAG only)
    response: str              # Final response text
    agent_used: str            # Which agent responded (shown in UI)
    reasoning: str             # Supervisor routing reasoning (shown in UI)


# ─── Agent 1: Supervisor / Router ─────────────────────────────────────────────

SUPERVISOR_SYSTEM_PROMPT = """You are a routing supervisor for an AI Resume Assistant.

Analyze the user query and route it to the correct agent.

ROUTING RULES:
- Route to "resume_rag" for: resumes, CVs, job applications, career advice, skills in specific roles, certifications, experience examples, salary, hiring, interview tips
- Route to "general_ai" for: AI/ML concepts, deep learning, neural networks, transformers, LLMs, PyTorch, TensorFlow, model deployment, MLOps, research trends
- Route to "clarify" ONLY if completely unrelated to both resumes AND AI/ML

Respond with ONLY valid JSON, no extra text:
{"route": "resume_rag", "reasoning": "brief reason"}"""


def supervisor_agent(state: AgentState) -> AgentState:
    """Agent 1: Routes query to correct specialist agent using LLM + keyword fallback."""
    llm = get_llm(temperature=0.0)

    messages = [
        SystemMessage(content=SUPERVISOR_SYSTEM_PROMPT),
        HumanMessage(content=f"Route this query: {state['query']}")
    ]

    response = llm.invoke(messages)

    try:
        raw = response.content.strip()
        if "```" in raw:
            raw = raw.split("```")[1]
            if raw.startswith("json"):
                raw = raw[4:]
        result = json.loads(raw.strip())
        route = result.get("route", "general_ai")
        reasoning = result.get("reasoning", "Routed by supervisor")
        if route not in ("resume_rag", "general_ai", "clarify"):
            route = "general_ai"
    except Exception:
        # Keyword fallback if JSON parsing fails
        q = state["query"].lower()
        resume_kw = ["resume", "cv", "career", "job", "skill", "experience",
                     "certification", "hire", "role", "salary", "interview", "linkedin"]
        ai_kw = ["ai", "machine learning", "deep learning", "neural", "transformer",
                 "model", "algorithm", "pytorch", "tensorflow", "llm", "gpt", "bert",
                 "attention", "yolo", "cnn", "rnn", "deployment", "mlops"]
        r = sum(1 for k in resume_kw if k in q)
        a = sum(1 for k in ai_kw if k in q)
        route = "resume_rag" if r > a else "general_ai"
        reasoning = f"Keyword fallback (resume:{r}, ai:{a})"

    return {**state, "route": route, "reasoning": reasoning}


def route_decision(state: AgentState) -> Literal["resume_rag", "general_ai", "clarify"]:
    """LangGraph conditional edge — decides which node runs next."""
    return state["route"]


# ─── Agent 2: Resume RAG Agent ────────────────────────────────────────────────

RESUME_RAG_SYSTEM_PROMPT = """You are an expert career advisor with access to a database of anonymized AI/ML professional resumes.

Answer questions about resumes, careers, skills, and job roles using the retrieved context below.

Rules:
- Use the context to give specific, data-backed answers
- Never reveal personal information (all data is anonymized)
- Give practical, actionable advice
- Organize responses clearly

Retrieved resume context:
{context}"""


def resume_rag_agent(state: AgentState) -> AgentState:
    """Agent 2: Retrieves relevant resume chunks from ChromaDB, generates response."""
    groq_key = os.getenv("GROQ_API_KEY", "")

    # Retrieve relevant documents from ChromaDB
    try:
        retriever = get_retriever(groq_key, k=4)
        docs: List[Document] = retriever.invoke(state["query"])
        context = "\n\n---\n\n".join([doc.page_content for doc in docs])
        retrieved_texts = [doc.page_content for doc in docs]
    except Exception as e:
        context = "Resume database temporarily unavailable. Using general knowledge."
        retrieved_texts = []
        print(f"[RAG] Retriever error: {e}")

    llm = get_llm(temperature=0.7)
    messages = [SystemMessage(content=RESUME_RAG_SYSTEM_PROMPT.format(context=context))]

    # Add conversation history (last 6 messages)
    for msg in state.get("messages", [])[:-1][-6:]:
        if msg["role"] == "user":
            messages.append(HumanMessage(content=msg["content"]))
        elif msg["role"] == "assistant":
            messages.append(AIMessage(content=msg["content"]))

    messages.append(HumanMessage(content=state["query"]))
    response = llm.invoke(messages)

    return {
        **state,
        "response": response.content,
        "retrieved_docs": retrieved_texts,
        "agent_used": "Resume RAG Agent"
    }


# ─── Agent 3: General AI Knowledge Agent ──────────────────────────────────────

GENERAL_AI_SYSTEM_PROMPT = """You are an expert AI/ML educator and practitioner.

Your expertise:
- Deep Learning: CNNs, RNNs, Transformers, Diffusion Models, GANs
- NLP & LLMs: BERT, GPT, LLaMA, RAG, fine-tuning, prompt engineering
- Computer Vision: YOLO, Faster R-CNN, ViT, CLIP
- Reinforcement Learning: DQN, PPO, RLHF
- MLOps: deployment, monitoring, CI/CD for ML
- Frameworks: PyTorch, TensorFlow, JAX, Hugging Face, LangChain, LangGraph
- Current trends: LLMs, multimodal AI, AI agents

Give accurate, well-structured, technically precise answers."""


def general_ai_agent(state: AgentState) -> AgentState:
    """Agent 3: Answers general AI/ML questions using Groq LLM knowledge."""
    llm = get_llm(temperature=0.7)
    messages = [SystemMessage(content=GENERAL_AI_SYSTEM_PROMPT)]

    for msg in state.get("messages", [])[:-1][-6:]:
        if msg["role"] == "user":
            messages.append(HumanMessage(content=msg["content"]))
        elif msg["role"] == "assistant":
            messages.append(AIMessage(content=msg["content"]))

    messages.append(HumanMessage(content=state["query"]))
    response = llm.invoke(messages)

    return {
        **state,
        "response": response.content,
        "retrieved_docs": [],
        "agent_used": "General AI Agent"
    }


# ─── Clarify Agent (ELSE branch per task spec) ───────────────────────────────

def clarify_agent(state: AgentState) -> AgentState:
    """Handles off-topic queries — asks for clarification (ELSE branch)."""
    return {
        **state,
        "response": (
            "I'm specialized in two areas — feel free to ask me anything about:\n\n"
            "**Resume & Career** — skills, experience, certifications, career paths, "
            "what a typical AI/ML resume looks like, job application tips\n\n"
            "**AI/ML Knowledge** — machine learning concepts, deep learning, transformers, "
            "model architectures, frameworks, deployment best practices\n\n"
            "What would you like to know?"
        ),
        "retrieved_docs": [],
        "agent_used": "Supervisor Agent"
    }


# ─── Build LangGraph Workflow ─────────────────────────────────────────────────

def build_agent_graph():
    """Build and compile the LangGraph StateGraph with conditional routing."""
    graph = StateGraph(AgentState)

    # Register nodes
    graph.add_node("supervisor", supervisor_agent)
    graph.add_node("resume_rag", resume_rag_agent)
    graph.add_node("general_ai", general_ai_agent)
    graph.add_node("clarify", clarify_agent)

    # Entry point → always supervisor first
    graph.set_entry_point("supervisor")

    # Conditional routing from supervisor
    graph.add_conditional_edges(
        "supervisor",
        route_decision,
        {
            "resume_rag": "resume_rag",
            "general_ai": "general_ai",
            "clarify": "clarify"
        }
    )

    # All agents end the graph
    graph.add_edge("resume_rag", END)
    graph.add_edge("general_ai", END)
    graph.add_edge("clarify", END)

    return graph.compile()


# Global graph instance (compiled once, reused per request)
_compiled_graph = None


def get_graph():
    global _compiled_graph
    if _compiled_graph is None:
        _compiled_graph = build_agent_graph()
    return _compiled_graph


def process_query(query: str, conversation_history: List[dict]) -> dict:
    """Main entry point — process user query through multi-agent system."""
    graph = get_graph()
    messages = conversation_history + [{"role": "user", "content": query}]

    result = graph.invoke({
        "messages": messages,
        "query": query,
        "route": "",
        "retrieved_docs": [],
        "response": "",
        "agent_used": "",
        "reasoning": ""
    })

    return {
        "response": result["response"],
        "agent_used": result["agent_used"],
        "route": result["route"],
        "reasoning": result["reasoning"],
        "retrieved_docs_count": len(result.get("retrieved_docs", []))
    }
