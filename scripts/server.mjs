import { createServer } from 'node:http'
import sirv from 'sirv'
import { createChat } from './chat.mjs'

const openRouterKey = process.env.OPENROUTER_API_KEY
const chat = createChat(openRouterKey || process.env.OPENAI_API_KEY, fetch, openRouterKey ? 'openrouter' : 'openai')
const files = sirv('dist', { etag:true })
createServer((req, res) => {
  res.setHeader('X-Content-Type-Options','nosniff')
  res.setHeader('Referrer-Policy','strict-origin-when-cross-origin')
  res.setHeader('X-Frame-Options','DENY')
  res.setHeader('Permissions-Policy','camera=(), microphone=(), geolocation=()')
  if (req.url.split('?')[0] === '/api/chat') return chat(req,res)
  files(req,res)
}).listen(Number(process.env.PORT || 3000))
