import { buildContent, root } from './content.mjs'
import { watch } from 'node:fs'

export default {
  output: 'export',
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
