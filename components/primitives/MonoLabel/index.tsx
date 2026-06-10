import type { ReactNode, HTMLAttributes } from 'react'

export interface MonoLabelProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode
}

export function MonoLabel({ children, className = '', ...rest }: MonoLabelProps) {
  return (
    <span
      className={`font-mono text-[length:var(--text-label)] uppercase tracking-[0.12em] text-[color:var(--color-text-secondary)] ${className}`}
      {...rest}
    >
      {children}
    </span>
  )
}
