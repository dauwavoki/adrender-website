import { useId, useState, type FormEvent } from 'react'

const MARKETING_CONTACT_URL = 'https://oxxsgplmsqajhvjveact.supabase.co/functions/v1/marketing-contact'

type Status = 'idle' | 'submitting' | 'success' | 'error'

type InterestFormProps = {
  /** Shown at the top of the message so the team knows which page it came from. */
  topic: 'Affiliates' | 'Partners'
  withCompany?: boolean
  messageLabel?: string
  submitLabel?: string
}

export function InterestForm({
  topic,
  withCompany = false,
  messageLabel = 'Your question',
  submitLabel = 'Send',
}: InterestFormProps) {
  const id = useId()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<Status>('idle')

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('submitting')
    const lines = [`[${topic} page]`]
    if (withCompany && company.trim()) lines.push(`Company / website: ${company.trim()}`)
    lines.push('', message.trim())
    try {
      const res = await fetch(MARKETING_CONTACT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'contact',
          email: email.trim(),
          name: name.trim(),
          message: lines.join('\n'),
        }),
      })
      if (!res.ok) throw new Error(`Request failed (${res.status})`)
      setStatus('success')
      setName('')
      setEmail('')
      setCompany('')
      setMessage('')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={onSubmit} className="contact-form pp-form">
      <div className="pp-form-pair">
        <div className="site-field">
          <label htmlFor={`${id}-name`}>Name</label>
          <input id={`${id}-name`} name="name" required value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="site-field">
          <label htmlFor={`${id}-email`}>Email</label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
      </div>
      {withCompany ? (
        <div className="site-field">
          <label htmlFor={`${id}-company`}>Company or website</label>
          <input id={`${id}-company`} name="company" value={company} onChange={(e) => setCompany(e.target.value)} />
        </div>
      ) : null}
      <div className="site-field">
        <label htmlFor={`${id}-message`}>{messageLabel}</label>
        <textarea
          id={`${id}-message`}
          name="message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>
      <button type="submit" className="site-btn site-btn-primary site-btn-block" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Sending…' : submitLabel}
      </button>
      {status === 'success' ? (
        <p className="site-meta" role="status">
          Sent. We&apos;ll reply within 24 hours.
        </p>
      ) : null}
      {status === 'error' ? (
        <p className="site-meta" role="alert">
          Something went wrong. Please try again, or email info@adrender.app.
        </p>
      ) : null}
    </form>
  )
}
