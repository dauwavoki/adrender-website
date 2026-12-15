import { Fragment, useCallback, useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ChatCircleDots, PaperPlaneRight, X } from '@phosphor-icons/react'
import { callFreeToolAi } from '../../lib/freeToolsAi'
import { useSignedIn } from '../../lib/sitePass'

type Message = { id: string; role: 'client' | 'ai' | 'admin'; body: string; created_at: string }

type Stored = { ticket: string; token: string; aiName: string; status: string; emailSent?: boolean; messages: Message[] }

const STORAGE_KEY = 'adrender.chat'
const POLL_OPEN_MS = 6000
const POLL_CLOSED_MS = 45000

/** Opening line that fits the page the chat is opened on. Shown only on screen, not saved. */
function introFor(path: string): string {
  if (path.startsWith('/tools/')) return 'Hi. Questions about this tool, or about making the ads themselves in AdRender? Ask me.'
  if (path.startsWith('/guides/')) return 'Hi. Stuck on a step in this guide, or want to know how AdRender does it? Ask me.'
  if (path.startsWith('/vs-')) return 'Hi. Comparing tools? Ask me how AdRender handles anything on this page.'
  if (path.startsWith('/blog')) return 'Hi. Questions about this post or about AdRender? Ask me.'
  if (path.startsWith('/solutions') || path.startsWith('/lp/')) return 'Hi. Want to know if AdRender fits what you sell? Ask me.'
  if (path.startsWith('/faq')) return 'Hi. Didn’t find your answer in the FAQ? Ask me.'
  if (path.startsWith('/tutorials')) return 'Hi. Questions about a tutorial or a step in the app? Ask me.'
  return 'Hi. Ask me anything about AdRender: how it works, sizes, plans or getting started.'
}

function readStored(): Stored | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Stored
    return parsed && typeof parsed.ticket === 'string' && typeof parsed.token === 'string' ? parsed : null
  } catch {
    return null
  }
}

function writeStored(value: Stored | null) {
  try {
    if (value) localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...value, messages: value.messages.slice(-60) }))
    else localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Storage unavailable: the chat still works for this page view.
  }
}

/** **bold** as strong text; everything else as typed. Line breaks come from CSS. */
function renderBody(body: string) {
  return body.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') && part.length > 4 ? (
      <strong key={i}>{part.slice(2, -2)}</strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  )
}

function asMessages(raw: unknown): Message[] {
  if (!Array.isArray(raw)) return []
  return raw.filter(
    (m): m is Message =>
      !!m &&
      typeof m === 'object' &&
      typeof (m as Message).id === 'string' &&
      typeof (m as Message).body === 'string' &&
      ['client', 'ai', 'admin'].includes((m as Message).role),
  )
}

/**
 * Website help chat. The same support AI as the in-app chat answers, and every
 * conversation is a support ticket, so the team sees it in admin Tickets and can
 * reply here as a person.
 */
export function SiteChat() {
  const location = useLocation()
  const signedIn = useSignedIn()
  const [open, setOpen] = useState(false)
  const [chat, setChat] = useState<Stored | null>(null)
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const [note, setNote] = useState<string | null>(null)
  const [stopped, setStopped] = useState(false)
  const [unread, setUnread] = useState(false)
  const [email, setEmail] = useState('')
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const chatRef = useRef<Stored | null>(null)

  useEffect(() => {
    chatRef.current = chat
  }, [chat])

  useEffect(() => {
    const stored = readStored()
    chatRef.current = stored
    setChat(stored)
  }, [])

  const update = useCallback((next: Stored | null) => {
    chatRef.current = next
    setChat(next)
    writeStored(next)
  }, [])

  const poll = useCallback(async () => {
    const current = chatRef.current
    if (!current) return
    const after = current.messages[current.messages.length - 1]?.created_at
    const result = await callFreeToolAi({ action: 'chat_poll', ticket: current.ticket, token: current.token, after })
    if (!result.ok) return
    const fresh = asMessages(result.raw.messages).filter((m) => !current.messages.some((x) => x.id === m.id))
    const status = typeof result.raw.status === 'string' ? result.raw.status : current.status
    if (fresh.length === 0 && status === current.status) return
    if (fresh.length > 0) setUnread(true)
    update({ ...current, status, messages: [...current.messages, ...fresh] })
  }, [update])

  const ticketId = chat?.ticket
  useEffect(() => {
    if (!ticketId) return
    if (open) void poll()
    const timer = window.setInterval(() => void poll(), open ? POLL_OPEN_MS : POLL_CLOSED_MS)
    return () => window.clearInterval(timer)
  }, [open, ticketId, poll])

  const messageCount = chat?.messages.length ?? 0
  useEffect(() => {
    if (open) setUnread(false)
  }, [open, messageCount])

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight })
  }, [messageCount, busy, open])

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  async function send() {
    const text = draft.trim()
    if (!text || busy || stopped) return
    setDraft('')
    setBusy(true)
    setNote(null)
    const current = chatRef.current
    const result = await callFreeToolAi({
      action: 'chat',
      message: text,
      page: location.pathname,
      ...(current ? { ticket: current.ticket, token: current.token } : {}),
    })
    setBusy(false)
    if (result.ok && typeof result.raw.ticket === 'string' && typeof result.raw.token === 'string') {
      const sameTicket = current?.ticket === result.raw.ticket
      const incoming = asMessages(result.raw.messages)
      update({
        ticket: result.raw.ticket,
        token: result.raw.token,
        aiName: typeof result.raw.ai_name === 'string' ? result.raw.ai_name : 'AdRender',
        status: typeof result.raw.status === 'string' ? result.raw.status : 'open',
        emailSent: sameTicket ? current?.emailSent : false,
        messages: [...(sameTicket && current ? current.messages : []), ...incoming],
      })
      return
    }
    setDraft(text)
    if (!result.ok && result.limit) {
      setStopped(true)
      setNote(
        result.signedIn
          ? 'You have reached today’s chat limit here. The chat inside the app is always open to you.'
          : 'You have reached today’s free chat messages. Sign up free to keep chatting in the app.',
      )
      return
    }
    setNote('Sorry, that did not send. Please try again in a moment.')
  }

  async function sendEmail() {
    const current = chatRef.current
    const value = email.trim()
    if (!current || !value) return
    const result = await callFreeToolAi({ action: 'chat_email', ticket: current.ticket, token: current.token, email: value })
    if (result.ok) {
      update({ ...current, emailSent: true })
      setNote('Thanks. A person will reply here, and by email if you have left the page.')
    } else {
      setNote(result.message || 'Check the email address and try again.')
    }
  }

  const staffReplied = !!chat?.messages.some((m) => m.role === 'admin')
  const waitingOnPerson = !!chat && (chat.status === 'escalated' || chat.status === 'pending') && !staffReplied

  if (!open) {
    return (
      <button type="button" className="site-chat-launch" onClick={() => setOpen(true)} aria-label="Ask a question">
        <ChatCircleDots size={22} weight="fill" aria-hidden />
        <span>Ask a question</span>
        {unread ? <i className="site-chat-unread" aria-label="New reply" /> : null}
      </button>
    )
  }

  return (
    <section className="site-chat" aria-label="AdRender help chat">
      <header className="site-chat-head">
        <div>
          <p className="site-chat-title">{chat ? `${chat.aiName} from AdRender` : 'AdRender help'}</p>
          <p className="site-chat-sub">
            {staffReplied
              ? 'A person from the team is replying.'
              : signedIn
                ? 'You are signed in, so this chat also shows in the app.'
                : 'AI answers right away. A person can step in.'}
          </p>
        </div>
        <button type="button" className="site-chat-close" onClick={() => setOpen(false)} aria-label="Close chat">
          <X size={18} />
        </button>
      </header>
      <div className="site-chat-list" ref={listRef} aria-live="polite">
        <p className="site-chat-msg is-ai">{introFor(location.pathname)}</p>
        {chat?.messages.map((m) => (
          <div key={m.id} className={`site-chat-row is-${m.role}`}>
            {m.role === 'admin' ? <span className="site-chat-who">AdRender team</span> : null}
            <p className={`site-chat-msg is-${m.role}`}>{renderBody(m.body)}</p>
          </div>
        ))}
        {busy ? <p className="site-chat-msg is-ai is-typing">Typing…</p> : null}
        {waitingOnPerson && !chat?.emailSent ? (
          <form
            className="site-chat-email"
            onSubmit={(event) => {
              event.preventDefault()
              void sendEmail()
            }}
          >
            <label htmlFor="site-chat-email">Leave your email in case you close this page</label>
            <div>
              <input
                id="site-chat-email"
                type="email"
                value={email}
                placeholder="you@example.com"
                onChange={(event) => setEmail(event.target.value)}
              />
              <button type="submit" disabled={!email.trim()}>
                Send
              </button>
            </div>
          </form>
        ) : null}
        {note ? <p className="site-chat-note">{note}</p> : null}
      </div>
      <form
        className="site-chat-form"
        onSubmit={(event) => {
          event.preventDefault()
          void send()
        }}
      >
        <textarea
          ref={inputRef}
          className="site-chat-input"
          rows={1}
          value={draft}
          placeholder="Type your question"
          maxLength={1500}
          disabled={stopped}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey) {
              event.preventDefault()
              void send()
            }
          }}
        />
        <button type="submit" className="site-chat-send" disabled={busy || !draft.trim() || stopped} aria-label="Send">
          <PaperPlaneRight size={18} weight="fill" />
        </button>
      </form>
    </section>
  )
}
