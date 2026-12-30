'use client'

import { useRef, useState } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/motion'

const SERVICES = [
  { name: 'Creative', note: 'Concepts and campaign ideas that start with a feeling, then find the form.', tags: ['Concept', 'Art direction', 'Storyboards'] },
  { name: 'Production', note: 'Shoots and sets run by people who care about the light as much as the schedule.', tags: ['Film', 'Photography', 'Post'] },
  { name: 'Motion 3D', note: 'Soft, tactile animation that makes objects, logos and ideas feel alive.', tags: ['Animation', 'Product 3D', 'Title design'] },
  { name: 'VFX', note: 'Invisible fixes and impossible shots, composited until nobody asks how.', tags: ['Compositing', 'Cleanup', 'Simulation'] },
  { name: 'CGI Ads', note: 'Hero product films built entirely in 3D, from first render to final grade.', tags: ['Product films', 'Look-dev', 'Lighting'] },
  { name: 'Strategy', note: 'Positioning and content plans that connect what you make to who it is for.', tags: ['Positioning', 'Content plans', 'Audits'] },
  { name: 'Growth', note: 'Paid and organic work that turns attention into customers you can count.', tags: ['Paid social', 'Funnels', 'Reporting'] },
  { name: 'Social', note: 'Native, scroll-stopping formats made for the feed they live in.', tags: ['Reels', 'Shorts', 'Community'] },
  { name: 'Branding', note: 'Identity systems with a clear voice, built to look good for a long time.', tags: ['Identity', 'Voice', 'Guidelines'] },
]

export function Services() {
  const root = useRef<HTMLElement>(null)
  const wheel = useRef<HTMLUListElement>(null)
  const [active, setActive] = useState(0)
  const activeRef = useRef(0)

  useGSAP(
    () => {
      const section = root.current
      const ring = wheel.current
      if (!section || !ring) return

      const items = gsap.utils.toArray<HTMLElement>('[data-service]', ring)
      const count = items.length
      const state = { p: 0 }
      let step = 8
      let radius = 1000

      const layout = () => {
        const vw = window.innerWidth
        const vh = window.innerHeight
        const font = Math.min(Math.max(vw * 0.085, 42), 120)
        radius = Math.max(vw * (vw < 768 ? 1.7 : 0.95), 620)
        step = (Math.asin((font * 1.5) / radius) * 180) / Math.PI
        const focusX = vw < 768 ? 64 : Math.max(vw * 0.075, 120)
        ring.style.setProperty('--font', `${font}px`)
        ring.style.setProperty('--radius', `${radius}px`)
        ring.style.left = `${focusX - radius}px`
        ring.style.top = `${vh * (vw < 768 ? 0.4 : 0.44)}px`
        render()
      }

      const render = () => {
        const pos = state.p * (count - 1)
        items.forEach((item, i) => {
          const d = i - pos
          const angle = d * step
          const abs = Math.abs(d)
          const opacity = abs < 0.5 ? 1 : Math.max(0, 1 - abs * 0.42)
          const blur = Math.min(abs, 4) * 2.4
          item.style.transform = `rotate(${angle}deg) translateX(${radius}px) translateY(-50%)`
          item.style.opacity = `${abs > 5.5 ? 0 : Math.max(opacity, 0.12 * (5.5 - abs))}`
          item.style.filter = blur > 0.3 ? `blur(${blur}px)` : 'none'
        })
        const next = Math.round(pos)
        if (next !== activeRef.current) {
          activeRef.current = next
          setActive(next)
        }
      }

      layout()
      window.addEventListener('resize', layout)

      ScrollTriggerFor(section, state, render)

      return () => window.removeEventListener('resize', layout)
    },
    { scope: root },
  )

  const current = SERVICES[active]

  return (
    <section
      ref={root}
      id="services"
      aria-label="Services"
      className="bg-dusk grain relative h-svh w-full overflow-hidden"
    >
      <div className="relative z-10 flex items-start justify-between px-5 pt-[14svh] md:px-10 md:pt-[16svh]">
        <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-peach uppercase">
          <span aria-hidden="true" className="mask-b block h-4 w-[13px] bg-peach" />
          What we do
        </p>
        <p className="font-mono text-xs tracking-widest text-peach/80 tabular-nums">
          {String(active + 1).padStart(2, '0')} / {String(SERVICES.length).padStart(2, '0')}
        </p>
      </div>

      <ul ref={wheel} className="absolute z-0 m-0 list-none p-0" aria-label="Services list">
        {SERVICES.map((s, i) => (
          <li
            key={s.name}
            data-service
            aria-current={i === active ? 'true' : undefined}
            className="absolute top-0 left-0 flex origin-left items-center whitespace-nowrap text-peach will-change-transform"
            style={{
              fontSize: 'var(--font)',
              lineHeight: 1,
              fontWeight: 600,
              letterSpacing: '-0.04em',
              transformOrigin: '0 50%',
            }}
          >
            <span aria-hidden="true" className="absolute -left-[0.95em] text-[0.55em] font-medium opacity-0 data-[on=true]:opacity-100" data-on={i === active}>
              &rarr;
            </span>
            {s.name}
          </li>
        ))}
      </ul>

      <div
        className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-4 bg-gradient-to-t from-maroon/70 to-transparent px-5 pt-16 pb-8 md:left-auto md:w-[28rem] md:bg-none md:px-10 md:pb-12"
        aria-live="polite"
      >
        <p key={current.name} className="text-base leading-snug font-medium text-pretty text-peach md:text-lg">
          {current.note}
        </p>
        <ul className="flex flex-wrap gap-2">
          {current.tags.map((t) => (
            <li key={t} className="rounded-full border border-peach/45 px-3 py-1 text-xs font-medium text-peach">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function ScrollTriggerFor(section: HTMLElement, state: { p: number }, render: () => void) {
  ScrollTrigger.create({
    id: 'services',
    trigger: section,
    start: 'top top',
    end: '+=340%',
    pin: true,
    onUpdate: (self) => {
      state.p = self.progress
      render()
    },
  })
}
