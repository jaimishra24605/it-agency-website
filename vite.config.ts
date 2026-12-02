import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

const publicCmsRoutes = /^\/cms-api\/(?:wp\/v2\/(?:services|pricing-packages|faqs|posts)|digivora\/v1\/site)$/
const inquiryRoute = '/cms-api/digivora/v1/inquiries'
const publicQueryKeys = new Set(['status', 'per_page', 'page', 'orderby', 'order', 'slug', '_fields', '_embed'])

export default defineConfig(({ mode }) => {
  const { WP_DEV_ORIGIN } = loadEnv(mode, process.cwd(), 'WP_DEV_')
  if (WP_DEV_ORIGIN) {
    const origin = new URL(WP_DEV_ORIGIN)
    if (!['https:', 'http:'].includes(origin.protocol) || origin.username || origin.password || origin.pathname !== '/' || origin.search || origin.hash) {
      throw new Error('WP_DEV_ORIGIN must be a WordPress HTTP(S) origin')
    }
  }

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'digivora-public-cms',
        configureServer(server) {
          server.middlewares.use('/cms-api', (req, res, next) => {
            const path = '/cms-api' + req.url
            const [pathname, query] = path.split(/\?(.*)/s)
            const isRead = req.method === 'GET' && publicCmsRoutes.test(pathname)
              && Array.from(new URLSearchParams(query).keys()).every((key) => publicQueryKeys.has(key))
            const isSubmission = req.method === 'POST' && path === inquiryRoute
            if (!isRead && !isSubmission) {
              res.writeHead(404).end()
              return
            }
            if (!WP_DEV_ORIGIN) {
              res.writeHead(503).end()
              return
            }
            next()
          })
        },
      },
    ],
    resolve: {
      alias: { '@': import.meta.dirname + '/src' },
    },
    server: {
      proxy: WP_DEV_ORIGIN ? {
        '^/cms-api/': {
          target: WP_DEV_ORIGIN,
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/cms-api/, '/wp-json'),
          configure(proxy) {
            proxy.on('proxyReq', (request) => {
              for (const header of ['cookie', 'authorization', 'x-wp-nonce', 'x-http-method-override']) {
                request.removeHeader(header)
              }
            })
            proxy.on('proxyRes', (response) => {
              delete response.headers['set-cookie']
            })
          },
        },
      } : undefined,
    },
  }
})
