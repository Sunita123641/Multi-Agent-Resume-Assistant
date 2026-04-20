export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  agentUsed?: string
  route?: string
  reasoning?: string
  retrievedDocsCount?: number
  isError?: boolean
}

export interface ChatRequest {
  message: string
  conversation_history: Array<{
    role: 'user' | 'assistant'
    content: string
  }>
}

export interface ChatResponse {
  response: string
  agent_used: string
  route: string
  reasoning: string
  retrieved_docs_count: number
}
