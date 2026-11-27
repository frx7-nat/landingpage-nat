import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        filmes: fileURLToPath(new URL('./filmes/index.html', import.meta.url)),
        portfolio: fileURLToPath(new URL('./portfolio/index.html', import.meta.url)),
        contratacao: fileURLToPath(new URL('./contratacao/index.html', import.meta.url)),
      },
    },
  },
  plugins: [
    {
      name: 'portfolio-directory-index',
      configureServer(server) {
        server.middlewares.use((request, _response, next) => {
          const directories = ['/galeria', '/filmes', '/portfolio', '/contratacao']
          const url = new URL(request.url ?? '/', 'http://localhost')
          const directory = url.pathname.replace(/\/$/, '')
          if (directories.includes(directory)) {
            request.url = `${directory}/index.html${url.search}`
          }
          next()
        })
      },
    },
    react(),
    tailwindcss(),
  ],
})
