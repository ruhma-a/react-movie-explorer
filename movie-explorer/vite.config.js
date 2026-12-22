import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// Vercel runs api/movies.js in production. This runs it for `npm run dev`.
const localApi = () => ({
  name: 'local-api',
  configureServer(server) {
    server.middlewares.use('/api/movies', async (req, res) => {
      const { GET } = await server.ssrLoadModule('/api/movies.js')
      const response = await GET({ url: req.originalUrl })
      res.statusCode = response.status
      response.headers.forEach((value, name) => res.setHeader(name, value))
      res.end(await response.text())
    })
  },
})

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // No VITE_ prefix: the token stays on the server and out of the built site.
  process.env.TMDB_TOKEN ??= loadEnv(mode, process.cwd(), 'TMDB_').TMDB_TOKEN ?? ''
  return { plugins: [react(), localApi()] }
})
