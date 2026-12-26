import legacy from '../../../../legacy.json'
import { legacyUrl } from '../../../navigation'
import LegacyPage from './LegacyPage'

export const dynamicParams = false
export function generateStaticParams() {
  return Object.entries(legacy).flatMap(([section, keys]) => keys.map((slug) => ({ section, slug })))
}

type Props = { params: Promise<{ section: string; slug: string }> }
export async function generateMetadata({ params }: Props) {
  return {
    robots: { index: false },
    alternates: { canonical: legacyUrl((await params).slug)! },
  }
}

export default async function Page({ params }: Props) {
  return <LegacyPage slug={(await params).slug} />
}
