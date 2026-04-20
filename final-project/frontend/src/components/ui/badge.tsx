import * as React from 'react'

type BadgeVariant = 'rag' | 'ai' | 'supervisor' | 'default'

interface BadgeProps {
  variant?: BadgeVariant
  children: React.ReactNode
  className?: string
}

const variantClasses: Record<BadgeVariant, string> = {
  rag: 'badge-rag',
  ai: 'badge-ai',
  supervisor: 'badge-sup',
  default: 'bg-white/10 border border-white/20 text-slate-300',
}

export function Badge({ variant = 'default', children, className = '' }: BadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center gap-1 px-2 py-0.5 rounded-full
        text-xs font-mono font-medium
        ${variantClasses[variant]}
        ${className}
      `}
    >
      {children}
    </span>
  )
}
