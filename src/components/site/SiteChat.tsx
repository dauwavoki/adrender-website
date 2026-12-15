import { useEffect, useRef, useState } from 'react'
import { ChatCircleDots, PaperPlaneRight, X } from '@phosphor-icons/react'
import { callFreeToolAi } from '../../lib/freeToolsAi'
import { useSignedIn } from '../../lib/sitePass'

type Message = { role: 'user' | 'assistant'; content: string }

const GREETING = 'Hi, I can answer questions about AdRender: how it works, sizes, plans and getting started.'

/**
 * Website service chat. Answers come from AdRender's AI and help articles, the same
 * ones the in-app support chat uses. No account needed; a person is one email away.
 */
export function SiteChat() {
  const signedIn = useSignedIn()
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const [stopped, setStopped] = useState<string | null>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight })
  }, [messages, busy])

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  async function send() {
    const text = draft.trim()
    if (!text || busy || stopped) return
    const next: Message[] = [...messages, { role: 'user', content: text }]
    setMessages(next)
    setDraft('')
    setBusy(true)
    const result = await callFreeToolAi({ action: 'chat', messages: next })
    setBusy(false)
    if (result.ok && result.reply) {
      setMessages([...next, { role: 'assistant', content: result.reply }])
      return
    }
    if (!result.ok && result.limit) {
      setStopped(
        result.signedIn
          ? 'You have reached today’s chat limit here. Open the app for the support chat, or email info@adrender.app.'
          : 'You have reached today’s free chat messages. Email us at info@adrender.app and we will reply.',
      )
      return
    }
    setMessages([
      ...next,
      {
        role: 'assistant',
        content: 'Sorry, I could not answer just now. Please try again, or email info@adrender.app.',
      },
    ])
  }

  if (!open) {
    return (
      <button type="button" className="site-chat-launch" onClick={() => setOpen(true)} aria-label="Ask a question">
        <ChatCircleDots size={22} weight="fill" aria-hidden />
        <span>Ask a question</span>
      </button>
    )
  }

  return (
    <section className="site-chat" aria-label="AdRender help chat">
      <header className="site-chat-head">
        <div>
          <p className="site-chat-title">AdRender help</p>
          <p className="site-chat-sub">
            {signedIn ? 'For your account, use the chat in the app.' : 'AI answers. A person at info@adrender.app.'}
          </p>
        </div>
        <button type="button" className="site-chat-close" onClick={() => setOpen(false)} aria-label="Close chat">
          <X size={18} />
        </button>
      </header>
      <div className="site-chat-list" ref={listRef} aria-live="polite">
        <p className="site-chat-msg is-assistant">{GREETING}</p>
        {messages.map((m, i) => (
          <p key={i} className={`site-chat-msg is-${m.role}`}>
            {m.content}
          </p>
        ))}
        {busy ? <p className="site-chat-msg is-assistant is-typing">Typing…</p> : null}
        {stopped ? <p className="site-chat-note">{stopped}</p> : null}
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
          disabled={Boolean(stopped)}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey) {
              event.preventDefault()
              void send()
            }
          }}
        />
        <button type="submit" className="site-chat-send" disabled={busy || !draft.trim() || Boolean(stopped)} aria-label="Send">
          <PaperPlaneRight size={18} weight="fill" />
        </button>
      </form>
    </section>
  )
}
