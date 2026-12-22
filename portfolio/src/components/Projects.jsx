import { Github, ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { projects } from '../data/content'

export default function Projects() {
  return (
    <section id="projects" className="py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <SectionHeading eyebrow="Selected Work" title="Featured projects." />
        </Reveal>

        <div className="mt-8 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 xl:grid-cols-6">
          {projects.map((project, i) => {
            const featured = i === 0

            return (
              <Reveal key={project.title} delay={80} className={`h-full xl:col-span-2 ${i === projects.length - 1 && projects.length % 3 === 1 ? 'xl:col-start-3' : ''}`}>
                <div
                  className={`project-card surface-card group flex h-full flex-col overflow-hidden ${featured ? 'project-featured' : ''}`}
                >
                  <div className="relative aspect-[16/9] shrink-0 overflow-hidden bg-mist">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                      />
                    ) : (
                      <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_70%_30%,rgba(20,184,166,.22),transparent_30%),linear-gradient(145deg,#e8f3ee,#f8faf7)]">
                        <div className="rounded-3xl border border-white/80 bg-white/55 px-8 py-6 text-center shadow-xl backdrop-blur-sm">
                          <span className="font-mono text-xs font-semibold tracking-widest text-accent">PROJECT {String(i + 1).padStart(2, '0')}</span>
                          <p className="mt-2 font-display text-2xl font-semibold text-ink">{project.title}</p>
                        </div>
                      </div>
                    )}
                    <span className="absolute left-3 top-3 rounded-full border border-white/70 bg-white/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-accent shadow-sm">{String(i + 1).padStart(2, '0')} / 0{projects.length}</span>
                  </div>

                  <div className="flex flex-1 flex-col p-5 md:p-6">
                    <p className="mb-2 text-[12px] font-semibold tracking-[0.06em] text-accent">Selected project</p>
                    <h3 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-[14.5px] leading-relaxed text-slate">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-accent/10 bg-accent-tint/55 px-2.5 py-1 text-[12px] font-semibold text-accent"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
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
