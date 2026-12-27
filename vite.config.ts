import fs from 'node:fs'
import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const DEFAULT_SITE_URL = 'https://buildruntimes.vercel.app'

function resolveSiteUrl(): string {
  const raw =
    process.env.VITE_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : DEFAULT_SITE_URL)
  return raw.replace(/\/+$/, '')
}

function seoUrlPlugin(): Plugin {
  const siteUrl = resolveSiteUrl()
  const buildDate = new Date().toISOString().slice(0, 10)

  return {
    name: 'buildruntime-seo-url',
    transformIndexHtml(html) {
      return html.replaceAll('__SITE_URL__', siteUrl)
    },
    closeBundle() {
      const distDir = path.resolve(import.meta.dirname, 'dist')
      for (const file of ['robots.txt', 'sitemap.xml']) {
        const target = path.join(distDir, file)
        if (!fs.existsSync(target)) continue
        const updated = fs
          .readFileSync(target, 'utf8')
          .replaceAll(DEFAULT_SITE_URL, siteUrl)
          .replace(/<lastmod>[^<]+<\/lastmod>/, `<lastmod>${buildDate}</lastmod>`)
        fs.writeFileSync(target, updated, 'utf8')
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), seoUrlPlugin()],
  build: {
    sourcemap: false,
  },
});
