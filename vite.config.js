import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Load ALL env vars (empty prefix) so GITHUB_TOKEN stays server-side only.
  // Do NOT prefix it with VITE_ — that would expose it to the browser bundle.
  const env = loadEnv(mode, import.meta.dirname, '')

  return {
    plugins: [react()],
    server: {
      proxy: {
        // Frontend calls /api/github/... and the dev server forwards it to
        // api.github.com with the secret token attached. The token never
        // reaches the browser.
        '/api/github': {
          target: 'https://api.github.com',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api\/github/, ''),
          configure: (proxy) => {
            proxy.on('proxyReq', (proxyReq) => {
              proxyReq.setHeader('Accept', 'application/vnd.github+json')
              proxyReq.setHeader('User-Agent', 'dev-drive-portfolio')
              if (env.GITHUB_TOKEN) {
                proxyReq.setHeader(
                  'Authorization',
                  `Bearer ${env.GITHUB_TOKEN}`
                )
              }
            })
          },
        },
      },
    },
  }
})
