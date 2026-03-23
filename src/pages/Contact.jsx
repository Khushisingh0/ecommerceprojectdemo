import { useState } from 'react'

import { submitContact } from '../api/ecommerce'

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    setSuccess('')

    if (name.trim().length < 2) return setError('Please enter your name.')
    if (!email.includes('@')) return setError('Please enter a valid email.')
    if (message.trim().length < 10) return setError('Message should be at least 10 characters.')

    setSubmitting(true)
    try {
      const res = await submitContact({ name, email, message })
      setSuccess(res?.message || 'Thanks! We will get back to you.')
      setName('')
      setEmail('')
      setMessage('')
    } catch (e) {
      setError(e?.response?.data?.error || 'Could not submit. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="container page">
      <h1>Contact us</h1>
      <p className="muted">Send us a message and we will respond as soon as possible.</p>

      <div className="contact-layout">
        <form className="form-card" onSubmit={onSubmit}>
          <div className="field">
            <label htmlFor="name" className="label">
              Name
            </label>
            <input
              id="name"
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
            />
          </div>

          <div className="field">
            <label htmlFor="email" className="label">
              Email
            </label>
            <input
              id="email"
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>

          <div className="field">
            <label htmlFor="message" className="label">
              Message
            </label>
            <textarea
              id="message"
              className="textarea"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          {error ? <div className="alert alert-error">{error}</div> : null}
          {success ? <div className="alert alert-success">{success}</div> : null}

          <button className="btn" type="submit" disabled={submitting}>
            {submitting ? 'Sending...' : 'Send message'}
          </button>
        </form>

        <aside className="contact-info" aria-label="Contact info">
          <div className="info-card">
            <div className="info-title">Demo store</div>
            <div className="muted">
              This is a sample ecommerce site. Products load from a free public API through your own
              backend.
            </div>
          </div>

          <div className="info-card">
            <div className="info-title">Where messages go?</div>
            <div className="muted">
              Backend mein messages in-memory array mein save hote hain (demo purpose).
            </div>
          </div>
        </aside>
      </div>
    </main>
  )
}

