import type { ReactNode } from 'react'
import { Check, X } from 'lucide-react'
import { Badge } from '@websoft9/ui'

type Example = { good: ReactNode; bad: ReactNode }

const examples: Record<string, Example> = {
  'show-state-first': {
    good: (
      <>
        <div className="p-row">
          <strong>Atlas</strong>
          <Badge tone="success">Running v2.3</Badge>
        </div>
        <span className="p-note">Update to v2.4 failed.</span>
      </>
    ),
    bad: (
      <div className="p-row">
        <strong>Atlas</strong>
        <Badge tone="danger">Failed</Badge>
      </div>
    ),
  },
  'answer-before-explaining': {
    good: (
      <>
        <strong>Update to v2.4 failed. v2.3 is still running.</strong>
        <span className="p-link">View logs →</span>
      </>
    ),
    bad: (
      <>
        <code className="p-log">pull image… retry… timeout…</code>
        <strong>Update to v2.4 failed</strong>
      </>
    ),
  },
  'reveal-complexity-progressively': {
    good: (
      <>
        <div className="p-row">
          <strong>Atlas</strong>
          <Badge tone="success">Running</Badge>
        </div>
        <span className="p-note">
          Update to v2.4 failed · <span className="p-link">Details</span>
        </span>
      </>
    ),
    bad: <code className="p-log">pull image… retry… timeout…</code>,
  },
  'explain-before-asking': {
    good: (
      <>
        <strong>Connect GitHub account</strong>
        <span className="p-note">Read-only access. No changes until you confirm.</span>
        <div className="p-row">
          <span className="p-button" data-variant="outline">Continue</span>
        </div>
      </>
    ),
    bad: (
      <>
        <strong>Connect account</strong>
        <div className="p-row">
          <span className="p-button">Connect</span>
        </div>
      </>
    ),
  },
  'preserve-users-context': {
    good: (
      <>
        <span className="p-input">web-01</span>
        <span className="p-error">Port 443 is in use. Choose another port.</span>
      </>
    ),
    bad: (
      <>
        <span className="p-input p-placeholder">Server name</span>
        <span className="p-error">Something went wrong.</span>
      </>
    ),
  },
  'keep-related-things-together': {
    good: (
      <div className="p-card">
        <strong>Atlas</strong>
        <span className="p-note">web-01 · PostgreSQL 17 · redis-cache</span>
      </div>
    ),
    bad: (
      <div className="p-stack">
        <div className="p-card">
          <strong>Atlas</strong>
          <span className="p-note">PostgreSQL 17</span>
        </div>
        <div className="p-card">
          <strong>web-01</strong>
          <span className="p-note">CPU 32%</span>
        </div>
      </div>
    ),
  },
  'carry-identity-across-views': {
    good: (
      <>
        <div className="p-row">
          <span className="p-tag">List</span>
          <strong>Atlas · app-042</strong>
        </div>
        <div className="p-row">
          <span className="p-tag">Detail</span>
          <strong>Atlas · app-042</strong>
        </div>
      </>
    ),
    bad: (
      <>
        <div className="p-row">
          <span className="p-tag">List</span>
          <strong>Atlas</strong>
        </div>
        <div className="p-row">
          <span className="p-tag">Detail</span>
          <strong>PostgreSQL</strong>
        </div>
      </>
    ),
  },
  'share-one-model': {
    good: (
      <div className="p-chips">
        <Badge tone="success">UI · Running</Badge>
        <Badge tone="success">API · Running</Badge>
        <Badge tone="success">AI · Running</Badge>
      </div>
    ),
    bad: (
      <div className="p-chips">
        <Badge tone="success">UI · Running</Badge>
        <Badge tone="danger">API · Failed</Badge>
        <Badge tone="muted">AI · Unknown</Badge>
      </div>
    ),
  },
  'make-change-recoverable': {
    good: (
      <>
        <strong>Update to v2.4 failed</strong>
        <span className="p-note">v2.3 is still running.</span>
        <div className="p-row">
          <span className="p-button" data-variant="outline">Retry update</span>
        </div>
      </>
    ),
    bad: (
      <>
        <div className="p-row">
          <strong>Atlas</strong>
          <Badge tone="danger">Stopped</Badge>
        </div>
        <div className="p-row">
          <span className="p-button" data-variant="danger">Delete app</span>
        </div>
      </>
    ),
  },
  'confirm-impact-before-acting': {
    good: (
      <div className="p-card">
        <strong>Delete PostgreSQL?</strong>
        <span className="p-note">On web-01 · all data and 3 backups will be removed.</span>
        <div className="p-row">
          <span className="p-button" data-variant="outline">Cancel</span>
          <span className="p-button" data-variant="danger">Delete app</span>
        </div>
      </div>
    ),
    bad: (
      <div className="p-card">
        <div className="p-row">
          <strong>PostgreSQL</strong>
          <span className="p-button" data-variant="danger">Delete</span>
        </div>
      </div>
    ),
  },
}

export function PrincipleExamples({ id }: { id: string }) {
  const example = examples[id]
  if (!example) throw new Error(`Unknown principle example: ${id}`)
  return (
    <div className="principle-examples">
      {(['good', 'bad'] as const).map((kind) => (
        <figure key={kind} className="principle-case" data-kind={kind}>
          <figcaption>
            {kind === 'good' ? <Check size={16} aria-hidden /> : <X size={16} aria-hidden />}
            {kind === 'good' ? 'Correct' : 'Incorrect'}
          </figcaption>
          <div className="principle-demo">{example[kind]}</div>
        </figure>
      ))}
    </div>
  )
}
