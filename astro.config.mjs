import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'

// Static site: every page is plain HTML. English lives at the root, the other four languages
// under /pt, /es, /it and /fr, always with a trailing slash (GitHub Pages serves directories).
export default defineConfig({
  site: 'https://likwiid.com',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  devToolbar: { enabled: false },
  server: { port: 4321 },
  vite: { plugins: [tailwindcss()] },
})
