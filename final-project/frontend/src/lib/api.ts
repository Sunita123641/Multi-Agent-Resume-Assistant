import { ChatRequest, ChatResponse } from './types'

// Always use the Next.js API proxy route — avoids CORS issues and works in prod
const API_BASE = '/api/chat'

export async function sendChatMessage(request: ChatRequest): Promise<ChatResponse> {
  const res = await fetch(API_BASE, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  })

  if (!res.ok) {
    const error = await res.json().catch(() => ({ detail: 'Unknown error' }))
    throw new Error(error.detail || `HTTP ${res.status}`)
  }

  return res.json()
}

export async function checkHealth(): Promise<boolean> {
  try {
    const res = await fetch(API_BASE, {
      method: 'GET',
      signal: AbortSignal.timeout(5000),
    })
    return res.ok
  } catch {
    return false
  }
}

export function generateId(): string {
  return Math.random().toString(36).slice(2, 11)
}
