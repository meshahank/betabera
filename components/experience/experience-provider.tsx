'use client'

import Lenis from 'lenis'
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { gsap, prefersReducedMotion, ScrollTrigger } from '@/lib/motion'

const INTRO_KEY = 'betabera:intro-seen'

type ExperienceState = {
  lenis: Lenis | null
  /** True while the opening overlay is on screen. */
  introActive: boolean
  /** True once the site underneath may begin its entrance choreography. */
  siteRevealed: boolean
  reducedMotion: boolean
  revealSite: () => void
  finishIntro: () => void
}

const ExperienceContext = createContext<ExperienceState | null>(null)

export function useExperience() {
  const ctx = useContext(ExperienceContext)
  if (!ctx) throw new Error('useExperience must be used within ExperienceProvider')
  return ctx
}

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null)
  const [introActive, setIntroActive] = useState(true)
  const [siteRevealed, setSiteRevealed] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const reduced = prefersReducedMotion()
    setReducedMotion(reduced)

    let seen = false
    try {
      seen = sessionStorage.getItem(INTRO_KEY) === '1'
    } catch {
      seen = false
    }

    let instance: Lenis | null = null
    let tick: ((time: number) => void) | null = null

    if (!reduced) {
      instance = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      })
      instance.on('scroll', ScrollTrigger.update)
      tick = (time: number) => instance?.raf(time * 1000)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)
      setLenis(instance)
    }

    if (reduced || seen) {
      setIntroActive(false)
      setSiteRevealed(true)
    } else {
      window.history.scrollRestoration = 'manual'
      window.scrollTo(0, 0)
      instance?.stop()
    }

    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh)

    return () => {
      window.removeEventListener('load', refresh)
      if (tick) gsap.ticker.remove(tick)
      instance?.destroy()
    }
  }, [])

  const revealSite = useCallback(() => setSiteRevealed(true), [])

  const finishIntro = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_KEY, '1')
    } catch {
      /* storage can be unavailable in private modes */
    }
    setIntroActive(false)
    setSiteRevealed(true)
    lenis?.start()
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [lenis])

  const value = useMemo(
    () => ({
      lenis,
      introActive,
      siteRevealed,
      reducedMotion,
      revealSite,
      finishIntro,
    }),
    [lenis, introActive, siteRevealed, reducedMotion, revealSite, finishIntro],
  )

  return (
    <ExperienceContext.Provider value={value}>
      {children}
    </ExperienceContext.Provider>
  )
}
