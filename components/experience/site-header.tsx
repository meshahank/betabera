'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap, scrollToSection, useGSAP } from '@/lib/motion'
import { useExperience } from './experience-provider'
import { Magnetic } from './magnetic'

const LINKS = [
  { id: 'studio', label: 'Studio' },
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Work' },
  { id: 'approach', label: 'Approach' },
]

export function SiteHeader() {
  const { lenis, siteRevealed, reducedMotion } = useExperience()
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (!siteRevealed || reducedMotion) return
      gsap.fromTo(
        root.current,
        { yPercent: -120, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1.2, ease: 'expo.out', delay: 0.3 },
      )
    },
    { scope: root, dependencies: [siteRevealed, reducedMotion] },
  )

  useEffect(() => {
    let last = 0
    const onScroll = () => {
      const y = window.scrollY
      setHidden(y > last && y > 240)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (open) lenis?.stop()
    else lenis?.start()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, lenis])

  const go = (id: string) => {
    setOpen(false)
    requestAnimationFrame(() => scrollToSection(id, lenis))
  }

  return (
    <>
      <header
        ref={root}
        className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-4 transition-transform duration-500 ease-out md:px-10 md:py-6 ${
          hidden && !open ? '-translate-y-full' : 'translate-y-0'
        } ${reducedMotion ? '' : 'opacity-0'}`}
        style={siteRevealed ? undefined : { visibility: 'hidden' }}
      >
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            setOpen(false)
            lenis ? lenis.scrollTo(0, { duration: 2 }) : window.scrollTo({ top: 0 })
          }}
          className="relative z-[60] flex items-center gap-2.5 text-ink mix-blend-normal focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
          aria-label="Beta Bera, back to top"
        >
          <span
            aria-hidden="true"
            className={`mask-b block h-8 w-[26px] transition-colors duration-500 ${open ? 'bg-peach' : 'bg-ink'}`}
          />
          <span className={`text-lg font-semibold tracking-tight transition-colors duration-500 ${open ? 'text-peach' : 'text-ink'}`}>
            Beta Bera
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          <ul className="flex items-center gap-1 rounded-full bg-ink/70 p-1.5 backdrop-blur-md">
            {LINKS.map((l) => (
              <li key={l.id}>
                <button
                  type="button"
                  onClick={() => go(l.id)}
                  className="rounded-full px-4 py-2 text-sm font-medium text-peach/80 transition-colors hover:bg-peach/15 hover:text-peach focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
          <Magnetic strength={0.25}>
            <button
              type="button"
              onClick={() => go('contact')}
              className="ml-2 rounded-full bg-peach px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-gold focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none"
            >
              Say hello
            </button>
          </Magnetic>
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="relative z-[60] flex h-11 items-center gap-2 rounded-full bg-ink/80 px-4 text-sm font-medium text-peach backdrop-blur-md focus-visible:ring-2 focus-visible:ring-gold focus-visible:outline-none md:hidden"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </header>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-[55] flex flex-col justify-end gap-2 bg-ink px-6 pb-10 transition-[clip-path] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] md:hidden ${
          open ? '[clip-path:circle(150%_at_90%_5%)]' : '[clip-path:circle(0%_at_90%_5%)]'
        }`}
        aria-hidden={!open}
        inert={!open}
      >
        <ul className="flex flex-col">
          {[...LINKS, { id: 'contact', label: 'Say hello' }].map((l) => (
            <li key={l.id}>
              <button
                type="button"
                onClick={() => go(l.id)}
                className="w-full py-2 text-left text-[clamp(2.75rem,14vw,4.5rem)] leading-none font-semibold tracking-tight text-peach"
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
