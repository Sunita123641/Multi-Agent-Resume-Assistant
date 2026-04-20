'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { Message } from '@/lib/types'
import { sendChatMessage, generateId } from '@/lib/api'
import Header from '@/components/chat/Header'
import MessageList from '@/components/chat/MessageList'
import InputArea from '@/components/chat/InputArea'
import WelcomeScreen from '@/components/chat/WelcomeScreen'

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages, isLoading, scrollToBottom])

  const handleSend = async (content: string) => {
    if (!content.trim() || isLoading) return

    const userMessage: Message = {
      id: generateId(),
      role: 'user',
      content: content.trim(),
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setIsLoading(true)
    setError(null)

    try {
      // Build conversation history from existing messages
      const history = messages.map(m => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
      }))

      const result = await sendChatMessage({
        message: content.trim(),
        conversation_history: history,
      })

      const assistantMessage: Message = {
        id: generateId(),
        role: 'assistant',
        content: result.response,
        timestamp: new Date(),
        agentUsed: result.agent_used,
        route: result.route,
        reasoning: result.reasoning,
        retrievedDocsCount: result.retrieved_docs_count,
      }

      setMessages(prev => [...prev, assistantMessage])
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to get response'
      setError(errorMsg)

      const errorMessage: Message = {
        id: generateId(),
        role: 'assistant',
        content: `Sorry, I encountered an error: ${errorMsg}. Please check that the backend server is running.`,
        timestamp: new Date(),
        isError: true,
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleClear = () => {
    setMessages([])
    setError(null)
  }

  const handleSuggestedQuery = (query: string) => {
    handleSend(query)
  }

  return (
    <div className="flex flex-col h-screen bg-surface grid-bg">
      <Header onClear={handleClear} messageCount={messages.length} />

      <main className="flex-1 flex flex-col overflow-hidden max-w-4xl w-full mx-auto px-4">
        {messages.length === 0 ? (
          <WelcomeScreen onQuerySelect={handleSuggestedQuery} />
        ) : (
          <MessageList
            messages={messages}
            isLoading={isLoading}
            messagesEndRef={messagesEndRef}
          />
        )}

        <InputArea
          onSend={handleSend}
          isLoading={isLoading}
          disabled={false}
        />
      </main>
    </div>
  )
}
