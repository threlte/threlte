import adapter from '@sveltejs/adapter-auto'
import { sveltekit } from '@sveltejs/kit/vite'
import { threeMinifier } from '@yushijinhun/three-minifier-rollup'

/**
 * @type {import('vite').UserConfig}
 */
const config = {
  plugins: [sveltekit({ adapter: adapter() }), { ...threeMinifier(), enforce: 'pre' }]
}

export default config
