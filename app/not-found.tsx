import { Heading } from '@/components/primitives/Heading'
import { MonoLabel } from '@/components/primitives/MonoLabel'
import { Button } from '@/components/primitives/Button'
import Link from 'next/link'

/* Broken-trace 404 — art and animation added in Week 5 D5 */
export default function NotFound() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'var(--space-8)',
        padding: 'var(--margin-page)',
        backgroundColor: 'var(--field-900)',
      }}
    >
      <MonoLabel>404</MonoLabel>
      <Heading level={1} style={{ color: 'var(--color-text-primary)', textAlign: 'center' }}>
        Trace not found.
      </Heading>
      <p style={{ color: 'var(--color-text-secondary)', textAlign: 'center', maxWidth: 'var(--measure-body)' }}>
        The path you followed doesn&apos;t connect to anything here. It may have moved.
      </p>
      <Link href="/">
        <Button variant="ghost">Return to start</Button>
      </Link>
    </div>
  )
}
