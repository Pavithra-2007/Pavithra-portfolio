import { useRef, useState } from 'react'
import { MapPin, Mail, Github, Linkedin, Code2, Send } from 'lucide-react'
import Reveal from './Reveal'
import { profile } from '../data/content'
import SectionHeading from './SectionHeading'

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
    <section id="contact" className="contact-section py-12 md:py-16">
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <div className="contact-container">
        <Reveal>
          <div className="contact-heading max-w-xl">
            <SectionHeading eyebrow="Get in touch" title="Have an idea? Let's make it happen." />
            <p className="mt-2 text-[15px] leading-relaxed text-slate">Reach out by email or send a message using the form.</p>
          </div>
        </Reveal>

        <div className="mt-6 grid grid-cols-1 items-start gap-5 md:grid-cols-[0.9fr_1.1fr] md:gap-7">
          <Reveal delay={100}>
            <div className="space-y-2.5">
              <ContactRow icon={MapPin} label="Location" value={profile.location} />
              <ContactRow icon={Mail} label="Email" value={profile.email} href={`mailto:${profile.email}`} />
              <ContactRow icon={Github} label="GitHub" value="Pavithra-2007" href={profile.github} />
              <ContactRow icon={Linkedin} label="LinkedIn" value="View profile" href={profile.linkedin} />
              <ContactRow icon={Code2} label="LeetCode" value="View profile" href={profile.leetcode} />
            </div>
          </Reveal>

          <Reveal delay={180}>
            <form onSubmit={handleSubmit} className="surface-card contact-panel relative grid gap-3.5 p-5 md:p-6">
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <Field label="Name" id="name" placeholder="Your name" />
                <Field label="Email" id="email" type="email" placeholder="you@example.com" />
              </div>
              <Field label="Subject" id="subject" placeholder="What's this about?" />
              <div>
                <label htmlFor="message" className="mb-1.5 block text-[13px] font-medium text-ink/70">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  placeholder="Tell me a little about your project or idea…"
                  className="contact-input block w-full resize-y rounded-xl border border-line bg-mist/40 px-3.5 py-2.5 text-[15px] text-ink
                             placeholder:text-slate/70 transition-colors focus:border-accent focus:bg-white"
                />
              </div>
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" />
              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex w-full justify-center gap-2 rounded-full bg-accent px-6 py-2.5 sm:w-auto sm:justify-self-start
                           items-center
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
              <p role="status" aria-live="polite" className={`${status === 'idle' ? 'sr-only' : 'text-sm font-medium'} ${status === 'error' ? 'text-red-700' : status === 'sent' ? 'text-accent' : 'text-slate'}`}>
                {status === 'sent' ? 'Thanks for reaching out. Your message was sent.' : status === 'error' ? 'Your message could not be sent. Please try again.' : status === 'sending' ? 'Sending your message…' : ''}
              </p>
            </form>
          </Reveal>
        </div>
        </div>
      </div>
    </section>
  )
}

function ContactRow({ icon: Icon, label, value, href }) {
  const content = (
    <div className="contact-info-card flex items-center gap-3 rounded-2xl border px-3.5 py-2.5">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-tint text-accent">
        <Icon size={17} strokeWidth={1.8} />
      </span>
      <div className="min-w-0">
        <p className="text-[12.5px] font-medium uppercase tracking-wide text-accent-dark">{label}</p>
        <p className="break-words text-[15px] font-semibold text-ink">{value}</p>
      </div>
    </div>
  )
  return href ? (
    <a className="block rounded-2xl" href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
      {content}
    </a>
  ) : (
    content
  )
}

function Field({ label, id, type = 'text', placeholder }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[13px] font-medium text-ink/70">
        {label}
      </label>
      <input
        id={id}
        type={type}
        required
        placeholder={placeholder}
        className="contact-input block w-full rounded-xl border border-line bg-mist/55 px-3.5 py-2.5 text-[15px] text-ink
                   placeholder:text-slate/70 transition-colors focus:border-accent focus:bg-white"
      />
    </div>
  )
}
