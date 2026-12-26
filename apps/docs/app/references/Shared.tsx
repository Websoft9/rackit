import { Database, FileText, Layers, Cloud, GitBranch, Workflow } from 'lucide-react'
import { Websoft9Mark } from '@websoft9/brand'
import { DeploymentStatus } from '@websoft9/components'
import shared from '../../.content/shared.json'

const { terms } = shared

export const templates = {
  PostgreSQL: { version: '17', icon: Database, en: 'Relational database', zh: '关系型数据库' },
  WordPress: { version: '6.8', icon: FileText, en: 'Content publishing', zh: '内容发布' },
  Redis: { version: '8', icon: Layers, en: 'In-memory storage', zh: '内存存储' },
  Nextcloud: { version: '31', icon: Cloud, en: 'File collaboration', zh: '文件协作' },
  GitLab: { version: '18', icon: GitBranch, en: 'Source control', zh: '源代码管理' },
  n8n: { version: '1.99', icon: Workflow, en: 'Workflow automation', zh: '工作流自动化' },
}
export type AppName = keyof typeof templates
export const names = Object.keys(templates) as AppName[]
export type State = 'Running' | 'Failed' | 'Stopped' | 'Deploying'
export type Copy = (en: string, zh: string) => string
export type PageProps = { t: Copy }

export function AppIcon({ name }: { name: AppName }) {
  const Icon = templates[name].icon
  return (
    <span className="ref-icon" data-app={name}>
      <Icon size={20} aria-hidden />
    </span>
  )
}
export function Status({ state, t }: { state: State; t: Copy }) {
  return <DeploymentStatus status={state} label={t(state, terms[state])} />
}
export function Wordmark() {
  return (
    <a className="ref-logo" href="/landing/">
      <Websoft9Mark width={30} height={33} />
      Websoft9
    </a>
  )
}
