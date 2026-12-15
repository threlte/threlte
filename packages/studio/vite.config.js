import adapter from '@sveltejs/adapter-auto'
import { sveltekit } from '@sveltejs/kit/vite'
import { defineConfig } from 'vitest/config'
import { threlteStudio } from './src/lib/vite.ts'
import Inspect from 'vite-plugin-inspect'

const config = defineConfig({
  plugins: [Inspect(), threlteStudio(), sveltekit({ adapter: adapter() })],
  test: {
    include: ['src/**/*.test.ts']
  }
})

export default config
