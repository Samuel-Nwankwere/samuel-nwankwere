import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// On Vercel, files in the /api folder run as serverless functions.
// `npm run dev` (Vite) doesn't do that by itself, so this small plugin
// runs api/contact.js locally too. That way you can test the form on your computer.
// It only runs during development and is not part of the built website.
function localApi() {
  return {
    name: 'local-api',
    apply: 'serve',
    configureServer(server) {
      // Make the values from your local .env file available to the API code
      const env = loadEnv(server.config.mode, process.cwd(), '')
      Object.assign(process.env, env)

      server.middlewares.use('/api/contact', async (req, res) => {
        // Read the request body
        let raw = ''
        for await (const chunk of req) raw += chunk
        try {
          req.body = raw ? JSON.parse(raw) : {}
        } catch {
          req.body = raw
        }

        // Add the small helpers Vercel provides: res.status() and res.json()
        res.status = (code) => {
          res.statusCode = code
          return res
        }
        res.json = (data) => {
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify(data))
        }

        // Load the latest version of the function and run it
        const { default: handler } = await server.ssrLoadModule('/api/contact.js')
        await handler(req, res)
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), localApi()],
})
