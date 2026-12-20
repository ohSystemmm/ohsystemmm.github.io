import { useState } from 'react'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function ContactForm({ recipientName, recipientEmail, formEndpoint }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState({
    state: 'idle', // 'idle', 'sending', 'sent', 'error'
    log: 'Ready to send',
  })
  const [copiedPayload, setCopiedPayload] = useState(false)

  const buildFormattedPayload = () =>
    [
      `FROM: ${name.trim()} <${email.trim()}>`,
      `TO: ${recipientName} <${recipientEmail}>`,
      `SUBJECT: ${subject.trim() || 'Contact Message'}`,
      '---',
      message.trim(),
    ].join('\n')

  const handleCopyPayload = async () => {
    try {
      await navigator.clipboard.writeText(buildFormattedPayload())
      setCopiedPayload(true)
      window.setTimeout(() => setCopiedPayload(false), 1800)
    } catch {
      // Ignore clipboard denial
    }
  }

  const handleReset = () => {
    setName('')
    setEmail('')
    setSubject('')
    setMessage('')
    setCopiedPayload(false)
    setStatus({ state: 'idle', log: 'Form cleared' })
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const trimmedName = name.trim()
    const trimmedEmail = email.trim()
    const trimmedSubject = subject.trim() || `Message from ${trimmedName}`
    const trimmedMessage = message.trim()

    if (!trimmedName) {
      setStatus({ state: 'error', log: 'Please enter your name.' })
      return
    }
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setStatus({ state: 'error', log: 'Please enter a valid email address.' })
      return
    }
    if (!trimmedMessage) {
      setStatus({ state: 'error', log: 'Please enter a message.' })
      return
    }

    if (formEndpoint) {
      setStatus({ state: 'sending', log: 'Sending message...' })
      try {
        const res = await fetch(formEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            subject: trimmedSubject,
            message: trimmedMessage,
          }),
        })
        if (!res.ok) throw new Error('HTTP error')
        setStatus({
          state: 'sent',
          log: `Message sent to ${recipientName}!`,
        })
        setName('')
        setEmail('')
        setSubject('')
        setMessage('')
      } catch {
        setStatus({
          state: 'error',
          log: 'Could not send message. Please copy your message or email me directly.',
        })
      }
      return
    }

    const body = `${trimmedMessage}\n\n--\nFrom: ${trimmedName} (${trimmedEmail})`
    const mailtoUrl = `mailto:${encodeURIComponent(recipientEmail)}?subject=${encodeURIComponent(trimmedSubject)}&body=${encodeURIComponent(body)}`
    window.location.href = mailtoUrl
    setStatus({
      state: 'sent',
      log: `Opened your email app for ${recipientEmail}.`,
    })
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="panel-title-bar">
        <span>SEND A MESSAGE</span>
      </div>
      <div className="form-row-2">
        <label className="form-field">
          <span className="form-label">NAME</span>
          <input type="text" className="terminal-input" value={name} onChange={(e) => setName(e.target.value)} placeholder="What should I call you?" autoComplete="name" required />
        </label>
        <label className="form-field">
          <span className="form-label">EMAIL</span>
          <input type="email" className="terminal-input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Where can I write you back?" autoComplete="email" required />
        </label>
      </div>
      <label className="form-field">
        <span className="form-label">SUBJECT</span>
        <input type="text" className="terminal-input" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="What's the topic today?" />
      </label>
      <label className="form-field">
        <span className="form-label">MESSAGE</span>
        <textarea className="terminal-input terminal-textarea" rows={3} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Grab a coffee and tell me what's on your mind..." required />
      </label>
      <div className="form-actions">
        <div className="form-btn-group">
          <button type="submit" className="terminal-btn terminal-btn-sm" disabled={status.state === 'sending'}>
            <span>{status.state === 'sending' ? 'SENDING...' : 'SEND'}</span>
            <span aria-hidden="true">&gt;</span>
          </button>
          <button type="button" className="copy-btn" onClick={handleReset}>
            CLEAR
          </button>
          {status.state === 'sent' && (
            <button type="button" className="copy-btn" onClick={handleCopyPayload}>
              {copiedPayload ? 'COPIED' : 'COPY MESSAGE'}
            </button>
          )}
        </div>
        <div className={`form-status is-${status.state}`} role="status" aria-live="polite">
          {status.log}
        </div>
      </div>
    </form>
  )
}
