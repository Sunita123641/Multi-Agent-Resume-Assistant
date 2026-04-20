# Learning Journal — AI Resume Assistant


---

## Learning Path

### Technologies That Were New to Me

This project required learning several technologies from scratch or deepening existing knowledge:

**LangGraph** was the most significant new technology. I started with the official LangGraph documentation and tutorials. The key mental model shift was thinking in terms of a state machine — nodes are functions, edges define transitions, and a shared `TypedDict` state flows through the graph. The `StateGraph`, `add_node`, `add_edge`, and `add_conditional_edges` APIs took time to internalize. I learned that `compile()` locks the graph structure, and that conditional edges require a separate routing function that reads from state and returns a string matching the edge keys.

**RAG (Retrieval Augmented Generation)** was another major learning area. I studied the LangChain RAG documentation and the ChromaDB getting-started guide. The core insight was: embed text into vectors → store in a vector DB → at query time, embed the query → find similar vectors → inject the matching text as context into the LLM prompt. Chunking strategy matters — I used `RecursiveCharacterTextSplitter` with 1000-token chunks and 100-token overlap to preserve semantic context across chunk boundaries.

**ChromaDB** was new. I learned how to create persistent collections, use OpenAI's `text-embedding-3-small` model for embeddings, and use LangChain's `Chroma` wrapper for easy integration with the retriever interface.

**Next.js 14 App Router** replaced the Pages Router pattern I was familiar with. The `app/` directory structure, `layout.tsx`, and server components were new concepts. I learned that `'use client'` is required for any component using hooks or browser APIs.

---

## AI Tools Used


### GitHub Copilot
Very useful for boilerplate: the FastAPI request/response models, Pydantic schemas, and Tailwind class combinations. I always reviewed the suggestions critically — Copilot sometimes suggested outdated LangChain APIs (the v0.1 `from langchain.chat_models` imports vs the newer `langchain_openai`).

### v0.dev
I used v0.dev to prototype the chat UI layout. I took the generated structure and rewrote the CSS from scratch using Tailwind to match my dark design aesthetic. The AI-generated UI was functional but generic — I spent significant time customizing the color scheme, typography (Outfit font), and the agent badge system.

---

## Design Decisions

**Multi-file backend structure**: I separated concerns into `agents/`, `data/`, and `utils/` directories rather than one monolithic file. This made testing each component independently much easier.

**Supervisor routing with JSON output**: The supervisor agent returns structured JSON (`{"route": "...", "reasoning": "..."}`) rather than freeform text. This is more reliable than regex parsing and handles edge cases with a keyword-based fallback when JSON parsing fails.

**Document-per-section strategy**: Instead of embedding entire resumes as one document, I split each resume into three documents (skills, experience, education/projects). This improves retrieval precision — a query about certifications retrieves the skills section without pulling irrelevant experience text.

**FastAPI over Flask**: FastAPI's automatic OpenAPI docs (`/docs`) made it much easier to test the multi-agent API during development without building the frontend first.

---

## Challenges & Solutions

**Challenge 1: ChromaDB persistence across restarts**
The vector store wasn't reloading between server restarts, causing re-embedding on every startup. Solution: Added an existence check (`os.path.exists(CHROMA_PATH)`) before creating a new collection, and switched to using `Chroma(persist_directory=...)` constructor instead of `from_documents` when the DB exists.

**Challenge 2: Conversation history in LangGraph**
LangGraph's state doesn't automatically accumulate messages — each invoke starts fresh. Solution: I pass the full conversation history from the frontend on every request and include it in the initial state. The agents then inject the last 6 messages into their LLM prompt.

**Challenge 3: CORS issues between Next.js and FastAPI**
The frontend couldn't reach the backend directly. Solution: Created a Next.js API route (`/api/chat/route.ts`) that proxies requests to FastAPI. This eliminates CORS issues and hides the backend URL from the client.

---

## Key Learnings

1. **LangGraph state flows explicitly** — nothing is implicit. Every piece of data the graph needs must be in the `TypedDict`.
2. **RAG quality depends heavily on chunking** — too large and retrieval is imprecise; too small and context is lost.
3. **Structured outputs from LLMs** are more reliable than parsing freeform text for routing decisions.
4. **Start with mock data** — I built the entire graph with hardcoded responses before integrating real LLM calls. This made debugging dramatically faster.

---

## Future Improvements

- **Streaming responses**: Implement SSE (Server-Sent Events) so responses stream token-by-token like ChatGPT
- **Resume upload**: Let users upload their own resume PDF for personalized analysis
- **Conversation memory**: Add LangChain's `ConversationSummaryMemory` to compress long histories
- **Unit tests**: Add pytest tests for each agent node with mocked LLM calls
- **Agent visualization**: Real-time graph showing which node is active during processing

---

## Resources Used

- [LangGraph Quickstart](https://langchain-ai.github.io/langgraph/tutorials/introduction/)
- [LangChain RAG Tutorial](https://python.langchain.com/docs/use_cases/question_answering)
- [ChromaDB Getting Started](https://docs.trychroma.com/getting-started)
- [Next.js 14 App Router Docs](https://nextjs.org/docs/app)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- YouTube: "LangGraph Multi-Agent Tutorial" by LangChain
- OpenAI Embeddings API reference
