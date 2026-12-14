import AutoImport from 'astro-auto-import'
import { defineConfig } from 'astro/config'
import { resolve } from 'path'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import rehypeSlug from 'rehype-slug'
import mkcert from 'vite-plugin-mkcert'
import { threlteStudio } from '@threlte/studio/vite'
import type { Plugin } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import preact from '@astrojs/preact'
import svelte from '@astrojs/svelte'
import mdx from '@astrojs/mdx'
import { unified } from '@astrojs/markdown-remark'
import sitemap from '@astrojs/sitemap'

// "@theatre/core" needs to be externalized in development mode but not in production!
const noExternal = ['three', 'troika-three-text', 'postprocessing', '@pmndrs/vanilla']
if (process.env.NODE_ENV === 'production') {
  noExternal.push('@theatre/core')
}

// https://astro.build/config
export default defineConfig({
  site: 'https://threlte.xyz',
  // TODO: Remove base once threlte.xyz custom domain is linked
  base: process.env.BASE_PATH ? `/${process.env.BASE_PATH.replace(/^\/|\/$/g, '')}/` : '/',
  compressHTML: false,
  markdown: {
    syntaxHighlight: false,
    processor: unified({
      rehypePlugins: [rehypeSlug, rehypeAutolinkHeadings]
    })
  },
  prefetch: {
    prefetchAll: true
  },
  experimental: {
    clientPrerender: true
  },
  integrations: [
    AutoImport({
      imports: [
        '$components/Example/Example.astro',
        '$components/Tip/Tip.astro',
        '$components/Tabs/Tabs.astro',
        '$components/Tabs/Tab.astro'
      ]
    }),
    svelte(),
    mdx(),
    preact({ compat: true, include: ['**/*.tsx'] }),
    sitemap({
      // `/examples/*` are iframe runtimes with no indexable content; keep `/docs/examples/*`.
      filter: (page) => !new URL(page).pathname.startsWith('/examples/')
    })
  ],
  output: 'static',
  vite: {
    resolve: {
      alias: {
        $lib: resolve('./src/lib'),
        $components: resolve('./src/components'),
        $layouts: resolve('./src/layouts'),
        $pages: resolve('./src/pages'),
        $styles: resolve('./src/styles'),
        $assets: resolve('./src/assets'),
        $examples: resolve('./src/examples'),
        $hooks: resolve('./src/hooks'),
        'gl-noise': resolve('./node_modules/gl-noise/build/glNoise.m.js')
      }
    },
    // Use https and generate a cert to allow XR debugging.
    server: {
      ...(process.argv.includes('--https') ? { https: {} } : {})
    },
    plugins: process.argv.includes('--https')
      ? [threlteStudio() as unknown as Plugin, mkcert(), tailwindcss()]
      : [threlteStudio() as unknown as Plugin, tailwindcss()],
    ssr: {
      noExternal: noExternal
    },
    optimizeDeps: {
      exclude: ['threlte-uikit'],
      rolldownOptions: {
        transform: {
          target: 'esnext'
        }
      }
    },
    build: {
      target: 'esnext',
      minify: 'esbuild',
      terserOptions: {
        keep_classnames: true
      },
      rollupOptions: {
        external: ['sharp'],
        output: {
          manualChunks: undefined
        }
      }
    }
  },
  build: {
    concurrency: 4
  }
})
