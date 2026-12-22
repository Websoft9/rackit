import { ResourceUsage } from '@websoft9/components'

export function CpuReadings({ unknown }: { unknown: string }) {
  return (
    <div className="w9-grid" data-w9="product">
      {[
        { name: 'web-01', cpu: 0 },
        { name: 'web-02', cpu: null },
      ].map(({ name, cpu }) => {
        const label = `${name} CPU`
        return cpu == null ? (
          <span key={name}>{`${label} · ${unknown}`}</span>
        ) : (
          <ResourceUsage key={name} label={label} value={cpu} />
        )
      })}
    </div>
  )
}
