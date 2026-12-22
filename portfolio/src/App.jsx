import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Qualifications from './components/Qualifications'
import Projects from './components/Projects'
import Certificates from './components/Certificates'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const range = document.documentElement.scrollHeight - window.innerHeight
        setProgress(range > 0 ? window.scrollY / range : 0)
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div className="relative overflow-clip">
      <div className="scroll-progress" aria-hidden="true" style={{ transform: `scaleX(${progress})` }} />
      <Nav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Qualifications />
        <Projects />
        <Certificates />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      {progress > 0.12 && <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}
        className="fixed bottom-24 right-5 z-40 grid h-11 w-11 place-items-center rounded-full border border-white/80 bg-accent text-white shadow-lg shadow-accent/20 transition hover:-translate-y-1 hover:bg-accent-secondary hover:text-ink md:bottom-7 md:right-7"
      ><ArrowUp size={17} /></button>}
    </div>
  )
}
