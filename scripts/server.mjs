import { createServer } from 'node:http'
import sirv from 'sirv'
import { createChat } from './chat.mjs'

const chat = createChat(process.env.OPENAI_API_KEY)
const files = sirv('dist', { etag:true })
createServer((req, res) => {
  res.setHeader('X-Content-Type-Options','nosniff')
  res.setHeader('Referrer-Policy','strict-origin-when-cross-origin')
  res.setHeader('X-Frame-Options','DENY')
  res.setHeader('Permissions-Policy','camera=(), microphone=(), geolocation=()')
  if (req.url.split('?')[0] === '/api/chat') return chat(req,res)
  files(req,res)
}).listen(Number(process.env.PORT || 3000))
