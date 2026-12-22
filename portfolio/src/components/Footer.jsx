import { Github, Linkedin, Code2, Mail } from 'lucide-react'
import { profile } from '../data/content'

const year = new Date().getFullYear()

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })

  return (
    <footer className="footer-shell relative">
      <div className="mx-auto max-w-6xl px-6 pb-24 pt-10 md:px-10 md:pb-8 md:pt-12">
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-[1.5fr_0.8fr_1fr] sm:gap-8">
          <div>
            <p className="font-display text-3xl font-bold tracking-tight text-[#F7F5EF]">{profile.name}</p>
            <p className="mt-2 max-w-sm text-[14.5px] leading-relaxed text-[#C4DAD4]">
              Full stack developer focused on intuitive, scalable applications.
            </p>
          </div>

          <div>
            <p className="footer-heading text-[13px] font-semibold uppercase tracking-wide">
              Quick Links
            </p>
            <ul className="mt-3 space-y-2">
              {['About', 'Skills', 'Projects', 'Contact'].map((label) => (
                <li key={label}>
                  <a
                    href={`#${label.toLowerCase()}`}
                    className="footer-link text-[14.5px]"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="footer-heading text-[13px] font-semibold uppercase tracking-wide">Connect</p>
            <ul className="mt-3 space-y-2">
              <FooterLink icon={Github} label="GitHub" href={profile.github} />
              <FooterLink icon={Linkedin} label="LinkedIn" href={profile.linkedin} />
              <FooterLink icon={Code2} label="LeetCode" href={profile.leetcode} />
              <FooterLink icon={Mail} label="Email" href={`mailto:${profile.email}`} />
            </ul>
          </div>
        </div>

        <div className="footer-divider mt-8 flex flex-col items-start justify-between gap-3 border-t pt-5 sm:flex-row sm:items-center">
          <p className="text-[13px] text-[#C4DAD4]">
            © {year} {profile.name}. Made with React.
          </p>
          <a
            href="#home"
            onClick={(event) => { event.preventDefault(); scrollTop() }}
            className="footer-top text-[14px] font-medium"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}

function FooterLink({ icon: Icon, label, href }) {
  return (
    <li>
      <a
        href={href}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel="noreferrer"
        className="footer-link flex items-center gap-2 text-[14.5px]"
      >
        <span className="footer-social-icon grid h-7 w-7 place-items-center rounded-lg" aria-hidden="true">
          <Icon size={15} strokeWidth={1.8} />
        </span>
        {label}
      </a>
    </li>
  )
}
