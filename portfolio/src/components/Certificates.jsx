import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { certificates } from '../data/content'

export default function Certificates() {
  return (
    <section id="certificates" className="section-wash py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Recognition" title="Certificates." />
            <p className="text-[13px] font-medium text-slate">Drag or scroll to browse <span className="text-accent">→</span></p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-12 flex gap-6 overflow-x-auto scroll-thin pb-4 -mx-6 px-6 md:-mx-10 md:px-10 snap-x snap-mandatory">
            {certificates.map((cert, i) => (
              <div
                key={i}
                className="group relative shrink-0 snap-start w-[280px] md:w-[340px] aspect-[4/3] rounded-3xl
                           overflow-hidden border border-white bg-white shadow-[0_18px_50px_-32px_rgba(15,52,48,.36)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* IMAGE */}
                <div className="absolute inset-0">
                  {cert.image ? <img
                    src={cert.image}
                    alt={cert.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  /> : <div className="grid h-full w-full place-items-center bg-[radial-gradient(circle_at_70%_25%,rgba(20,184,166,.18),transparent_30%),linear-gradient(145deg,#eff5ef,#fff)]"><div className="rounded-2xl border border-white/90 bg-white/65 px-6 py-5 text-center shadow-lg backdrop-blur"><p className="text-xs font-semibold uppercase tracking-[.18em] text-accent">Certificate</p><p className="mt-2 max-w-[220px] font-display text-lg font-semibold text-ink">{cert.title}</p></div></div>}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-ink/30" />
                </div>

                {/* HOVER OVERLAY */}
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center gap-3 
                             opacity-0 transition-all duration-300 group-hover:opacity-100
                             group-hover:bg-ink/55"
                >
                
                </div>

                {/* BOTTOM INFO */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
                    <p className="text-[14px] font-semibold text-white">
                    {cert.title} · {cert.issuer}
                  </p>
                  <p className="text-[12.5px] text-white/80">
                    {cert.year}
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
