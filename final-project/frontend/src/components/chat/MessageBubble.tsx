'use client'

import { useState } from 'react'
import { Message } from '@/lib/types'
import { Copy, Check, FileText, Brain, AlertCircle, Database, GitBranch, Bot } from 'lucide-react'

interface MessageBubbleProps {
  message: Message
  isLatest: boolean
}

function AgentBadge({ agentUsed, route }: { agentUsed?: string; route?: string }) {
  if (!agentUsed) return null
  
  const isResume = route === 'resume_rag'
  const isAI = route === 'general_ai'
  const isSupervisor = route === 'clarify' || (!isResume && !isAI)

  const cfg = isResume
    ? { bg: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400', icon: <FileText className="w-3 h-3" /> }
    : isAI
    ? { bg: 'bg-violet-500/10 border-violet-500/30 text-violet-400', icon: <Brain className="w-3 h-3" /> }
    : { bg: 'bg-amber-500/10 border-amber-500/30 text-amber-400', icon: <Bot className="w-3 h-3" /> }

  return (
    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-mono font-medium mb-2 ${cfg.bg}`}>
      {cfg.icon}
      {agentUsed}
    </div>
  )
}

function renderMarkdown(content: string) {
  const lines = content.split('\n')
  const elements: React.ReactNode[] = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]

    if (line.startsWith('### ')) {
      elements.push(<h3 key={i} className="text-sm font-bold text-slate-100 mt-3 mb-1">{line.slice(4)}</h3>)
    } else if (line.startsWith('## ')) {
      elements.push(<h2 key={i} className="text-base font-bold text-white mt-3 mb-1">{line.slice(3)}</h2>)
    } else if (line.startsWith('# ')) {
      elements.push(<h1 key={i} className="text-lg font-bold text-white mt-3 mb-1">{line.slice(2)}</h1>)
    } else if (line.startsWith('- ') || line.startsWith('• ')) {
      const items: string[] = []
      while (i < lines.length && (lines[i].startsWith('- ') || lines[i].startsWith('• '))) {
        items.push(lines[i].slice(2))
        i++
      }
      elements.push(
        <ul key={`ul-${i}`} className="my-2 space-y-1">
          {items.map((item, j) => (
            <li key={j} className="flex items-start gap-2 text-slate-300">
              <span className="text-emerald-500 mt-1 shrink-0">▸</span>
              <span dangerouslySetInnerHTML={{ __html: inlineFormat(item) }} />
            </li>
          ))}
        </ul>
      )
      continue
    } else if (/^\d+\./.test(line)) {
      const items: string[] = []
      while (i < lines.length && /^\d+\./.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s*/, ''))
        i++
      }
      elements.push(
        <ol key={`ol-${i}`} className="my-2 space-y-1 list-none">
          {items.map((item, j) => (
            <li key={j} className="flex items-start gap-2 text-slate-300">
              <span className="text-violet-400 font-mono text-xs mt-0.5 shrink-0 w-4">{j + 1}.</span>
              <span dangerouslySetInnerHTML={{ __html: inlineFormat(item) }} />
            </li>
          ))}
        </ol>
      )
      continue
    } else if (line.startsWith('```')) {
      const codeLines: string[] = []
      i++
      while (i < lines.length && !lines[i].startsWith('```')) {
        codeLines.push(lines[i])
        i++
      }
      elements.push(
        <pre key={i} className="my-2 p-3 rounded-lg bg-black/40 border border-white/10 overflow-x-auto">
          <code className="text-xs text-emerald-300 font-mono">{codeLines.join('\n')}</code>
        </pre>
      )
    } else if (line.trim() === '') {
      if (elements.length > 0) elements.push(<div key={i} className="h-1" />)
    } else {
      elements.push(
        <p key={i} className="text-slate-200 text-sm leading-relaxed">
          <span dangerouslySetInnerHTML={{ __html: inlineFormat(line) }} />
        </p>
      )
    }
    i++
  }
  return elements
}

function inlineFormat(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-semibold">$1</strong>')
    .replace(/\*(.*?)\*/g, '<em class="text-slate-300">$1</em>')
    .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-white/10 text-emerald-300 font-mono text-xs">$1</code>')
}

export default function MessageBubble({ message, isLatest }: MessageBubbleProps) {
  const [copied, setCopied] = useState(false)
  const [showDetails, setShowDetails] = useState(false)
  const isUser = message.role === 'user'

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (isUser) {
    return (
      <div className="flex justify-end px-2 message-in">
        <div className="max-w-[80%] md:max-w-[70%]">
          <div className="bg-gradient-to-br from-emerald-500/20 to-teal-500/10 border border-emerald-500/25 rounded-2xl rounded-tr-sm px-4 py-3 shadow-[0_0_20px_rgba(16,185,129,0.08)]">
            <p className="text-sm text-slate-100 leading-relaxed whitespace-pre-wrap">{message.content}</p>
          </div>
          <p className="text-[10px] text-slate-600 text-right mt-1 px-1">
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </p>
        </div>
      </div>
    )
  }

  const isResume = message.route === 'resume_rag'
  const avatarCfg = message.isError
    ? 'bg-red-500/15 border-red-500/30'
    : isResume
    ? 'bg-emerald-500/15 border-emerald-500/30'
    : 'bg-violet-500/15 border-violet-500/30'

  const avatarIcon = message.isError
    ? <AlertCircle className="w-3.5 h-3.5 text-red-400" />
    : isResume
    ? <FileText className="w-3.5 h-3.5 text-emerald-400" />
    : <Brain className="w-3.5 h-3.5 text-violet-400" />

  return (
    <div className="flex justify-start px-2 message-in">
      <div className={`flex-shrink-0 mr-3 mt-1 w-7 h-7 rounded-lg border flex items-center justify-center ${avatarCfg}`}>
        {avatarIcon}
      </div>

      <div className="max-w-[85%] md:max-w-[78%] flex-1">
        <AgentBadge agentUsed={message.agentUsed} route={message.route} />

        <div className={`rounded-2xl rounded-tl-sm px-4 py-3 bg-white/[0.04] border ${message.isError ? 'border-red-500/20 bg-red-500/5' : 'border-white/[0.07]'} shadow-lg`}>
          <div className="text-sm leading-relaxed space-y-1">
            {renderMarkdown(message.content)}
          </div>
        </div>

        <div className="flex items-center gap-3 mt-1.5 px-1 flex-wrap">
          <p className="text-[10px] text-slate-600">
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </p>

          {message.retrievedDocsCount !== undefined && message.retrievedDocsCount > 0 && (
            <span className="text-[10px] text-slate-600 flex items-center gap-1">
              <Database className="w-2.5 h-2.5 text-emerald-700" />
              {message.retrievedDocsCount} resumes retrieved
            </span>
          )}

          <button onClick={handleCopy} className="text-[10px] text-slate-600 hover:text-slate-300 flex items-center gap-1 transition-colors">
            {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
            {copied ? 'Copied!' : 'Copy'}
          </button>

          {message.reasoning && (
            <button onClick={() => setShowDetails(!showDetails)} className="text-[10px] text-slate-600 hover:text-slate-300 flex items-center gap-1 transition-colors">
              <GitBranch className="w-3 h-3" />
              {showDetails ? 'Hide routing' : 'Show routing'}
            </button>
          )}
        </div>

        {showDetails && message.reasoning && (
          <div className="mt-2 px-3 py-2 rounded-lg bg-amber-500/5 border border-amber-500/15 text-[10px] text-amber-600/80 font-mono">
            🔀 {message.reasoning}
          </div>
        )}
      </div>
    </div>
  )
}
