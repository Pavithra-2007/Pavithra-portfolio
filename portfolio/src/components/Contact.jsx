import { useRef, useState } from 'react'
import { MapPin, Mail, Github, Linkedin, Code2, Send } from 'lucide-react'
import Reveal from './Reveal'
import { profile } from '../data/content'

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const submissionInProgress = useRef(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (submissionInProgress.current) return

    const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim()
    let endpointUrl
    try {
      endpointUrl = endpoint ? new URL(endpoint) : null
    } catch {
      endpointUrl = null
    }

    if (
      !endpointUrl ||
      endpointUrl.origin !== 'https://formspree.io' ||
      !/^\/f\/[A-Za-z0-9]+$/.test(endpointUrl.pathname) ||
      endpointUrl.pathname.includes('YOUR_FORM_ID')
    ) {
      console.error('Contact form is not configured. Set VITE_FORMSPREE_ENDPOINT to your Formspree form endpoint.')
      setStatus('error')
      return
    }

    const form = e.currentTarget
    const value = (id) => form.querySelector(`#${id}`)?.value.trim() ?? ''
    const payload = {
      name: value('name'),
      email: value('email'),
      subject: value('subject'),
      message: value('message'),
      _gotcha: form.querySelector('[name="_gotcha"]')?.value ?? '',
    }
    const controller = new AbortController()
    const timeoutId = window.setTimeout(() => controller.abort(), 15000)

    submissionInProgress.current = true
    setStatus('sending')

    try {
      const response = await fetch(endpointUrl.toString(), {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      })

      let result = null
      try {
        result = await response.json()
      } catch {
        // The HTTP status remains authoritative when the provider omits a JSON body.
      }

      const providerErrors = Array.isArray(result?.errors) ? result.errors : []
      if (!response.ok || providerErrors.length > 0) {
        console.warn('Formspree rejected the contact submission.', {
          status: response.status,
          errorCount: providerErrors.length,
        })
        setStatus('error')
        return
      }

      setStatus('sent')
      form.reset()
    } catch (error) {
      console.error(
        error?.name === 'AbortError'
          ? 'Formspree contact submission timed out.'
          : 'Formspree contact submission failed due to a network error.',
        { errorName: error?.name ?? 'Error' }
      )
      setStatus('error')
    } finally {
      window.clearTimeout(timeoutId)
      submissionInProgress.current = false
    }
  }

  return (
    <section id="contact" className="section-wash py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <p className="text-[13px] font-medium uppercase tracking-[0.18em] text-accent mb-3">
            Get in touch
          </p>
          <h2 className="font-display text-[clamp(30px,5vw,52px)] font-semibold tracking-tight text-ink max-w-xl leading-[1.08]">
            Have an idea? Let's make it happen.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-start gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
          <Reveal delay={100}>
            <div className="space-y-5">
              <ContactRow icon={MapPin} label="Location" value={profile.location} />
              <ContactRow icon={Mail} label="Email" value={profile.email} href={`mailto:${profile.email}`} />
              <ContactRow icon={Github} label="GitHub" value="Pavithra-2007" href={profile.github} />
              <ContactRow icon={Linkedin} label="LinkedIn" value="View profile" href={profile.linkedin} />
              <ContactRow icon={Code2} label="LeetCode" value="View profile" href={profile.leetcode} />
            </div>
          </Reveal>

          <Reveal delay={180}>
            <form onSubmit={handleSubmit} className="surface-card space-y-5 p-6 md:p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label="Name" id="name" placeholder="Your name" />
                <Field label="Email" id="email" type="email" placeholder="you@example.com" />
              </div>
              <Field label="Subject" id="subject" placeholder="What's this about?" />
              <div>
                <label htmlFor="message" className="block text-[13px] font-medium text-ink/70 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  required
                  placeholder="Tell me a little about your project or idea…"
                  className="w-full rounded-xl border border-line bg-mist/40 px-4 py-3 text-[15px] text-ink
                             placeholder:text-slate/70 outline-none transition-colors focus:border-accent focus:bg-white"
                />
              </div>
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" />
              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5
                           text-[14.5px] font-semibold text-white transition-colors hover:bg-accent-secondary hover:text-ink"
              >
                {status === 'sending'
                  ? 'Sending...'
                  : status === 'sent'
                    ? 'Message sent ✓'
                    : status === 'error'
                      ? 'Send failed. Try again.'
                      : 'Send Message'}
                {status === 'idle' && <Send size={15} strokeWidth={2} />}
              </button>
              <p role="status" aria-live="polite" className={`min-h-5 text-sm font-medium ${status === 'error' ? 'text-red-700' : status === 'sent' ? 'text-accent' : 'text-slate'}`}>
                {status === 'sent' ? 'Thanks for reaching out. Your message was sent.' : status === 'error' ? 'Your message could not be sent. Please try again.' : status === 'sending' ? 'Sending your message…' : ''}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function ContactRow({ icon: Icon, label, value, href }) {
  const content = (
    <div className="interactive-card flex items-center gap-4 rounded-2xl border border-white bg-white/75 p-5 shadow-sm backdrop-blur">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent-tint text-accent">
        <Icon size={17} strokeWidth={1.8} />
      </span>
      <div>
        <p className="text-[12.5px] font-medium uppercase tracking-wide text-slate">{label}</p>
        <p className="text-[15px] font-semibold text-ink">{value}</p>
      </div>
    </div>
  )
  return href ? (
    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
      {content}
    </a>
  ) : (
    content
  )
}

function Field({ label, id, type = 'text', placeholder }) {
  return (
    <div>
      <label htmlFor={id} className="block text-[13px] font-medium text-ink/70 mb-2">
        {label}
      </label>
      <input
        id={id}
        type={type}
        required
        placeholder={placeholder}
        className="w-full rounded-xl border border-line bg-mist/55 px-4 py-3 text-[15px] text-ink transition-shadow focus:shadow-[0_0_0_4px_rgba(20,184,166,.10)]
                   placeholder:text-slate/70 outline-none transition-colors focus:border-accent focus:bg-white"
      />
    </div>
  )
}
