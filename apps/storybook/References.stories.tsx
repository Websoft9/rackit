import React from 'react'

export default { title: 'Websoft9/Reference pages', parameters: { layout: 'fullscreen' } }

// Use the exported pages so links, portals and styles run in their actual document.
function Preview({ path, title }: { path: string; title: string }) {
  const root = location.port === '6006' ? `${location.protocol}//${location.hostname}:3000` : ''
  return (
    <iframe
      src={`${root}/${path}/`}
      title={title}
      style={{ display: 'block', width: '100%', height: '100vh', border: 0 }}
    />
  )
}
export const ApplicationManagement = () => <Preview path="applications" title="Application management" />
export const ProductLandingPage = () => <Preview path="landing" title="Product landing page" />
