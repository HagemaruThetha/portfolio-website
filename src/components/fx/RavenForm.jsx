import { useState } from 'react'
import { Bird, CheckCircle2 } from 'lucide-react'

const encode = (data) =>
  Object.entries(data)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&')

// Send a Raven: a real form handled by Netlify Forms (the hidden twin lives in index.html)
export default function RavenForm() {
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    setStatus('sending')
    setError('')
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': 'raven', ...data }),
      })
      if (!res.ok) throw new Error(`The raven came back (${res.status})`)
      form.reset()
      setStatus('sent')
    } catch (err) {
      setStatus('idle')
      setError(`${err.message}. Please try again, or send an email instead.`)
    }
  }

  if (status === 'sent') {
    return (
      <div className="raven-form raven-form--sent" role="status">
        <CheckCircle2 size={28} strokeWidth={1.5} aria-hidden="true" />
        <h3>Your raven has flown</h3>
        <p>Thank you. I will read your message and reply by email.</p>
        <button type="button" className="btn btn--secondary" onClick={() => setStatus('idle')}>
          Send another
        </button>
      </div>
    )
  }

  return (
    <form
      className="raven-form"
      name="raven"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={submit}
    >
      <input type="hidden" name="form-name" value="raven" />
      <p className="raven-form__trap" aria-hidden="true">
        <label>
          Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <h3 className="raven-form__title">Write your letter</h3>
      <div className="raven-form__row">
        <label className="field">
          <span>Your name</span>
          <input name="name" required autoComplete="name" />
        </label>
        <label className="field">
          <span>Your email</span>
          <input name="email" type="email" required autoComplete="email" />
        </label>
      </div>
      <div className="raven-form__row">
        <label className="field">
          <span>Company</span>
          <input name="company" autoComplete="organization" />
        </label>
        <label className="field">
          <span>Reason for the raven</span>
          <select name="reason" defaultValue="Job opportunity">
            <option>Job opportunity</option>
            <option>Internship or project</option>
            <option>Question about my work</option>
            <option>Something else</option>
          </select>
        </label>
      </div>
      <label className="field">
        <span>Message</span>
        <textarea name="message" rows={5} required placeholder="The role, the team and how I can help" />
      </label>
      {error && (
        <p className="raven-form__error" role="alert">
          {error}
        </p>
      )}
      <button className="btn btn--primary" type="submit" disabled={status === 'sending'}>
        <Bird size={16} strokeWidth={1.5} aria-hidden="true" />
        {status === 'sending' ? 'The raven is flying...' : 'Send the raven'}
      </button>
    </form>
  )
}
