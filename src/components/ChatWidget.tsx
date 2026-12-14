import { useEffect, useRef, useState } from 'react'
import { ArrowUp, MessageCircle, X } from 'lucide-react'
import { whatsapp } from '../lib/config'
import { Button } from './Button'
import './chat.css'

const topics = ['Pricing', 'Sales Engine', 'Inbound', 'Outbound']
const greeting = 'Hi! Need help with your sales?'
const team = whatsapp("Hi Rainmakers, I'd like to talk to your team about my sales needs.")
const hintKey = 'rainmakers-chat-greeting'
type Message = { text: string; user?: boolean; whatsapp?: boolean }

function rememberGreeting() {
  try { localStorage.setItem(hintKey, 'seen') } catch { /* Storage is optional. */ }
}

function TeamLink() {
  return <a href={team} target="_blank" rel="noopener noreferrer">
    <MessageCircle size={15} aria-hidden="true" />Talk to the team
  </a>
}

export function ChatWidget() {
  const dialog = useRef<HTMLDialogElement>(null)
  const launcher = useRef<HTMLButtonElement>(null)
  const dock = useRef<HTMLDivElement>(null)
  const log = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const [open, setOpen] = useState(false)
  const [hint, setHint] = useState(false)
  const [draft, setDraft] = useState('')
  const [pending, setPending] = useState(false)
  const [messages, setMessages] = useState<Message[]>([{text:greeting}])

  useEffect(() => {
    if (open) return
    try { if (localStorage.getItem(hintKey)) return } catch { /* Private browsing */ }
    const show = setTimeout(() => { setHint(true); rememberGreeting() }, 4000)
    const hide = setTimeout(() => setHint(false), 12000)
    return () => { clearTimeout(show); clearTimeout(hide) }
  }, [open])

  // Keep the floating control clear of mobile CTAs, form controls and the wave toggle.
  useEffect(() => {
    const element = dock.current
    if (!element || open) return
    let frame = 0
    let settle = 0
    const place = () => {
      frame = 0
      const box = element.getBoundingClientRect()
      const base = window.innerHeight - parseFloat(getComputedStyle(element).bottom)
      const controls = document.querySelectorAll<HTMLElement>('main :is(button,a,input,select,textarea), footer a')
      const overlaps = Array.from(controls, el => el.getBoundingClientRect())
        .filter(r => r.width && r.right > box.left - 8 && r.left < box.right + 8 && r.top < base + 8 && r.bottom > 0)
        .sort((a,b) => b.bottom - a.bottom)
      let bottom = base
      for (const rect of overlaps) {
        if (rect.top < bottom + 8 && rect.bottom > bottom - box.height - 8) bottom = rect.top - 10
      }
      // A dense group of full-width controls can leave no free slot on a small screen.
      element.style.visibility = bottom < box.height + 12 ? 'hidden' : ''
      element.style.translate = '0 ' + Math.min(0, bottom - base) + 'px'
      if (settle-- > 0) frame = requestAnimationFrame(place)
    }
    const schedule = () => {
      settle = 3
      if (!frame) frame = requestAnimationFrame(place)
    }
    const observer = new ResizeObserver(schedule)
    observer.observe(document.body)
    observer.observe(element)
    const main = document.querySelector('main')
    const changes = new MutationObserver(schedule)
    if (main) changes.observe(main, { subtree:true, childList:true })
    schedule()
    window.addEventListener('scroll', schedule, { passive:true })
    window.addEventListener('resize', schedule)
    return () => {
      observer.disconnect()
      changes.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [open, hint])

  useEffect(() => {
    if (open && log.current) log.current.scrollTop = log.current.scrollHeight
  }, [open, messages, pending])

  function launch() {
    rememberGreeting()
    setHint(false)
    dialog.current?.showModal()
    setOpen(true)
    input.current?.focus({ preventScroll:true })
  }

  async function send(value: string) {
    const message = value.trim()
    if (!message || pending) return
    const previous = messages.filter(m => m.user).slice(-2).map(m => m.text)
    setMessages(list => [...list, { text:message, user:true }])
    if (value === draft) setDraft('')
    setPending(true)
    input.current?.focus({ preventScroll:true })
    let answer: Message
    try {
      const response = await fetch('/api/chat', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body:JSON.stringify({ message, previous }), signal:AbortSignal.timeout(17000)
      })
      const data = await response.json()
      if (typeof data.reply !== 'string' || !data.reply) throw new Error()
      answer = { text:data.reply, whatsapp:!response.ok || data.whatsapp === true }
    } catch {
      answer = { text:'Chat is unavailable right now. Please reach us on WhatsApp.', whatsapp:true }
    }
    setMessages(list => [...list, answer])
    setPending(false)
  }

  return <>
    <div className="chat-dock" ref={dock} hidden={open}>
      {hint && <Button variant="control" className="chat-hint" onClick={launch}>{greeting}</Button>}
      <Button variant="control" ref={launcher} className="chat-launch" aria-label="Open Rainmakers Assistant"
        aria-haspopup="dialog" aria-controls="chat-window" aria-expanded={open} onClick={launch}>
        <MessageCircle size={27} aria-hidden="true"/>
      </Button>
    </div>
    <dialog id="chat-window" ref={dialog} aria-labelledby="chat-title" onClose={() => {
      setOpen(false)
      requestAnimationFrame(() => launcher.current?.focus({ preventScroll:true }))
    }}>
      <div className="chat-header">
        <h2 id="chat-title">Rainmakers Assistant</h2><span>AI</span>
        <Button variant="control" aria-label="Close chat" onClick={() => dialog.current?.close()}><X size={20}/></Button>
      </div>
      <div className="chat-log" ref={log} role="log" aria-label="Conversation" aria-live="polite" tabIndex={0}>
        {messages.map((m,i) => <div className="chat-message" data-user={!!m.user} key={i}>
          <span className="sr-only">{m.user ? 'You' : 'Assistant'}: </span>{m.text}
          {m.whatsapp && <TeamLink/>}
        </div>)}
        {pending && <div className="chat-typing" role="status"><span className="sr-only">Assistant is typing</span><i/><i/><i/></div>}
      </div>
      <div className="chat-replies" role="group" aria-label="Quick replies">
        {topics.map(topic => <Button variant="control" key={topic} disabled={pending} onClick={() => send(topic)}>{topic}</Button>)}
        <TeamLink/>
      </div>
      <form className="chat-compose" onSubmit={event => { event.preventDefault(); void send(draft) }}>
        <input ref={input} aria-label="Message Rainmakers Assistant" placeholder="Type a message..." maxLength={500}
          value={draft} onChange={event => setDraft(event.target.value)} />
        <Button variant="control" type="submit" aria-label="Send message" disabled={pending || !draft.trim()}><ArrowUp size={20}/></Button>
      </form>
    </dialog>
  </>
}
