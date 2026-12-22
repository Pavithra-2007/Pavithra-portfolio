import { useEffect, useState } from 'react'
import {
  Home,
  User,
  Layers,
  GraduationCap,
  FolderGit2,
  Award,
  Trophy,
  Mail,
} from 'lucide-react'
import { navItems } from '../data/content'

const ICONS = { Home, User, Layers, GraduationCap, FolderGit2, Award, Trophy, Mail }

export default function Nav() {
  const [active, setActive] = useState('home')

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        })
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    )

    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const handleClick = (id) => (e) => {
    e.preventDefault()
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    document.getElementById(id)?.scrollIntoView({ behavior })
  }

  return (
    <>
      {/* Desktop: floating vertical nav, right edge */}
      <nav
        aria-label="Section navigation"
        className="desktop-nav hidden md:flex fixed right-3 top-1/2 -translate-y-1/2 z-50 w-11 flex-col items-center gap-1
                   glass-nav rounded-full
                   py-1.5 px-1"
      >
        {navItems.map((item) => {
          const Icon = ICONS[item.icon]
          const isActive = active === item.id
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={handleClick(item.id)}
              aria-label={item.label}
              aria-current={isActive ? 'location' : undefined}
              className={`group relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-200
                ${isActive ? 'bg-accent text-white' : 'text-slate hover:bg-accent hover:text-white focus-visible:bg-accent focus-visible:text-white'}`}
            >
              <span
                aria-hidden="true"
                className="nav-tooltip pointer-events-none absolute translate-x-1 whitespace-nowrap rounded-lg bg-accent px-3 py-1.5 text-[13px] font-medium text-white opacity-0 shadow-md transition-[opacity,transform] duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
              >
                {item.label}
              </span>
              <Icon size={15} strokeWidth={1.8} aria-hidden="true" />
            </a>
          )
        })}
      </nav>

      {/* Mobile: floating bottom icon bar */}
      <nav
        aria-label="Section navigation"
        className="mobile-nav md:hidden fixed left-1/2 -translate-x-1/2 z-50 flex items-center gap-0.5
                   glass-nav rounded-full
                   px-1 py-1 max-w-[96vw]"
      >
        {navItems.map((item) => {
          const Icon = ICONS[item.icon]
          const isActive = active === item.id
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={handleClick(item.id)}
              aria-label={item.label}
              aria-current={isActive ? 'location' : undefined}
              className={`mobile-nav-link flex h-11 shrink-0 items-center justify-center rounded-full transition-colors duration-200
                ${isActive ? 'bg-accent text-white' : 'text-slate'}`}
            >
              <Icon size={16} strokeWidth={1.8} />
            </a>
          )
        })}
      </nav>
    </>
  )
}
