import { Badge } from '@websoft9/ui'
import { dimensions, states } from '../../../specs/object-catalog.json'

const tones = ['primary', 'muted', 'success', 'danger', 'warning'] as const

// A presentation example shared by the object guide and reference console.
export function StateFact({
  axis,
  value,
  zh,
}: {
  axis: keyof typeof dimensions
  value: string
  zh: boolean
}) {
  const label = dimensions[axis].values.includes(value) ? value : 'Unknown'
  const state = states[label as keyof typeof states]
  const tone = tones.find((v) => v === state.tone) ?? 'muted'
  return (
    <div className="w9-row">
      <span>{dimensions[axis][zh ? 'zh' : 'en']}</span>
      <Badge tone={tone}>{zh ? state.zh : label}</Badge>
    </div>
  )
}
