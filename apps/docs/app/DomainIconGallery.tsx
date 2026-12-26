import { Download } from 'lucide-react'
import domainIcons from '../.content/domain-icons.json'

const order = [
  'unified-control-panel',
  'deployment-target',
  'connector',
  'runtime-state-operation',
  'ai-assistant-evidence',
]
const captions: Record<string, { label: string; note: string }> = {
  'unified-control-panel': {
    label: 'Unified control panel',
    note: 'Applications and infrastructure in one view.',
  },
  'deployment-target': {
    label: 'Deployment target',
    note: 'An application moving onto a named server.',
  },
  connector: {
    label: 'Connector',
    note: 'A linked provider account or endpoint, separate from the app or server.',
  },
  'runtime-state-operation': {
    label: 'Runtime state and failed operation',
    note: 'A running release and a failed attempt as separate concepts.',
  },
  'ai-assistant-evidence': {
    label: 'AI assistant with evidence',
    note: 'An assistant that reads state and proposes a confirmed change.',
  },
}

export function DomainIconGallery() {
  const icons = [...domainIcons].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))
  return (
    <div className="doc-table-scroll" tabIndex={0}>
      <table className="domain-icon-table" aria-label="Candidate Websoft9 domain icons">
        <thead>
          <tr>
            <th scope="col">Icon</th>
            <th scope="col">Name</th>
            <th scope="col">Use</th>
            <th scope="col">SVG</th>
          </tr>
        </thead>
        <tbody>
          {icons.map(({ id, file, svg }) => {
            const { label, note } = captions[id] ?? { label: id, note: '' }
            return (
              <tr key={id}>
                <td>
                  <span
                    className="domain-icon-frame"
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{ __html: svg }}
                  />
                </td>
                <td>
                  <strong>{label}</strong>
                </td>
                <td>{note}</td>
                <td>
                  <a
                    className="domain-icon-download"
                    href={`/icons/${file}`}
                    download
                    aria-label={`Download ${label} SVG`}
                    title="Download SVG"
                  >
                    <Download size={18} aria-hidden="true" />
                  </a>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
