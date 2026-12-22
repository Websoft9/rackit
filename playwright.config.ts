import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: 'tests',
  testMatch: '*.spec.ts',
  timeout: 60000,
  webServer: { command: 'pnpm exec serve apps/docs/out -l 4174', url: 'http://localhost:4174' },
  use: {
    baseURL: 'http://localhost:4174',
    channel: 'chrome',
    viewport: { width: 1440, height: 1000 },
    reducedMotion: 'reduce',
  },
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.012, animations: 'disabled' } },
})
