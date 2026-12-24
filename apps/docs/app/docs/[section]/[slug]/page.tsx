import Docs from '../../../Docs'
import pages from '../../../../.content/pages.json'

export const dynamicParams = false

export function generateStaticParams() {
  return pages.map(({ section, key }) => ({ section, slug: key }))
}

type Props = { params: Promise<{ section: string; slug: string }> }

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const entry = pages.find((page) => page.key === slug)!
  return { title: `${entry.title} · Rackit`, alternates: { canonical: entry.url } }
}

export default async function Page({ params }: Props) {
  return <Docs initial={(await params).slug} />
}
