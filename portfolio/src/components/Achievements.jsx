import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { achievements } from '../data/content'

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <Reveal>
          <SectionHeading eyebrow="Milestones" title="Achievements & timeline." />
        </Reveal>

        <Reveal delay={70}>
          <div className="achievement-timeline mt-10">
            {achievements.map((item, i) => (
              <div key={item.title} className={`achievement-step ${i % 2 ? 'achievement-right' : 'achievement-left'}`}>
                <div className="achievement-track" aria-hidden="true">
                  <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path d={i % 2 ? 'M50 0 C50 22 80 22 80 50 S50 78 50 100' : 'M50 0 C50 22 20 22 20 50 S50 78 50 100'} />
                  </svg>
                  <span className="achievement-node" />
                </div>
                <div className="achievement-card surface-card">
                  <p className="text-[12px] font-semibold tracking-[0.04em] text-accent">
                    {item.year}
                  </p>
                  <p className="mt-1.5 text-[17px] font-semibold text-ink">{item.title}</p>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-slate max-w-lg">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
