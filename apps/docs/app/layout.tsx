import '@fontsource-variable/inter'
import '@websoft9/styles/theme.css'
import './site.css'
import { TranslationGate } from './TranslationGate'
export const metadata = {
  metadataBase: new URL('https://design.websoft9.com'),
  title: 'Rackit Design System',
  description: 'Foundations, components and patterns for Websoft9 products.',
  icons: { icon: '/mark.svg' },
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" translate="no" suppressHydrationWarning>
      <body data-w9="documentation" suppressHydrationWarning>
        <TranslationGate />
        {children}
      </body>
    </html>
  )
}
