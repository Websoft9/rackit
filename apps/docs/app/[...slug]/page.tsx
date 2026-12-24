import { notFound } from 'next/navigation'
import pages from '../../.content/pages.json'
import Docs from '../Docs'

export const dynamicParams = false

export function generateStaticParams() {
  return pages.map(({ url }) => ({ slug: url.slice(1, -1).split('/') }))
}

type Props = { params: Promise<{ slug: string[] }> }

async function article(params: Props['params']) {
  const url = `/${(await params).slug.join('/')}/`
  return pages.find((entry) => entry.url === url) ?? notFound()
}

export async function generateMetadata({ params }: Props) {
  const { title, url, description } = await article(params)
  return { title: `${title} · Rackit`, description, alternates: { canonical: url } }
}

export default async function Page({ params }: Props) {
  const { key } = await article(params)
  return <Docs key={key} id={key} />
}
