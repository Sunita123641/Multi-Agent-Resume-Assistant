'use client'

import { FileText, Brain, Zap, ArrowRight, ChevronRight, Sparkles, Database } from 'lucide-react'

interface WelcomeScreenProps {
  onQuerySelect: (query: string) => void
}

const RESUME_QUERIES = [
  "What skills does a machine learning engineer typically have?",
  "Show me experience examples for computer vision roles",
  "What certifications are common in AI engineering?",
  "What kind of projects do ML engineers work on?",
]

const AI_QUERIES = [
  "What is the difference between YOLO and Faster R-CNN?",
  "How does attention mechanism work in transformers?",
  "What are best practices for deploying ML models?",
  "Explain RAG systems and when to use them",
]

export default function WelcomeScreen({ onQuerySelect }: WelcomeScreenProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center py-6 px-4 overflow-y-auto">

      {/* ── Hero ── */}
      <div className="text-center mb-8 animate-fade-in">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-mono mb-6 shadow-[0_0_20px_rgba(16,185,129,0.15)]">
          <Zap className="w-3 h-3 animate-pulse" />
          Powered by LangGraph · Groq · llama-3.1-8b-instant
        </div>

        <h1 className="text-5xl font-black mb-4 tracking-tight leading-none">
          <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-violet-400 bg-clip-text text-transparent">
            Ask anything about
          </span>
          <br />
          <span className="text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.15)]">
            Resumes & AI/ML
          </span>
        </h1>

        <p className="text-slate-400 text-sm max-w-lg mx-auto leading-relaxed">
          A <span className="text-amber-400 font-semibold">Supervisor Agent</span> reads your message and
          instantly routes it to the right specialist —{' '}
          <span className="text-emerald-400 font-semibold">Resume RAG</span> or{' '}
          <span className="text-violet-400 font-semibold">General AI</span>.
        </p>
      </div>

      {/* ── Flow diagram ── */}
      <div className="flex items-center gap-2 mb-8 text-xs font-mono animate-fade-in" style={{ animationDelay: '0.1s' }}>
        {[
          { label: 'You type', color: 'text-slate-400' },
          null,
          { label: 'Supervisor routes', color: 'text-amber-400' },
          null,
          { label: 'Expert responds', color: 'text-emerald-400' },
        ].map((item, i) =>
          item === null
            ? <ArrowRight key={i} className="w-3 h-3 text-slate-600" />
            : <span key={i} className={`px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 ${item.color}`}>{item.label}</span>
        )}
      </div>

      {/* ── Agent Cards — CLICKABLE ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl mb-8 animate-fade-in" style={{ animationDelay: '0.15s' }}>

        {/* Resume RAG Agent */}
        <button
          onClick={() => onQuerySelect(RESUME_QUERIES[0])}
          className="group relative text-left rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-emerald-950/50 to-teal-950/30 p-5 hover:border-emerald-400/50 hover:shadow-[0_0_40px_rgba(16,185,129,0.15)] transition-all duration-300 hover:-translate-y-0.5 cursor-pointer overflow-hidden"
        >
          {/* background glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />

          <div className="relative">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center group-hover:bg-emerald-500/25 transition-colors">
                  <FileText className="w-4.5 h-4.5 text-emerald-400" />
                </div>
                <div>
                  <div className="text-sm font-bold text-emerald-400">Resume RAG Agent</div>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Database className="w-2.5 h-2.5 text-emerald-600" />
                    <span className="text-[10px] text-emerald-700 font-mono">8 anonymized resumes</span>
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-emerald-600 group-hover:text-emerald-400 group-hover:translate-x-0.5 transition-all" />
            </div>

            <p className="text-xs text-slate-400 leading-relaxed mb-3">
              Searches our anonymized resume database using semantic retrieval. Answers questions about real AI/ML career profiles.
            </p>

            <div className="flex flex-wrap gap-1.5">
              {['Skills', 'Experience', 'Certifications', 'Projects'].map(tag => (
                <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 font-mono">
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-3 flex items-center gap-1 text-[11px] text-emerald-500/70 group-hover:text-emerald-400 font-mono transition-colors">
              <Sparkles className="w-3 h-3" />
              Click to try this agent →
            </div>
          </div>
        </button>

        {/* General AI Agent */}
        <button
          onClick={() => onQuerySelect(AI_QUERIES[0])}
          className="group relative text-left rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-950/50 to-indigo-950/30 p-5 hover:border-violet-400/50 hover:shadow-[0_0_40px_rgba(139,92,246,0.15)] transition-all duration-300 hover:-translate-y-0.5 cursor-pointer overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />

          <div className="relative">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-violet-500/15 border border-violet-500/30 flex items-center justify-center group-hover:bg-violet-500/25 transition-colors">
                  <Brain className="w-4.5 h-4.5 text-violet-400" />
                </div>
                <div>
                  <div className="text-sm font-bold text-violet-400">General AI Agent</div>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Zap className="w-2.5 h-2.5 text-violet-600" />
                    <span className="text-[10px] text-violet-700 font-mono">LLM knowledge base</span>
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-violet-600 group-hover:text-violet-400 group-hover:translate-x-0.5 transition-all" />
            </div>

            <p className="text-xs text-slate-400 leading-relaxed mb-3">
              Expert in AI/ML concepts, architectures, and best practices. Explains transformers, compares frameworks, and more.
            </p>

            <div className="flex flex-wrap gap-1.5">
              {['Transformers', 'PyTorch', 'LLMs', 'MLOps'].map(tag => (
                <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-500 font-mono">
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-3 flex items-center gap-1 text-[11px] text-violet-500/70 group-hover:text-violet-400 font-mono transition-colors">
              <Sparkles className="w-3 h-3" />
              Click to try this agent →
            </div>
          </div>
        </button>
      </div>

      {/* ── Example Queries ── */}
      <div className="w-full max-w-2xl animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-white/10" />
          <span className="text-[11px] text-slate-600 font-mono uppercase tracking-widest">or try an example</span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-white/10" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {/* Resume examples */}
          <div>
            <div className="flex items-center gap-1.5 mb-2.5">
              <FileText className="w-3 h-3 text-emerald-500" />
              <span className="text-[11px] font-mono text-emerald-500 uppercase tracking-wider">Resume Examples</span>
            </div>
            <div className="space-y-2">
              {RESUME_QUERIES.map((q, i) => (
                <button
                  key={i}
                  onClick={() => onQuerySelect(q)}
                  className="w-full text-left px-3.5 py-2.5 rounded-xl bg-white/[0.03] hover:bg-emerald-500/8 border border-white/[0.06] hover:border-emerald-500/25 text-slate-400 hover:text-slate-200 text-xs leading-relaxed transition-all duration-200 group flex items-start gap-2"
                >
                  <ArrowRight className="w-3 h-3 mt-0.5 text-emerald-600 group-hover:text-emerald-400 shrink-0 transition-colors" />
                  <span>{q}</span>
                </button>
              ))}
            </div>
          </div>

          {/* AI/ML examples */}
          <div>
            <div className="flex items-center gap-1.5 mb-2.5">
              <Brain className="w-3 h-3 text-violet-500" />
              <span className="text-[11px] font-mono text-violet-500 uppercase tracking-wider">AI/ML Examples</span>
            </div>
            <div className="space-y-2">
              {AI_QUERIES.map((q, i) => (
                <button
                  key={i}
                  onClick={() => onQuerySelect(q)}
                  className="w-full text-left px-3.5 py-2.5 rounded-xl bg-white/[0.03] hover:bg-violet-500/8 border border-white/[0.06] hover:border-violet-500/25 text-slate-400 hover:text-slate-200 text-xs leading-relaxed transition-all duration-200 group flex items-start gap-2"
                >
                  <ArrowRight className="w-3 h-3 mt-0.5 text-violet-600 group-hover:text-violet-400 shrink-0 transition-colors" />
                  <span>{q}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
