import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

import { createChat } from './scripts/chat.mjs'

function chatPlugin(): Plugin {
  function install(server: import('vite').ViteDevServer | import('vite').PreviewServer) {
    const { OPENAI_API_KEY } = loadEnv(server.config.mode, process.cwd(), 'OPENAI_')
    const chat = createChat(OPENAI_API_KEY)
    server.middlewares.use((req, res, next) => {
      if (req.url?.split('?')[0] === '/api/chat') return chat(req, res)
      next()
    })
  }
  return { name:'rainmakers-chat', configureServer:install, configurePreviewServer:install }
}

export default defineConfig({
  plugins:[react(), chatPlugin()],
  build:{emptyOutDir:true},
  ssr:{noExternal:['motion','framer-motion']}
})
