import type { ReactNode, ButtonHTMLAttributes } from 'react'

export type ButtonVariant = 'primary' | 'ghost'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  children: ReactNode
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[color:var(--color-cta)] text-[color:var(--field-900)] hover:opacity-90 focus-visible:opacity-90',
  ghost:
    'border border-[color:var(--neutral-600)] text-[color:var(--color-text-primary)] hover:border-[color:var(--signal)] focus-visible:border-[color:var(--signal)]',
}

export function Button({ variant = 'primary', children, className = '', ...rest }: ButtonProps) {
  return (
    <button
      className={`
        inline-flex items-center justify-center gap-2
        px-[var(--space-6)] py-[var(--space-3)]
        font-mono text-[length:var(--text-label)] uppercase tracking-[0.1em]
        transition-opacity duration-[var(--dur-seat)]
        ${VARIANT_CLASSES[variant]}
        ${className}
      `}
      {...rest}
    >
      {children}
    </button>
  )
}
