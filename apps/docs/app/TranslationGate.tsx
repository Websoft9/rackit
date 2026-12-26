'use client'
import { useEffect } from 'react'

// Keep browser translation from mutating the DOM before React hydrates,
// then allow it again once React has attached to the page.
export function TranslationGate() {
  useEffect(() => {
    document.documentElement.removeAttribute('translate')
    document.head
      .querySelector<HTMLMetaElement>('meta[name="google"][content="notranslate"]')
      ?.remove()
  }, [])
  return null
}
