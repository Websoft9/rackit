import design from '@websoft9/tokens/design.json'

type ColorToken = { $value: { hex: string } }
type ColorSet = Record<string, ColorToken | string>

const lightColors = design.light as ColorSet
const darkColors = design.dark as ColorSet
const paletteGroups = [
  { id: 'text-surfaces', label: 'Text and surfaces', tokens: ['ink', 'muted', 'surface', 'wash'] },
  { id: 'boundaries', label: 'Boundaries and highlights', tokens: ['accent', 'line', 'control'] },
  {
    id: 'primary-action',
    label: 'Primary action',
    tokens: ['primary', 'primary-hover', 'primary-active', 'on-primary'],
  },
  {
    id: 'destructive-action',
    label: 'Destructive action',
    tokens: ['danger', 'danger-hover', 'danger-active', 'on-danger'],
  },
  { id: 'status', label: 'Status', tokens: ['success', 'warning', 'danger'] },
  { id: 'logs-overlay', label: 'Logs and overlay', tokens: ['log', 'on-log', 'scrim'] },
]

function hexFor(colors: ColorSet, name: string) {
  const token = colors[name]
  return typeof token === 'string' || !token ? '' : token.$value.hex
}

export function BrandColorSwatch({ token }: { token: string }) {
  return (
    <span
      className="brand-color-swatch"
      style={{ background: `var(${token})` }}
      aria-hidden="true"
    />
  )
}

export function BrandPalette() {
  return (
    <div className="brand-palette">
      <p className="brand-palette-legend">
        Each token shows the light value on the left and the dark value on the right.
      </p>
      {paletteGroups.map((group) => (
        <div
          key={group.id}
          className="brand-palette-group"
          role="group"
          aria-labelledby={`brand-palette-${group.id}`}
        >
          <p id={`brand-palette-${group.id}`} className="brand-palette-label">
            {group.label}
          </p>
          <ul className="brand-palette-list">
            {group.tokens.map((name) => {
              const lightHex = hexFor(lightColors, name)
              const darkHex = hexFor(darkColors, name)
              return (
                <li key={name} className="brand-palette-item">
                  <span className="brand-palette-pair" aria-hidden="true">
                    <span className="brand-palette-chip" style={{ background: lightHex }} />
                    <span className="brand-palette-chip" style={{ background: darkHex }} />
                  </span>
                  <code>--w9-color-{name}</code>
                  <small>
                    Light {lightHex} · Dark {darkHex}
                  </small>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </div>
  )
}
