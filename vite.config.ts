import { defineConfig } from 'vite'
import fs from 'fs'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { parseSiteConfig } from './src/parseSiteConfig'

// When the intro is on, keep the page black until the app loads so it doesn't flash cream first.
const introBackdrop = {
  name: 'intro-backdrop',
  transformIndexHtml() {
    const { intro } = parseSiteConfig(fs.readFileSync(path.resolve(__dirname, 'site.config.yaml'), 'utf8'))
    return intro
      ? [{
          tag: 'style',
          children: '@media (prefers-reduced-motion: no-preference) { #root:empty { position: fixed; inset: 0; background: #000; } }',
          injectTo: 'head' as const,
        }]
      : []
  },
}

export default defineConfig({
  base: '/Portfolio/', // use your exact repo name here
  plugins: [
    react(),
    tailwindcss(),
    introBackdrop,
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  assetsInclude: ['**/*.svg', '**/*.csv'],
})