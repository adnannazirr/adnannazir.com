import type { ReactNode } from 'react'
import { ExperienceProvider } from '@/components/experience/ExperienceProvider'
import { TraceCanvas } from '@/components/experience/TraceCanvas'
import { TracePath } from '@/components/experience/TracePath'
import { PositionIndicator } from '@/components/experience/PositionIndicator'
import { RouteTransition } from '@/components/experience/RouteTransition'

/* Experience layout — ExperienceProvider, TraceCanvas, RouteTransition.
   All pages in the (experience) group receive the full runtime.            */
export default function ExperienceLayout({ children }: { children: ReactNode }) {
  return (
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
  )
}
