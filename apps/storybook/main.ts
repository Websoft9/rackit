import type { StorybookConfig } from '@storybook/react-vite'
export default {
  stories: ['./*.stories.tsx'],
  framework: '@storybook/react-vite',
  viteFinal: async (config) => ({ ...config, base: './' }),
} satisfies StorybookConfig
