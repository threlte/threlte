import adapter from '@sveltejs/adapter-auto'
import { sveltekit } from '@sveltejs/kit/vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import { playwright } from '@vitest/browser-playwright'
import { defineConfig } from 'vite'

export default defineConfig(({ mode }) => ({
  plugins: [mode === 'test' ? svelte() : sveltekit({ adapter: adapter() })],
  resolve: {
    conditions: mode === 'test' ? ['browser'] : undefined
  },
  optimizeDeps:
    mode === 'test'
      ? {
          exclude: ['@threlte/core', '@threlte/extras'],
          entries: ['src/lib/**/*.svelte', '../extras/src/lib/index.ts']
        }
      : undefined,
  test: {
    include: ['src/**/*.{test,spec}.ts'],
    browser: {
      enabled: true,
      provider: playwright(),
      instances: [{ browser: 'chromium' }]
    }
  }
}))
