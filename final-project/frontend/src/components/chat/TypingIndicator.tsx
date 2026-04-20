'use client'

import { Brain, FileText } from 'lucide-react'

export default function TypingIndicator() {
  return (
    <div className="flex justify-start px-2 message-in">
      <div className="flex-shrink-0 mr-3 mt-1 w-7 h-7 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
        <Brain className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
      </div>
      <div className="glass rounded-2xl rounded-tl-sm px-4 py-3 border border-white/[0.07]">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 typing-dot" />
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 typing-dot" />
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 typing-dot" />
          <span className="ml-2 text-[10px] text-slate-600 font-mono">Agent processing...</span>
        </div>
      </div>
    </div>
  )
}
