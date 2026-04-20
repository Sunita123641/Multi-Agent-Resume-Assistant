'use client'

import { useState, useRef, KeyboardEvent } from 'react'
import { Send, Loader2 } from 'lucide-react'

interface InputAreaProps {
  onSend: (message: string) => void
  isLoading: boolean
  disabled: boolean
}

export default function InputArea({ onSend, isLoading, disabled }: InputAreaProps) {
  const [value, setValue] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleSend = () => {
    if (!value.trim() || isLoading || disabled) return
    onSend(value.trim())
    setValue('')
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleInput = () => {
    const ta = textareaRef.current
    if (!ta) return
    ta.style.height = 'auto'
    ta.style.height = Math.min(ta.scrollHeight, 160) + 'px'
  }

  const canSend = value.trim().length > 0 && !isLoading && !disabled

  return (
    <div className="flex-shrink-0 px-4 py-4">
      <div className={`relative flex items-end gap-3 rounded-2xl border bg-white/[0.04] backdrop-blur-sm p-3 shadow-[0_0_30px_rgba(0,0,0,0.3)] transition-all duration-200 ${
        value ? 'border-emerald-500/30 shadow-[0_0_30px_rgba(16,185,129,0.08)]' : 'border-white/[0.08]'
      }`}>
        <textarea
          ref={textareaRef}
          value={value}
          onChange={e => { setValue(e.target.value); handleInput() }}
          onKeyDown={handleKeyDown}
          placeholder="Ask about resumes, AI/ML concepts, career paths..."
          disabled={isLoading || disabled}
          rows={1}
          className="flex-1 resize-none bg-transparent text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none leading-relaxed py-0.5 max-h-40 overflow-y-auto disabled:opacity-50"
        />

        <button
          onClick={handleSend}
          disabled={!canSend}
          className={`flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 ${
            canSend
              ? 'bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:shadow-[0_0_30px_rgba(16,185,129,0.6)] hover:scale-105'
              : 'bg-white/5 text-slate-600 cursor-not-allowed'
          }`}
        >
          {isLoading
            ? <Loader2 className="w-4 h-4 animate-spin" />
            : <Send className="w-4 h-4" />
          }
        </button>
      </div>
      <p className="text-center text-[10px] text-slate-700 font-mono mt-2">
        Enter to send · Shift+Enter for new line · Powered by Groq (llama-3.1-8b-instant)
      </p>
    </div>
  )
}
