import { buildContent, root } from './content.mjs'
import { watch } from 'node:fs'
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js'

export default function config(phase) {
  return {
    // Static export rejects unknown dynamic params with a 500 in dev.
    // Serve normal 404s locally and enable export for production builds.
    output: phase === PHASE_DEVELOPMENT_SERVER ? undefined : 'export',
    trailingSlash: true,
    devIndicators: false,
    experimental: { cpus: 2 },
    webpack(config, { dev, isServer }) {
      if (dev && !isServer) {
        let timer
        let pending = Promise.resolve()
        watch(root, { recursive: true, persistent: false }, () => {
          clearTimeout(timer)
          timer = setTimeout(() => {
            pending = pending.then(buildContent).catch(console.error)
          }, 100)
        })
      }
      return config
    },
  }
}
