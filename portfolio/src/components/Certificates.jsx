import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { certificates } from '../data/content'

export default function Certificates() {
  const [expanded, setExpanded] = useState(false)
  const [closing, setClosing] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const toggle = () => {
    if (closing) return
    if (!expanded) {
      setExpanded(true)
      return
    }
    setClosing(true)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    timer.current = window.setTimeout(() => {
      setExpanded(false)
      setClosing(false)
    }, reduced ? 0 : 220)
  }

  return (
    <section id="certificates" className="section-wash py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <SectionHeading eyebrow="Recognition" title="Certificates." />
        </Reveal>
        <Reveal delay={100}>
          <div id="certificate-grid" className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {certificates.slice(0, expanded ? undefined : 3).map((cert, i) => (
              <article
                key={cert.url || cert.title}
                className={`surface-card overflow-hidden transition-[opacity,transform,box-shadow] duration-200 hover:shadow-lg ${
                  i >= 3 ? closing ? 'translate-y-2 opacity-0' : 'animate-fadeUp' : ''
                }`}
              >
                <div className="flex aspect-[16/9] items-center justify-center bg-mist">
                  {cert.image ? (
                    <img src={cert.image} alt={cert.title} loading="lazy" className="h-full w-full object-contain" />
                  ) : (
                    <span className="rounded-xl border border-accent/15 bg-white/75 px-4 py-2 text-sm font-medium text-accent">
                      Certificate
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-display text-lg font-semibold leading-snug text-ink">{cert.title}</h3>
                  <p className="mt-1 text-sm text-slate">{[cert.issuer, cert.year].filter(Boolean).join(' · ')}</p>
                  {cert.url && (
                    <a href={cert.url} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm font-semibold text-accent underline">
                      View Certificate
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
          {certificates.length > 3 && (
            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={toggle}
                aria-expanded={expanded && !closing}
                aria-controls="certificate-grid"
                className="rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
              >
                {expanded && !closing ? 'See Less' : 'See More'}
              </button>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  )
}
