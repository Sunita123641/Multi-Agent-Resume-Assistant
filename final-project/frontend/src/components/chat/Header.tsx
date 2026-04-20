'use client'

import { useState } from 'react'
import { Bot, Trash2, Sun, Moon, Zap, FileText, Brain } from 'lucide-react'

interface HeaderProps {
  onClear: () => void
  messageCount: number
}

export default function Header({ onClear, messageCount }: HeaderProps) {
  const [dark, setDark] = useState(true)

  return (
    <header className="flex-shrink-0 flex items-center justify-between px-4 py-3 border-b border-white/[0.06] bg-black/30 backdrop-blur-xl">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="relative">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border border-emerald-500/30 flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.15)]">
            <Bot className="w-4.5 h-4.5 text-emerald-400" />
          </div>
          <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-black animate-pulse" />
        </div>
        <div>
          <div className="text-sm font-bold text-white">AI Resume Assistant</div>
          <div className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
            <Zap className="w-2.5 h-2.5 text-emerald-600" />
            Multi-Agent · LangGraph · Groq
          </div>
        </div>
      </div>

      {/* Agent badges */}
      <div className="hidden md:flex items-center gap-2">
        <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-400 text-[10px] font-mono">
          <Zap className="w-2.5 h-2.5" /> Supervisor
        </span>
        <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[10px] font-mono">
          <FileText className="w-2.5 h-2.5" /> Resume RAG
        </span>
        <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-violet-500/10 border border-violet-500/25 text-violet-400 text-[10px] font-mono">
          <Brain className="w-2.5 h-2.5" /> General AI
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        {messageCount > 0 && (
          <button
            onClick={onClear}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-500/20 text-xs font-mono transition-all"
          >
            <Trash2 className="w-3 h-3" />
            Clear
          </button>
        )}
        <button
          onClick={() => setDark(!dark)}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-300 hover:bg-white/5 border border-transparent hover:border-white/10 transition-all"
        >
          {dark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
        </button>
      </div>
    </header>
  )
}
