import type { SVGAttributes } from 'react'

export interface TraceMarkProps extends SVGAttributes<SVGSVGElement> {
  size?: number
}

export function TraceMark({ size = 32, className = '', ...rest }: TraceMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      {/* V1 placeholder mark — replace with final logo SVG */}
      <rect x="4" y="4" width="8" height="8" fill="var(--signal)" />
      <rect x="20" y="4" width="8" height="8" fill="var(--neutral-400)" />
      <rect x="4" y="20" width="8" height="8" fill="var(--neutral-400)" />
      <line x1="12" y1="8" x2="20" y2="8" stroke="var(--signal)" strokeWidth="1.5" />
      <line x1="8" y1="12" x2="8" y2="20" stroke="var(--neutral-400)" strokeWidth="1.5" />
    </svg>
  )
}
