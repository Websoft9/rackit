import {
  Activity,
  Bell,
  BookOpen,
  Box,
  Boxes,
  CircleCheck,
  Clock,
  Cloud,
  Container,
  Database,
  Download,
  Ellipsis,
  HardDrive,
  House,
  Info,
  Layers,
  Network,
  Package,
  Plus,
  RefreshCw,
  Search,
  Server,
  Settings,
  ShieldAlert,
  Sparkles,
  Store,
  Trash2,
  TriangleAlert,
  Upload,
  Workflow,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

type IconSample = {
  Icon: LucideIcon
  label: string
  note: string
  tone?: string
}

const sizeScale = [
  { size: 16, token: '--w9-size-icon-sm', use: 'Inline and metadata' },
  { size: 20, token: '--w9-size-icon-md', use: 'Controls and navigation' },
  { size: 24, token: '--w9-size-icon-lg', use: 'Sections and empty states' },
]

const iconGroups: { id: string; label: string; samples: IconSample[] }[] = [
  {
    id: 'resources',
    label: 'Applications and infrastructure',
    samples: [
      { Icon: Box, label: 'Application', note: 'A managed app' },
      { Icon: Boxes, label: 'Catalog', note: 'Available apps' },
      { Icon: Package, label: 'Package', note: 'Release or bundle' },
      { Icon: Layers, label: 'Stack', note: 'Layered resources' },
      { Icon: Server, label: 'Server', note: 'Infrastructure host' },
      { Icon: Database, label: 'Database', note: 'Data service' },
      { Icon: HardDrive, label: 'Storage', note: 'Volume or backup' },
      { Icon: Network, label: 'Network', note: 'Connection or route' },
      { Icon: Container, label: 'Container', note: 'Container runtime' },
      { Icon: Cloud, label: 'Cloud', note: 'External provider' },
    ],
  },
  {
    id: 'actions',
    label: 'Actions',
    samples: [
      { Icon: Plus, label: 'Create', note: 'Add a resource' },
      { Icon: Search, label: 'Search', note: 'Find or filter' },
      { Icon: Settings, label: 'Settings', note: 'Configure' },
      { Icon: Download, label: 'Download', note: 'Save locally' },
      { Icon: Upload, label: 'Upload', note: 'Send a file' },
      { Icon: RefreshCw, label: 'Retry', note: 'Run again' },
      { Icon: Trash2, label: 'Delete', note: 'Remove a resource' },
      { Icon: Ellipsis, label: 'More', note: 'Secondary actions' },
    ],
  },
  {
    id: 'status',
    label: 'Status',
    samples: [
      { Icon: CircleCheck, label: 'Success', note: 'Completed', tone: '--w9-color-success' },
      { Icon: TriangleAlert, label: 'Warning', note: 'Needs attention', tone: '--w9-color-warning' },
      { Icon: ShieldAlert, label: 'Danger', note: 'Failed or destructive', tone: '--w9-color-danger' },
      { Icon: Info, label: 'Information', note: 'Additional context', tone: '--w9-color-primary' },
      { Icon: Clock, label: 'Pending', note: 'Waiting', tone: '--w9-color-muted' },
      { Icon: Activity, label: 'Activity', note: 'Runtime or history', tone: '--w9-color-primary' },
    ],
  },
  {
    id: 'navigation',
    label: 'Navigation and assistance',
    samples: [
      { Icon: House, label: 'Home', note: 'Overview' },
      { Icon: Store, label: 'Marketplace', note: 'Discover apps' },
      { Icon: BookOpen, label: 'Documentation', note: 'Guides and reference' },
      { Icon: Bell, label: 'Notifications', note: 'New events' },
      { Icon: Sparkles, label: 'AI assistant', note: 'Conversational help', tone: '--w9-color-primary' },
      { Icon: Workflow, label: 'Relationships', note: 'Connected resources' },
    ],
  },
]

export function IconGallery() {
  return (
    <div className="icon-gallery">
      <div className="icon-group">
        <p className="icon-group-label">Size scale</p>
        <ul className="icon-grid icon-scale-grid">
          {sizeScale.map(({ size, token, use }) => (
            <li key={token} className="icon-item">
              <span className="icon-frame">
                <Server size={size} aria-hidden="true" />
              </span>
              <span className="icon-caption">
                <code>{token}</code>
                <small>
                  {size} px · {use}
                </small>
              </span>
            </li>
          ))}
        </ul>
      </div>
      {iconGroups.map((group) => (
        <div key={group.id} className="icon-group" role="group" aria-labelledby={`icon-${group.id}`}>
          <p id={`icon-${group.id}`} className="icon-group-label">
            {group.label}
          </p>
          <ul className="icon-grid">
            {group.samples.map(({ Icon, label, note, tone }) => (
              <li key={label} className="icon-item">
                <span className="icon-frame" style={tone ? { color: `var(${tone})` } : undefined}>
                  <Icon size={24} aria-hidden="true" />
                </span>
                <span className="icon-caption">
                  <strong>{label}</strong>
                  <small>{note}</small>
                </span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
