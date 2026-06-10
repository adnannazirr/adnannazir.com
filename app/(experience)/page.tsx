import type { Metadata } from 'next'
import { ACT_REGISTRY } from '@/lib/runtime/acts'
import { PinnedAct } from '@/components/experience/PinnedAct'
import { Heading } from '@/components/primitives/Heading'
import { MonoLabel } from '@/components/primitives/MonoLabel'

export const metadata: Metadata = {
  title: 'Adnan Nazir — Wix Legend Partner & Advanced Velo Developer',
  description:
    'I build on Wix. Not around it. Ten years of the platform — the system, the method, the work.',
}

/* =========================================================================
   GREYBOX HOMEPAGE — Week 1 deliverable
   All acts present as labeled sections with correct pin heights.
   Content, animation, and SVG board added in Weeks 2–5.
   Exit criteria: scrolls correctly on desktop + mid-tier Android; RM stacks.
   ========================================================================= */

/* Desktop pin lengths — derived from act registry */
const DESKTOP_ACTS = ACT_REGISTRY.desktop

function actPinLength(id: string): number {
  const act = DESKTOP_ACTS.find((a) => a.id === id)
  return act ? act.cumulativeEnd - act.cumulativeStart : 100
}

export default function HomePage() {
  return (
    <>
      {/* ── Act 0: Boot ──────────────────────────────────────────────────
          Time-based, occupies first viewport. Scroll doesn't trigger it.
          BootSequence component added in Week 2.                          */}
      <section
        id="act-0"
        data-act="act-0"
        aria-label="Introduction"
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 'var(--margin-page)',
          backgroundColor: 'var(--field-900)',
        }}
      >
        <MonoLabel style={{ marginBottom: 'var(--space-4)' }}>Adnan Nazir</MonoLabel>
        <Heading
          level={1}
          style={{
            color: 'var(--color-text-primary)',
            maxWidth: '16ch',
          }}
        >
          I build on Wix. Not around it.
        </Heading>
        <p
          style={{
            marginTop: 'var(--space-6)',
            maxWidth: '52ch',
            color: 'var(--color-text-secondary)',
            fontSize: 'var(--text-body)',
            lineHeight: 1.6,
          }}
        >
          Ten years on one platform. The depth is the point.{' '}
          <span style={{ color: 'var(--signal)' }}>Scroll to trace the work.</span>
        </p>

        {/* Greybox label */}
        <MonoLabel
          style={{
            position: 'absolute',
            bottom: 'var(--space-6)',
            left: 'var(--margin-page)',
            opacity: 0.3,
          }}
        >
          [GREYBOX] Act 0 — Boot — Time-based sequence. Week 2.
        </MonoLabel>
      </section>

      {/* ── Act 1: The Peel ──────────────────────────────────────────────
          Pin: {actPinLength('act-1')}vh desktop
          PeelSequence added in Week 2.                                   */}
      <PinnedAct
        id="act-1"
        label="The Peel"
        pinLengthVh={actPinLength('act-1')}
        style={{ backgroundColor: 'var(--field-800)' }}
      >
        <GreyboxLabel actId="act-1" label="Act 1 — The Peel" week={2} note="TL-PEEL: mask + plane transform + decompile" />
        <div style={{ padding: 'var(--margin-page)', paddingTop: '15vh' }}>
          <MonoLabel style={{ display: 'block', marginBottom: 'var(--space-4)' }}>
            The thesis
          </MonoLabel>
          <Heading level={2} style={{ color: 'var(--color-text-primary)', maxWidth: '20ch' }}>
            The surface of the work, and what&apos;s underneath it.
          </Heading>
        </div>
      </PinnedAct>

      {/* ── Beat A: Illuminate ───────────────────────────────────────────
          Free-scroll section between Peel and Pin I. IlluminateText. Week 3. */}
      <section
        id="beat-a"
        data-act="beat-a"
        aria-label="Context — before the decade"
        style={{
          minHeight: `${actPinLength('beat-a')}vh`,
          display: 'flex',
          alignItems: 'center',
          padding: 'var(--margin-page)',
          backgroundColor: 'var(--field-900)',
        }}
      >
        <GreyboxLabel actId="beat-a" label="Beat A — Illuminate" week={3} note="IlluminateText context section" />
        <p style={{ maxWidth: 'var(--measure-body)', color: 'var(--color-text-secondary)', fontSize: 'var(--text-body)' }}>
          Wix, 2015. A platform most developers dismissed. The depth no one had mapped yet.
        </p>
      </section>

      {/* ── Pin I: Foundation (2015–2017) ────────────────────────────────
          Era 2016 — the first three years.                                */}
      <PinnedAct
        id="act-2-pin-1"
        label="Foundation — 2015 to 2017"
        pinLengthVh={actPinLength('act-2-pin-1')}
        style={{ backgroundColor: 'var(--field-800)' }}
      >
        <GreyboxLabel actId="act-2-pin-1" label="Pin I — Era 2016: Foundation" week={3} note="TL-ERA-1 · 15/45/25/15 factory · board G-2016 + G-2018" />
        <div style={{ padding: 'var(--margin-page)', paddingTop: '20vh' }}>
          <MonoLabel style={{ display: 'block', marginBottom: 'var(--space-4)', color: 'var(--signal)' }}>
            2015–2017
          </MonoLabel>
          <Heading level={2} style={{ color: 'var(--color-text-primary)' }}>
            The first three years on one platform.
          </Heading>
        </div>
      </PinnedAct>

      {/* ── Beat B: Illuminate ───────────────────────────────────────────*/}
      <section
        id="beat-b"
        data-act="beat-b"
        aria-label="Context — Wix Code arrives"
        style={{
          minHeight: `${actPinLength('beat-b')}vh`,
          display: 'flex',
          alignItems: 'center',
          padding: 'var(--margin-page)',
          backgroundColor: 'var(--field-900)',
        }}
      >
        <GreyboxLabel actId="beat-b" label="Beat B — Illuminate" week={3} note="IlluminateText transition" />
        <p style={{ maxWidth: 'var(--measure-body)', color: 'var(--color-text-secondary)', fontSize: 'var(--text-body)' }}>
          Then Wix Code arrived. Most designers ignored it.
        </p>
      </section>

      {/* ── Pin II: The Decade + Dark Event ──────────────────────────────
          TL-DARK: Editor X dead state + reroute crossfade.               */}
      <PinnedAct
        id="act-2-pin-2"
        label="The Decade — Velo and the Dark Event"
        pinLengthVh={actPinLength('act-2-pin-2')}
        style={{ backgroundColor: 'var(--field-700)' }}
      >
        <GreyboxLabel actId="act-2-pin-2" label="Pin II — Era 2020 + TL-DARK" week={3} note="TL-DARK: G-EDX dead state · reroute crossfade · slow-pacing segment" />
        <div style={{ padding: 'var(--margin-page)', paddingTop: '20vh' }}>
          <MonoLabel style={{ display: 'block', marginBottom: 'var(--space-4)', color: 'var(--signal)' }}>
            2017–2022
          </MonoLabel>
          <Heading level={2} style={{ color: 'var(--color-text-primary)' }}>
            The platform changed. The work deepened.
          </Heading>
          <p style={{ marginTop: 'var(--space-6)', color: 'var(--dead-grey)', fontSize: 'var(--text-body)' }}>
            [TL-DARK: Editor X → discontinued]
          </p>
        </div>
      </PinnedAct>

      {/* ── Pin III: Wix Studio / Present ────────────────────────────────
          Calm pulse clamp · credential plates · toggle demo.             */}
      <PinnedAct
        id="act-2-pin-3"
        label="Wix Studio and the present"
        pinLengthVh={actPinLength('act-2-pin-3')}
        style={{ backgroundColor: 'var(--field-800)' }}
      >
        <GreyboxLabel actId="act-2-pin-3" label="Pin III — Era 2026: Wix Studio / Legend Partner" week={4} note="Calm clamp · credential plates · SurfaceSourceToggle demo" />
        <div style={{ padding: 'var(--margin-page)', paddingTop: '20vh' }}>
          <MonoLabel style={{ display: 'block', marginBottom: 'var(--space-4)', color: 'var(--signal)' }}>
            2023–present
          </MonoLabel>
          <Heading level={2} style={{ color: 'var(--color-text-primary)' }}>
            Wix Studio. Legend Partner. The current method.
          </Heading>
        </div>
      </PinnedAct>

      {/* ── Act 3: The Junction ──────────────────────────────────────────
          Soft-pin board hold + Automations demo sequencer.               */}
      <PinnedAct
        id="act-3"
        label="The Junction — ten career-defining decisions"
        pinLengthVh={actPinLength('act-3')}
        style={{ backgroundColor: 'var(--field-900)' }}
      >
        <GreyboxLabel actId="act-3" label="Act 3 — Junction" week={4} note="TL-JUNCT · JunctionField (desktop) · JunctionSwiper (mobile)" />
        <div style={{ padding: 'var(--margin-page)', paddingTop: '20vh' }}>
          <MonoLabel style={{ display: 'block', marginBottom: 'var(--space-4)' }}>
            The junctions
          </MonoLabel>
          <Heading level={2} style={{ color: 'var(--color-text-primary)' }}>
            Ten decisions that shaped the decade.
          </Heading>
        </div>
      </PinnedAct>

      {/* ── Act 4: The Traces ────────────────────────────────────────────
          TraceBranch ×2 — two case study miniatures.                     */}
      <section
        id="act-4"
        data-act="act-4"
        aria-label="Selected work"
        style={{
          minHeight: `${actPinLength('act-4')}vh`,
          padding: 'var(--margin-page)',
          paddingTop: 'var(--space-16)',
          backgroundColor: 'var(--field-900)',
        }}
      >
        <GreyboxLabel actId="act-4" label="Act 4 — Traces" week={5} note="TraceBranch ×2 · case study miniatures" />
        <MonoLabel style={{ display: 'block', marginBottom: 'var(--space-6)' }}>
          Selected work
        </MonoLabel>
        <Heading level={2} style={{ color: 'var(--color-text-primary)', marginBottom: 'var(--space-8)' }}>
          The traces.
        </Heading>
        <div style={{ display: 'grid', gap: 'var(--space-6)', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
          <TraceCardPlaceholder label="ECU Tuning Portal" industry="Automotive" />
          <TraceCardPlaceholder label="Professional Community Platform" industry="Education" />
        </div>
      </section>

      {/* ── Act 5: Terminal ──────────────────────────────────────────────
          TerminalNode + idle heartbeat + footer.                         */}
      <section
        id="act-5"
        data-act="act-5"
        aria-label="Contact — end of journey"
        style={{
          minHeight: `${actPinLength('act-5')}vh`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 'var(--margin-page)',
          backgroundColor: 'var(--field-900)',
          borderTop: '1px solid var(--neutral-600)',
        }}
      >
        <GreyboxLabel actId="act-5" label="Act 5 — Terminal" week={5} note="TerminalNode · Pulse · idle heartbeat · footer" />
        <MonoLabel style={{ display: 'block', marginBottom: 'var(--space-4)' }}>
          Terminal
        </MonoLabel>
        <Heading level={2} style={{ color: 'var(--color-text-primary)', marginBottom: 'var(--space-6)' }}>
          Start a conversation.
        </Heading>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--text-body)', maxWidth: '48ch' }}>
          If your project needs someone who&apos;s been in the full stack of Wix,{' '}
          <a href="/contact" style={{ color: 'var(--signal)', textDecoration: 'none' }}>
            get in touch.
          </a>
        </p>
      </section>
    </>
  )
}

/* =========================================================================
   Greybox utility components — removed in Week 2 as real content replaces
   ========================================================================= */

function GreyboxLabel({
  actId,
  label,
  week,
  note,
}: {
  actId: string
  label: string
  week: number
  note: string
}) {
  return (
    <div
      style={{
        position: 'absolute',
        top: 'var(--space-4)',
        left: 'var(--space-4)',
        background: 'rgba(200,255,87,0.08)',
        border: '1px solid rgba(200,255,87,0.2)',
        borderRadius: 2,
        padding: '4px 8px',
        fontSize: 11,
        fontFamily: 'var(--font-mono)',
        color: 'var(--signal)',
        opacity: 0.7,
        pointerEvents: 'none',
        zIndex: 100,
      }}
    >
      [{actId}] {label} · Week {week} · {note}
    </div>
  )
}

function TraceCardPlaceholder({ label, industry }: { label: string; industry: string }) {
  return (
    <div
      style={{
        border: '1px solid var(--neutral-600)',
        padding: 'var(--space-8)',
        minHeight: 200,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        gap: 'var(--space-2)',
      }}
    >
      <MonoLabel>{industry}</MonoLabel>
      <Heading level={3} style={{ color: 'var(--color-text-primary)' }}>
        {label}
      </Heading>
    </div>
  )
}
