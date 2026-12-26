import { notFound } from 'next/navigation'
import pages from '../../.content/pages.json'
import Docs from '../Docs'
import { documentFor, expandsAllGroups } from '../navigation'

export const dynamicParams = false

export function generateStaticParams() {
  return pages.map(({ url }) => ({ slug: url.slice(1, -1).split('/') }))
}

type Props = { params: Promise<{ slug: string[] }> }

async function article(params: Props['params']) {
  const url = `/${(await params).slug.join('/')}/`
  if (!pages.some((entry) => entry.url === url)) notFound()
  return { url, page: documentFor(url)! }
}

export async function generateMetadata({ params }: Props) {
  const { url, page } = await article(params)
  return {
    title: `${page.title} · Rackit`,
    description: page.description,
    alternates: { canonical: url },
  }
}

export default async function Page({ params }: Props) {
  const { url, page } = await article(params)
  return <Docs key={url} id={page.key} expandAll={expandsAllGroups(url)} />
}
