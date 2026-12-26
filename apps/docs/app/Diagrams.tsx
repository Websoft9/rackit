import { Download } from 'lucide-react'
import brandDiagrams from '../.content/brand-diagrams.json'

const order = [
  'control-loop-flow',
  'deployment-flow',
  'runtime-and-operation',
  'connector-relationships',
  'panel-resource-map',
]

const captions: Record<string, { label: string; note: string }> = {
  'control-loop-flow': {
    label: 'Control loop',
    note: 'Connect and choose, deploy, observe and operate, then change and recover. An assistant reads state and proposes changes for confirmation.',
  },
  'deployment-flow': {
    label: 'Deployment flow',
    note: 'An application moves from its current state to a named target server.',
  },
  'runtime-and-operation': {
    label: 'Runtime state and failed operation',
    note: 'A failed operation stops on its own lane while the running release stays connected.',
  },
  'connector-relationships': {
    label: 'Connector relationships',
    note: 'A connector links an application and a server to an external provider endpoint.',
  },
  'panel-resource-map': {
    label: 'Panel resource map',
    note: 'Applications, servers, connectors and storage appear in one management view.',
  },
}

export function DiagramGallery() {
  const diagrams = [...brandDiagrams].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))
  return (
    <div className="element-gallery diagram-gallery">
      {diagrams.map(({ id, file, svg }) => {
        const { label, note } = captions[id] ?? { label: id, note: '' }
        return (
          <figure key={id} className="element-card">
            <div className="element-frame">
              <div
                className="element-art"
                aria-hidden="true"
                dangerouslySetInnerHTML={{ __html: svg }}
              />
              <a
                className="element-download"
                href={`/diagrams/${file}`}
                download
                aria-label={`Download ${label} SVG`}
                title="Download SVG"
              >
                <Download size={18} aria-hidden="true" />
              </a>
            </div>
            <figcaption>
              <div className="element-caption">
                <strong>{label}</strong>
                <span>{note}</span>
              </div>
            </figcaption>
          </figure>
        )
      })}
    </div>
  )
}
