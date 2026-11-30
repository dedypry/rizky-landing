import { cpSync } from 'node:fs'
import { resolve } from 'node:path'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'

/** Salin vercel.json + 404.html ke dist agar rewrite SPA aktif juga saat deploy folder dist saja. */
function vercelSpaFallback(): Plugin {
  return {
    name: 'vercel-spa-fallback',
    closeBundle() {
      const root = resolve(__dirname)
      const out = resolve(root, 'dist')
      cpSync(resolve(root, 'vercel.json'), resolve(out, 'vercel.json'))
      cpSync(resolve(out, 'index.html'), resolve(out, '404.html'))
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
    vercelSpaFallback(),
  ],
})
