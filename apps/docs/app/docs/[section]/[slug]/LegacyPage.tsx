'use client'
import { useEffect } from 'react'
import { legacyUrl } from '../../../navigation'

export default function LegacyPage({ slug }: { slug: string }) {
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const target = legacyUrl(slug, params.get('area'))!
    params.delete('area')
    params.delete('translation')
    location.replace(target + (params.size ? '?' + params : '') + location.hash)
  }, [slug])
  return (
    <main>
      <a href={legacyUrl(slug)!}>Continue to the documentation</a>
    </main>
  )
}
