import { Github, ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { projects } from '../data/content'

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <SectionHeading eyebrow="Selected Work" title="Featured projects." />
        </Reveal>

        <div className="mt-12 grid gap-7 lg:grid-cols-2">
          {projects.map((project, i) => {
            const featured = i === 0

            return (
              <Reveal key={project.title} delay={80} className={featured ? 'lg:col-span-2' : ''}>
                <div
                  className={`project-card surface-card interactive-card group h-full overflow-hidden ${featured ? 'lg:col-span-2 lg:grid lg:grid-cols-[1.08fr_.92fr]' : ''}`}
                >
                  <div className={`relative overflow-hidden bg-mist ${featured ? 'aspect-[16/9] lg:aspect-auto lg:min-h-[360px]' : 'aspect-[4/3]'}`}>
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                      />
                    ) : (
                      <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_70%_30%,rgba(20,184,166,.22),transparent_30%),linear-gradient(145deg,#e8f3ee,#f8faf7)]">
                        <div className="rounded-3xl border border-white/80 bg-white/55 px-8 py-6 text-center shadow-xl backdrop-blur-sm">
                          <span className="font-mono text-xs font-semibold tracking-widest text-accent">PROJECT {String(i + 1).padStart(2, '0')}</span>
                          <p className="mt-2 font-display text-2xl font-semibold text-ink">{project.title}</p>
                        </div>
                      </div>
                    )}
                    <span className="absolute left-4 top-4 rounded-full border border-white/70 bg-white/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent shadow-sm backdrop-blur">{String(i + 1).padStart(2, '0')} / 0{projects.length}</span>
                  </div>

                  <div className={`flex flex-col p-6 sm:p-8 ${featured ? 'justify-center lg:p-10' : ''}`}>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent mb-3">Selected project</p>
                    <h3 className="font-display text-2xl font-bold text-ink tracking-tight sm:text-[28px]">
                      {project.title}
                    </h3>

                    <p className="mt-3 max-w-lg text-[14.5px] leading-relaxed text-slate sm:text-[15px]">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-accent/10 bg-accent-tint/55 px-3 py-1 text-[12px] font-semibold text-accent"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-7 flex items-center gap-3">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2.5 text-[13px] font-semibold text-ink transition-all hover:-translate-y-0.5 hover:border-accent-secondary hover:bg-accent-tint hover:text-accent"
                      >
                        <Github size={15} strokeWidth={1.8} />
                        GitHub
                      </a>

                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-[13px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-accent-secondary hover:text-ink"
                        >
                          Live Demo
                          <ArrowUpRight size={15} strokeWidth={2} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
