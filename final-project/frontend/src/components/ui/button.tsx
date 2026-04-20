import * as React from 'react'

type ButtonVariant = 'default' | 'ghost' | 'outline' | 'accent'
type ButtonSize = 'sm' | 'md' | 'lg' | 'icon'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  children: React.ReactNode
}

const variantClasses: Record<ButtonVariant, string> = {
  default: 'bg-white/10 hover:bg-white/15 text-white border border-white/10',
  ghost: 'bg-transparent hover:bg-white/5 text-slate-400 hover:text-white',
  outline: 'bg-transparent border border-white/20 hover:border-white/40 text-slate-300 hover:text-white',
  accent: 'bg-accent text-surface hover:bg-accent/80 shadow-lg shadow-accent/20 border border-accent/50',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-xs rounded-lg',
  md: 'px-4 py-2 text-sm rounded-xl',
  lg: 'px-6 py-3 text-sm rounded-xl',
  icon: 'w-9 h-9 rounded-xl flex items-center justify-center',
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'default', size = 'md', className = '', children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={`
          inline-flex items-center justify-center gap-1.5 font-medium
          transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed
          ${variantClasses[variant]}
          ${sizeClasses[size]}
          ${className}
        `}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'
