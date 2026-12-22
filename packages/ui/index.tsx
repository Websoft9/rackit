'use client'
import type { ComponentProps, ReactNode } from 'react'
import { Dialog as D, Tabs as T, Switch as S, Slot } from 'radix-ui'
import { X } from 'lucide-react'
export function Button({
  variant = 'primary',
  asChild,
  className = '',
  ...props
}: ComponentProps<'button'> & {
  variant?: 'primary' | 'outline' | 'ghost' | 'danger'
  asChild?: boolean
}) {
  const Root = asChild ? Slot.Root : 'button'
  return (
    <Root
      {...(!asChild && { type: 'button' as const })}
      className={`w9-btn ${className}`}
      data-variant={variant}
      {...props}
    />
  )
}
export function Input({ className = '', ...props }: ComponentProps<'input'>) {
  return <input className={`w9-input ${className}`} {...props} />
}
export function Select({ className = '', ...props }: ComponentProps<'select'>) {
  return <select className={`w9-input ${className}`} {...props} />
}
export function Switch(props: ComponentProps<typeof S.Root>) {
  return (
    <S.Root className="w9-switch" {...props}>
      <S.Thumb />
    </S.Root>
  )
}
export function Badge({
  tone = 'primary',
  children,
}: {
  tone?: 'success' | 'danger' | 'warning' | 'muted' | 'primary'
  children: ReactNode
}) {
  return (
    <span className="w9-badge" style={{ color: `var(--w9-color-${tone})` }}>
      {children}
    </span>
  )
}
export function Dialog({
  trigger,
  title,
  children,
  closeLabel = 'Close',
}: {
  trigger: ReactNode
  title: string
  children: ReactNode
  closeLabel?: string
}) {
  return (
    <D.Root>
      <D.Trigger asChild>{trigger}</D.Trigger>
      <D.Portal>
        <D.Overlay className="w9-overlay" />
        <D.Content className="w9-dialog" aria-describedby={undefined}>
          <D.Title>{title}</D.Title>
          <D.Close className="w9-close" aria-label={closeLabel}>
            <X size={18} />
          </D.Close>
          {children}
        </D.Content>
      </D.Portal>
    </D.Root>
  )
}
export function Tabs({ items, label }: { items: Record<string, ReactNode>; label: string }) {
  return (
    <T.Root defaultValue={Object.keys(items)[0]}>
      <T.List className="w9-tabs" aria-label={label}>
        {Object.keys(items).map((k) => (
          <T.Trigger key={k} value={k}>
            {k}
          </T.Trigger>
        ))}
      </T.List>
      {Object.entries(items).map(([k, v]) => (
        <T.Content key={k} value={k}>
          {v}
        </T.Content>
      ))}
    </T.Root>
  )
}
export function Table({
  columns,
  rows,
  label,
}: {
  columns: string[]
  rows: ReactNode[][]
  label: string
}) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="w9-table" aria-label={label}>
        <thead>
          <tr>
            {columns.map((c) => (
              <th scope="col" key={c}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((v, j) => (
                <td key={j}>{v}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
