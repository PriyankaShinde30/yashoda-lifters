import { useEffect, useMemo, useRef } from 'react'
import { animate, stagger } from 'animejs'
import CraneRig from './CraneRig'

const headline = ['WHATEVER', 'THE', 'LOAD.', 'WE', 'LIFT', 'IT.']

const PARTICLE_COUNT = 20

type Particle = {
  left: number
  size: number
  rise: number
  drift: number
  duration: number
  delay: number
  color: string
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const glowRef = useRef<HTMLDivElement | null>(null)
  const glowWhiteRef = useRef<HTMLDivElement | null>(null)
  const gridRef = useRef<HTMLDivElement | null>(null)
  const beaconRef = useRef<HTMLDivElement | null>(null)
  const particleRefs = useRef<(HTMLSpanElement | null)[]>([])
  const wordsRef = useRef<HTMLSpanElement[]>([])

  // randomized once per mount — rising dust/spark motes drifting up through the hero
  const particles = useMemo<Particle[]>(
    () =>
      Array.from({ length: PARTICLE_COUNT }, () => ({
        left: Math.random() * 100,
        size: 2 + Math.random() * 3,
        rise: 340 + Math.random() * 200,
        drift: (Math.random() - 0.5) * 80,
        duration: 7000 + Math.random() * 7000,
        delay: Math.random() * 8000,
        color: Math.random() > 0.55 ? '#F5C500' : '#ffffff',
      })),
    [],
  )

  useEffect(() => {
    // Every animate() call below is tracked and paused on cleanup. Without this,
    // React StrictMode's dev-only double-invoke of this effect (mount -> cleanup -> mount)
    // would leave the first mount's infinite loops (grid pan, particles...) running
    // forever alongside the second mount's.
    const liveAnimations: { pause?: () => void }[] = []
    const track = <T extends { pause?: () => void }>(anim: T) => {
      liveAnimations.push(anim)
      return anim
    }

    // engineering-grid backdrop, panned diagonally in a loop matched to its own tile size
    // so the reset at the end of each cycle is invisible (seamless drift)
    const gridPos = { x: 0, y: 0 }
    track(
      animate(gridPos, {
        x: 44,
        y: 44,
        duration: 20000,
        ease: 'linear',
        loop: true,
        onUpdate: () => {
          if (gridRef.current) gridRef.current.style.backgroundPosition = `${gridPos.x}px ${gridPos.y}px`
        },
      }),
    )

    // slow-rotating warning-beacon sweep, echoing the amber light atop a working crane
    if (beaconRef.current) {
      track(
        animate(beaconRef.current as any, {
          rotate: '+=360',
          duration: 18000,
          ease: 'linear',
          loop: true,
        }),
      )
    }

    // rising dust/spark particles — opacity is 0 at both ends of each cycle so the loop reset is invisible
    particles.forEach((p, i) => {
      const el = particleRefs.current[i]
      if (!el) return
      track(
        animate(el as any, {
          translateY: [0, -p.rise],
          translateX: [0, p.drift],
          opacity: [0, 0.85, 0],
          duration: p.duration,
          delay: p.delay,
          ease: 'linear',
          loop: true,
        }),
      )
    })

    // Word-by-word headline reveal
    track(
      animate(wordsRef.current as any, {
        color: ['rgba(255,255,255,0.22)', '#ffffff'],
        duration: 500,
        delay: stagger(130, { start: 250 }),
        ease: 'outQuad',
      }),
    )

    // Scroll-linked backdrop: shift hero gradient position as user scrolls through it
    const section = sectionRef.current
    const glow = glowRef.current
    const glowWhite = glowWhiteRef.current
    const onScroll = () => {
      if (!section || !glow) return
      const rect = section.getBoundingClientRect()
      const progress = Math.min(Math.max(1 - rect.bottom / (rect.height + window.innerHeight), 0), 1)
      glow.style.opacity = String(progress)
      // a soft white wash fades in first, lightening the black backdrop before the amber glow takes over
      if (glowWhite) glowWhite.style.opacity = String(Math.min(progress * 1.6, 1) * 0.5)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      liveAnimations.forEach((anim) => anim.pause?.())
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <section ref={sectionRef} id="top" className="relative overflow-hidden pt-16 md:pt-24 bg-gradient-to-b from-ink-black to-ink-charcoal">
      {/* engineering-blueprint grid, drifting diagonally for ambient depth */}
      <div
        ref={gridRef}
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />
      {/* slow-rotating warning-beacon sweep, echoing the amber light atop a working crane */}
      <div
        ref={beaconRef}
        className="pointer-events-none absolute left-1/2 top-1/2 w-[1200px] h-[1200px] -translate-x-1/2 -translate-y-1/2 opacity-70"
        style={{
          background:
            'conic-gradient(from 0deg, transparent 0deg, rgba(245,197,0,0.18) 12deg, transparent 32deg, transparent 360deg)',
        }}
      />
      {/* rising dust/spark particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {particles.map((p, i) => (
          <span
            key={i}
            ref={(el) => {
              particleRefs.current[i] = el
            }}
            className="absolute bottom-0 rounded-full"
            style={{
              left: `${p.left}%`,
              width: p.size,
              height: p.size,
              background: p.color,
              opacity: 0,
              boxShadow:
                p.color === '#F5C500' ? '0 0 6px rgba(245,197,0,0.6)' : '0 0 4px rgba(255,255,255,0.5)',
            }}
          />
        ))}
      </div>
      {/* soft white wash that lightens the black backdrop before the amber glow takes over */}
      <div
        ref={glowWhiteRef}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-100"
        style={{ background: 'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.10), transparent 60%)' }}
      />
      {/* warm amber glow that fades in as the user scrolls out of the hero, giving a scroll-linked gradient shift */}
      <div
        ref={glowRef}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 opacity-0 transition-opacity duration-100"
        style={{ background: 'linear-gradient(180deg, transparent 0%, #2b2408 100%)' }}
      />
      <div className="pointer-events-none absolute inset-0 [background:radial-gradient(circle_at_15%_20%,rgba(245,197,0,0.12),transparent_40%),radial-gradient(circle_at_85%_60%,rgba(245,197,0,0.08),transparent_45%),radial-gradient(circle_at_50%_100%,rgba(255,255,255,0.05),transparent_50%)]" />

      <div className="relative z-10 max-w-[1240px] mx-auto px-6 grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center pb-16">
        <div>
          <div className="inline-flex items-center gap-2 text-hazard-yellow text-xs font-bold uppercase tracking-[0.14em] mb-4">
            <span className="w-5 h-0.5 bg-hazard-yellow" /> Crane & Heavy Equipment Rental
          </div>

          <h1 className="font-display font-extrabold uppercase text-[42px] sm:text-6xl lg:text-7xl leading-[0.98] text-white">
            {headline.map((w, i) => (
              <span
                key={i}
                ref={(el) => {
                  if (el) wordsRef.current[i] = el
                }}
                className={`inline-block mr-3 ${w === 'IT.' || w === 'LOAD.' ? 'text-hazard-yellow' : ''}`}
                style={{ color: 'rgba(255,255,255,0.22)' }}
              >
                {w}
              </span>
            ))}
          </h1>

          <p className="mt-6 text-lg text-white/70 max-w-lg leading-relaxed">
            Hydra cranes, mobile cranes, forklifts, and pick-and-carry cranes — dispatched fast
            across Mumbai, Navi Mumbai & Thane, with a trained operator on every job.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-hazard-yellow text-ink-black font-bold text-sm px-7 py-4 rounded-full hover:-translate-y-0.5 hover:shadow-xl hover:shadow-hazard-yellow/30 transition-all"
            >
              Request a Crane
            </a>
            <a
              href="#fleet"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white font-bold text-sm px-7 py-4 rounded-full hover:border-hazard-yellow hover:text-hazard-yellow transition-all"
            >
              View Our Fleet
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-8">
            {[
              ['20+ yrs', 'In Operation'],
              ['24,000+', 'Lifts Completed'],
              ['70 Ton', 'Max Capacity'],
            ].map(([num, label]) => (
              <div key={label} className="border-l-2 border-hazard-yellow pl-3">
                <strong className="block text-2xl font-display font-extrabold text-white">{num}</strong>
                <span className="text-[11px] uppercase tracking-wider text-white/50 font-semibold">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Animated crane rig */}
        <CraneRig />
      </div>
    </section>
  )
}
