'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/motion'

const PROJECTS = [
  { title: 'Solstice', kind: 'CGI Ad', year: '2025', src: '/work/solstice.jpg', alt: 'Amber glass perfume bottle backlit by a huge setting sun' },
  { title: 'Marigold', kind: 'Branding', year: '2025', src: '/work/marigold.jpg', alt: 'Peach and orange coffee packaging on a warm cream surface' },
  { title: 'Tide', kind: 'Motion 3D', year: '2024', src: '/work/tide.jpg', alt: 'Glossy rounded 3D shapes floating over golden water' },
  { title: 'Kiln', kind: 'Social campaign', year: '2024', src: '/work/kiln.jpg', alt: 'Hands holding a terracotta bowl in warm studio light' },
]

export function Work() {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const cursor = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(min-width: 768px)', () => {
        const el = track.current
        if (!el) return
        const distance = () => Math.max(0, el.scrollWidth - window.innerWidth)

        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            id: 'work',
            trigger: root.current,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        })

        gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -9 },
            {
              xPercent: 9,
              ease: 'none',
              scrollTrigger: {
                trigger: img.closest('[data-panel]'),
                containerAnimation: tween,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            },
          )
        })

        const c = cursor.current
        if (c && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
          const qx = gsap.quickTo(c, 'x', { duration: 0.5, ease: 'power3.out' })
          const qy = gsap.quickTo(c, 'y', { duration: 0.5, ease: 'power3.out' })
          const move = (e: PointerEvent) => {
            qx(e.clientX)
            qy(e.clientY)
          }
          const frames = gsap.utils.toArray<HTMLElement>('[data-frame]')
          const enter = () => gsap.to(c, { scale: 1, duration: 0.45, ease: 'back.out(2)' })
          const leave = () => gsap.to(c, { scale: 0, duration: 0.3, ease: 'power2.in' })
          window.addEventListener('pointermove', move)
          frames.forEach((f) => {
            f.addEventListener('pointerenter', enter)
            f.addEventListener('pointerleave', leave)
          })
          return () => {
            window.removeEventListener('pointermove', move)
            frames.forEach((f) => {
              f.removeEventListener('pointerenter', enter)
              f.removeEventListener('pointerleave', leave)
            })
          }
        }
      })

      mm.add('(max-width: 767px)', () => {
        gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -8 },
            {
              yPercent: 8,
              ease: 'none',
              scrollTrigger: {
                trigger: img.closest('[data-panel]'),
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          )
        })
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section
      ref={root}
      id="work-section"
      aria-label="Selected work"
      className="relative overflow-hidden bg-peach text-ink md:h-svh"
    >
      <div
        ref={track}
        className="flex flex-col gap-24 px-5 py-24 md:h-full md:w-max md:flex-row md:items-center md:gap-[6vw] md:px-[8vw] md:py-0"
      >
        <header className="flex shrink-0 flex-col justify-center md:w-[44vw]">
          <p className="mb-6 flex items-center gap-3 text-xs font-semibold tracking-[0.22em] uppercase">
            <span aria-hidden="true" className="mask-b block h-4 w-[13px] bg-ink" />
            Selected work
          </p>
          <h2 className="text-[clamp(3.4rem,10.5vw,10.5rem)] leading-[0.86] font-semibold tracking-[-0.05em] text-balance">
            Warm,
            <br />
            bold &amp;
            <br />
            a little glossy.
          </h2>
          <p className="mt-8 hidden items-center gap-3 text-xs font-semibold tracking-[0.18em] uppercase md:flex">
            Keep scrolling <span aria-hidden="true">&rarr;</span>
          </p>
        </header>

        {PROJECTS.map((p, i) => (
          <article
            key={p.title}
            data-panel
            className={`flex shrink-0 flex-col gap-5 md:h-[74svh] md:flex-row md:items-end md:gap-8 ${i % 2 ? 'md:pt-[8svh]' : 'md:pb-[4svh]'}`}
          >
            <div
              data-frame
              className="b-corners relative aspect-[3/4] w-full overflow-hidden bg-ink [--b-radius:5rem] md:h-full md:w-auto md:[--b-radius:9rem]"
            >
              <div data-parallax className="absolute inset-y-0 -inset-x-[12%] will-change-transform md:-inset-x-[16%]">
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 45vh, 100vw" className="object-cover" />
              </div>
            </div>
            <div className="flex items-baseline justify-between gap-6 md:w-52 md:flex-col md:items-start md:justify-end md:gap-4">
              <p className="font-mono text-xs tracking-widest tabular-nums">
                ({String(i + 1).padStart(2, '0')})
              </p>
              <h3 className="text-4xl leading-none font-semibold tracking-[-0.04em] md:text-5xl">{p.title}</h3>
              <p className="text-sm font-medium">
                {p.kind}
                <span className="opacity-60"> / {p.year}</span>
              </p>
            </div>
          </article>
        ))}

        <div className="flex shrink-0 flex-col justify-center gap-6 md:w-[30vw]">
          <p className="max-w-[16ch] text-3xl leading-[1.05] font-semibold tracking-[-0.03em] text-balance md:text-5xl">
            More in the vault, shared on a call.
          </p>
        </div>
      </div>

      <div
        ref={cursor}
        aria-hidden="true"
        className="b-corners pointer-events-none fixed top-0 left-0 z-50 hidden size-24 -translate-x-1/2 -translate-y-1/2 scale-0 items-center justify-center bg-ink text-sm font-semibold text-peach [--b-radius:3rem] md:flex"
        style={{ marginLeft: 0 }}
      >
        View
      </div>
    </section>
  )
}
