import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

import { createChat } from './scripts/chat.mjs'

function chatPlugin(): Plugin {
  function install(server: import('vite').ViteDevServer | import('vite').PreviewServer) {
    const openRouterKey = loadEnv(server.config.mode, process.cwd(), 'OPENROUTER_').OPENROUTER_API_KEY
    const openAiKey = loadEnv(server.config.mode, process.cwd(), 'OPENAI_').OPENAI_API_KEY
    const chat = createChat(openRouterKey || openAiKey, fetch, openRouterKey ? 'openrouter' : 'openai')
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
