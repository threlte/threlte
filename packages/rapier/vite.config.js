import adapter from '@sveltejs/adapter-auto'
import { sveltekit } from '@sveltejs/kit/vite'

/**
 * @type {import('vite').UserConfig}
 */
const config = {
  plugins: [sveltekit({ adapter: adapter() })]
}

export default config
