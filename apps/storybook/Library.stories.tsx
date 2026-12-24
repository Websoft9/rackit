import React from 'react'
import { CpuReadings } from '../docs/app/CpuReadings'
import { AppActions, BackupAction, Feedback, ServerForm } from '../docs/app/ProductExamples'
import { AppIdentity, ContextComparison, Guide } from '../docs/app/Guide'
import guidance from '../../specs/design-rules.json'
import { LocaleExamples } from '../docs/app/LocaleExamples'
import '../../packages/styles/theme.css'
import { Badge, Button, Dialog, Input, Switch, Select, Table, Tabs } from '../../packages/ui/index'
import * as Cloud from '../../packages/components/index'
import * as Blocks from '../../packages/blocks/index'
export default {
  title: 'Websoft9/Library',
  argTypes: {
    theme: { control: 'select', options: ['light', 'dark'] },
    density: { control: 'select', options: ['product', 'marketing', 'documentation'] },
  },
  args: { theme: 'light', density: 'product' },
  decorators: [
    (Story: React.ComponentType, { args }: { args: Record<string, string> }) => {
      document.documentElement.dataset.theme = args.theme
      return (
        <div data-w9={args.density} style={{ padding: 24 }}>
          <Story />
        </div>
      )
    },
  ],
}
export const Buttons = () => (
  <div className="w9-row">
    <Button>Deploy</Button>
    <Button variant="outline">Cancel</Button>
    <Button variant="danger">Remove</Button>
    <Button disabled>Pending</Button>
  </div>
)
export const Controls = () => (
  <div className="w9-row">
    <Input aria-label="Server" />
    <Select aria-label="OS">
      <option>Linux</option>
    </Select>
    <Switch aria-label="Backup" />
    <Badge>New</Badge>
  </div>
)
export const Modal = () => (
  <Dialog title="Review" trigger={<Button>Open</Button>}>
    Ready to deploy
  </Dialog>
)
export const MissingReading = () => <CpuReadings unknown="Unknown" />
export const Internationalization = () => <LocaleExamples page="internationalization" />
export const BrandLocalization = () => <LocaleExamples page="brand-localization" />
export const ProductLocalization = () => <LocaleExamples page="product-localization" />
export const ProductObjects = {
  args: { page: 'object-catalog', zh: false },
  argTypes: {
    page: {
      control: 'select',
      options: guidance.guides.filter((item) => item.id.startsWith('object.')).map((item) => item.page),
    },
  },
  render: ({ page, zh }: { page: string; zh: boolean }) => (
    <Guide guide={guidance.guides.find((item) => item.page === page)!} zh={zh} />
  ),
}
export const SharedFoundations = {
  args: { zh: false, density: 'documentation' },
  render: ({ zh }: { zh: boolean }) => <ContextComparison zh={zh} />,
}
export const FieldsAndValidation = () => <ServerForm />
export const Alerts = () => <Feedback />
export const RowConfirmation = () => <AppActions />
export const IndustrialMinimalism = {
  args: { page: 'introduction', zh: false, density: 'documentation' },
  argTypes: {
    page: { control: 'select', options: ['introduction', 'design-principles', 'visual-directions'] },
  },
  render: ({ page, zh }: { page: string; zh: boolean }) => (
    <Guide guide={guidance.guides.find((entry) => entry.page === page)!} zh={zh} />
  ),
}
export const BackupConfirmation = () => <BackupAction />
export const DesignGuides = {
  args: { page: 'brand-introduction', zh: false },
  argTypes: { page: { control: 'select', options: guidance.guides.map((entry) => entry.page) } },
  render: ({ page, zh }: { page: string; zh: boolean }) => (
    <Guide guide={guidance.guides.find((entry) => entry.page === page)!} zh={zh} />
  ),
}
export const AppAcrossViews = () => (
  <>
    <AppIdentity zh={false} view="marketplace" />
    <AppIdentity zh={false} view="dashboard" />
  </>
)
export const Data = () => (
  <Tabs
    label="Data"
    items={{
      Servers: <Table label="Servers" columns={['Name']} rows={[['web-01']]} />,
      Usage: <Cloud.ResourceUsage value={30} label="CPU" />,
    }}
  />
)
export const Console = () => (
  <Cloud.Dashboard servers={[{ name: 'web-01', status: 'Running', cpu: 80 }]} />
)
export const Marketplace = () => (
  <Cloud.AppCard name="PostgreSQL" version="17">
    <Cloud.DeploymentStatus status="Updating" />
  </Cloud.AppCard>
)
export const Marketing = () => (
  <>
    <Blocks.Header brand="Websoft9">Apps</Blocks.Header>
    <Blocks.Hero title="Websoft9" description="Deploy your first application." />
    <Blocks.FeatureGrid features={[{ title: 'Apps', body: 'Deploy from the catalog.' }]} />
    <Blocks.Pricing plans={[{ name: 'Free', price: '$0', action: <Button>Start</Button> }]} />
    <Blocks.FAQ items={[{ question: 'Self-hosted?', answer: 'Yes' }]} />
    <Blocks.CTA title="Get started">Install</Blocks.CTA>
    <Blocks.Footer>Websoft9</Blocks.Footer>
  </>
)
