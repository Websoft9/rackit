import React from 'react'
import { Pattern } from '../docs/app/Patterns'
import '../../packages/styles/theme.css'

export default {
  title: 'Websoft9/Business patterns',
  args: { zh: false, dark: false },
  decorators: [
    (Story: React.ComponentType, { args }: { args: { dark: boolean } }) => {
      document.documentElement.dataset.theme = args.dark ? 'dark' : 'light'
      return (
        <div data-w9="product" style={{ padding: 16 }}>
          <Story />
        </div>
      )
    },
  ],
}
function example(id: string) {
  return { render: ({ zh }: { zh: boolean }) => <Pattern id={id} zh={zh} /> }
}
export const ResourceCollection = example('resource-collection')
export const ResourceDetail = example('resource-detail')
export const ResourceCreation = example('resource-creation')
export const ReferenceSelection = example('reference-selection')
export const ConnectionTesting = example('connection-testing')
export const Deployment = example('deployment')
export const OperationMonitoring = example('operation-monitoring')
export const FailureRecovery = example('failure-recovery')
export const DestructiveActions = example('destructive-actions')
export const Sheet = example('sheet')
export const Collapsible = example('collapsible')
export const ObjectIdentity = example('object-identity')
export const ObjectPicker = example('object-picker')
export const StatusIndicator = example('status-indicator')
export const OperationTimeline = example('operation-timeline')
export const TimeRangeSelector = example('time-range-selector')
export const Breadcrumb = example('breadcrumb')
export const Skeleton = example('skeleton')
export const Separator = example('separator')
export const ScrollArea = example('scroll-area')
export const DateRangePicker = example('date-range-picker')
export const DropdownMenu = example('dropdown-menu')
export const Tooltip = example('tooltip')
export const Popover = example('popover')
export const Accordion = example('accordion')
export const Pagination = example('pagination')
export const Combobox = example('combobox')
export const DatePicker = example('date-picker')
export const DataTable = example('data-table')
export const VirtualList = example('virtual-list')
export const Chart = example('chart')
export const CodeEditor = example('code-editor')
export const TerminalEmulator = example('terminal-emulator')
