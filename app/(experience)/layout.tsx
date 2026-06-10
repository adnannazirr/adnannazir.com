import type { ReactNode } from 'react'
import { ExperienceProvider } from '@/components/experience/ExperienceProvider'
import { ExperienceBoundary } from '@/components/experience/ExperienceBoundary'
import { TraceCanvas } from '@/components/experience/TraceCanvas'
import { TracePath } from '@/components/experience/TracePath'
import { PositionIndicator } from '@/components/experience/PositionIndicator'
import { RouteTransition } from '@/components/experience/RouteTransition'

/* Experience layout — ExperienceProvider, TraceCanvas, RouteTransition.
   All pages in the (experience) group receive the full runtime.
   ExperienceBoundary ensures page content is always visible even if the
   animation layer throws — fallback renders children without decoration.  */
export default function ExperienceLayout({ children }: { children: ReactNode }) {
  return (
    <ExperienceBoundary fallback={<main>{children}</main>}>
      <ExperienceProvider>
        {/* Z2 fixed SVG board — always behind content */}
        <TraceCanvas>
          <TracePath />
        </TraceCanvas>

        {/* Page content */}
        <RouteTransition>
          <main>{children}</main>
        </RouteTransition>

        {/* Right-edge act navigator */}
        <PositionIndicator />
      </ExperienceProvider>
    </ExperienceBoundary>
  )
}
