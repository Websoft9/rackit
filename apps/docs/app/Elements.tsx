import { Download } from 'lucide-react'
import brandElements from '../.content/brand-elements.json'

type Caption = { label: string; note: string }

const order = [
  'construction-guides',
  'ribbon-plane',
  'ribbon-fold',
  'stacked-ribbon',
  'control-loop',
  'isometric-tile',
  'layered-plane',
  'guide-line',
  'anchor-marks',
  'signal-lines',
  'icon-pattern',
  'accent-pattern',
  'grid-pattern',
]
const coreIds = new Set(order.slice(0, 10))
const captions: Record<string, Caption> = {
  'construction-guides': {
    label: 'Construction guides',
    note: 'Diagonal grid and edge fade give a flat surface structure and depth.',
  },
  'ribbon-plane': {
    label: 'Ribbon plane',
    note: 'A 30° plane derived from the Websoft9 mark for folded surfaces and brand shapes.',
  },
  'ribbon-fold': {
    label: 'Ribbon fold',
    note: 'The V-shaped fold from the mark joins two planes and shows a direction change.',
  },
  'stacked-ribbon': {
    label: 'Stacked ribbon',
    note: 'Parallel 30° ribbons echo the mark and separate layers without drawing a scene.',
  },
  'control-loop': {
    label: 'Control loop',
    note: 'A continuous loop from connect and choose to deploy, observe, operate, then change and recover.',
  },
  'isometric-tile': {
    label: 'Isometric tile',
    note: 'The shared 2:1 isometric module for surfaces, layers and containers.',
  },
  'layered-plane': {
    label: 'Layered plane',
    note: 'Stacked planes separate app, runtime and infrastructure relationships.',
  },
  'guide-line': {
    label: 'Guide line',
    note: 'Fine dashed lines connect anchors and show flow without becoming UI arrows.',
  },
  'anchor-marks': {
    label: 'Anchor marks',
    note: 'Plus marks, nodes and small cubes anchor a composition without adding meaning.',
  },
  'signal-lines': {
    label: 'Signal lines',
    note: 'Rounded line groups suggest logs, configuration and flow without fake text.',
  },
  'icon-pattern': {
    label: 'Patterns with icons',
    note: 'Candidate Websoft9 domain symbols repeat with generous padding and an organic rhythm to speak to culture and ways of working.',
  },
  'accent-pattern': {
    label: 'Patterns with accents',
    note: 'Structured plus marks, nodes and cubes add a technical texture that points back to the product.',
  },
  'grid-pattern': {
    label: 'Patterns with grids',
    note: 'Repeated diagonal grids and layered guides add depth, framework and an anchor for content-heavy layouts.',
  },
}

function Gallery({ items, className = 'element-gallery' }: { items: typeof brandElements; className?: string }) {
  return (
    <div className={className}>
      {items.map(({ id, file, svg }) => {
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
                href={`/elements/${file}`}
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

export function ElementGallery() {
  const elements = [...brandElements]
    .filter((item) => coreIds.has(item.id))
    .sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))
  return <Gallery items={elements} />
}

export function PatternGallery() {
  const patterns = [...brandElements]
    .filter((item) => !coreIds.has(item.id))
    .sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))
  return <Gallery items={patterns} className="element-gallery pattern-gallery" />
}

export function ElementComposition() {
  return (
    <div className="element-composition">
      <div className="element-composition-art" aria-hidden="true" />
      <div className="element-composition-copy">
        <span>Pattern in context</span>
        <strong>Applications and infrastructure in one view.</strong>
        <p>Keep copy on a solid surface when a pattern sits nearby.</p>
      </div>
    </div>
  )
}
