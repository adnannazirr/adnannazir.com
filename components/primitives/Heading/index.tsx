import type { ReactNode, HTMLAttributes } from 'react'

export type HeadingLevel = 1 | 2 | 3 | 4

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  level: HeadingLevel
  children: ReactNode
}

const LEVEL_CLASS: Record<HeadingLevel, string> = {
  1: 'text-[length:var(--text-h1)] font-display font-bold leading-[1.05] tracking-tight',
  2: 'text-[length:var(--text-h2)] font-display font-semibold leading-[1.2]',
  3: 'text-[length:var(--text-body)] font-display font-semibold leading-[1.3]',
  4: 'text-[length:var(--text-label)] font-mono uppercase tracking-widest',
}

export function Heading({ level, children, className = '', ...rest }: HeadingProps) {
  const Tag = `h${level}` as const
  return (
    <Tag className={`${LEVEL_CLASS[level]} ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
