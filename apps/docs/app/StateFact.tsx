import { StatusIndicator } from '@websoft9/components'
import model from '../../../docs/product/objects/object-catalog.json'

const { dimensions, states } = model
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
    <StatusIndicator
      axis={dimensions[axis][zh ? 'zh' : 'en']}
      tone={tone}
      label={zh ? state.zh : label}
    />
  )
}
