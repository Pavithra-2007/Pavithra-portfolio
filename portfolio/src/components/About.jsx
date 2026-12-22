import { MapPin, Languages } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { profile } from '../data/content'

export default function About() {
  return (
    <section id="about" className="section-wash py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <SectionHeading eyebrow="About" title="A little about my journey." />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-start gap-8 md:grid-cols-[1.25fr_1fr] md:gap-12">
          <Reveal delay={100}>
            <div className="surface-card p-7 text-[16px] leading-[1.85] text-ink/80 md:p-9">
              <p className="mb-5 font-display text-2xl font-semibold leading-snug tracking-tight text-ink md:text-3xl">
                A thoughtful builder, always learning.
              </p>
              <div className="space-y-4">
              <p>
                I enjoy building software that is clean, scalable, and solves real-world problems.
                My focus is on creating reliable applications with intuitive user experiences 
                while continuously improving my skills through learning and hands-on development.

              </p>
              <p>{profile.bio[0]}</p>
              <p>{profile.bio[1]}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-1">
              <div className="surface-card interactive-card p-5">
                <div className="flex items-center gap-2 text-slate text-[12px] font-semibold uppercase tracking-[0.14em]">
                  <MapPin size={15} strokeWidth={1.8} className="text-accent" />
                  Based in
                </div>
                <p className="mt-2 text-[16px] font-semibold text-ink">{profile.location}</p>
              </div>

              <div className="surface-card interactive-card p-5">
                <div className="flex items-center gap-2 text-slate text-[12px] font-semibold uppercase tracking-[0.14em]">
                  <Languages size={15} strokeWidth={1.8} className="text-accent" />
                  Currently learning
                </div>
                <p className="mt-2 text-[16px] font-semibold text-ink">Japanese, Hindi</p>
              </div>

              <div className="surface-card interactive-card p-5 sm:col-span-2 md:col-span-1">
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-slate">
                  Open to
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {profile.lookingFor.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-accent-tint px-3.5 py-1.5 text-[13px] font-medium text-accent"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
