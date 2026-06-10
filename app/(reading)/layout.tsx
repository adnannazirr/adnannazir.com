import type { ReactNode } from 'react'

/* Reading layout — lighter runtime: Lenis + toggle + illumination only.
   No board canvas on article pages (except footer neighbourhood module).
   Full reading experience runtime wired in Week 5.                         */
export default function ReadingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="reading-layout">
      <main>{children}</main>
    </div>
  )
}
