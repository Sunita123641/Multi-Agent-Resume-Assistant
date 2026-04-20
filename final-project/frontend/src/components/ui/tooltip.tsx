'use client'

import * as React from 'react'

interface TooltipProps {
  content: string
  children: React.ReactNode
}

export function Tooltip({ content, children }: TooltipProps) {
  return (
    <div className="relative group inline-flex">
      {children}
      <div className="
        absolute bottom-full left-1/2 -translate-x-1/2 mb-2
        px-2 py-1 rounded-lg bg-surface-3 border border-white/10
        text-xs text-slate-300 whitespace-nowrap
        opacity-0 group-hover:opacity-100
        pointer-events-none transition-opacity duration-150
        z-50
      ">
        {content}
        <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-surface-3" />
      </div>
    </div>
  )
}
