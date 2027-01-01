import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath } from 'node:url'

// Pages supplies a subpath without the slash needed by BASE_URL + 'images/…'.
const base = process.env.VITE_BASE_PATH || '/'

export default defineConfig({
  base: base.endsWith('/') ? base : base + '/',
  plugins: [vue()],
  resolve: {
    alias: [
      { find: '@', replacement: fileURLToPath(new URL('./src', import.meta.url)) },
      {
        find: /^vue-fluent-widgets$/,
        replacement: fileURLToPath(
          new URL('../packages/vue-fluent-widgets/src/index.js', import.meta.url)
        )
      }
    ]
  },
  server: {
    port: 5174
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets'
  }
})
