import { useEffect, useRef } from 'react'
import { animate } from 'animejs'

const INTERACTIVE_SELECTOR = 'a, button, input, select, textarea, [role="button"], .fleet-card'
const RING_SIZE = 36
const RADIUS = 16
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null)
  const dotInnerRef = useRef<HTMLDivElement | null>(null)
  const ringRef = useRef<HTMLDivElement | null>(null)
  const ringInnerRef = useRef<HTMLDivElement | null>(null)
  const progressRef = useRef<SVGCircleElement | null>(null)

  useEffect(() => {
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!isFinePointer) return

    const dot = dotRef.current
    const dotInner = dotInnerRef.current
    const ring = ringRef.current
    const ringInner = ringInnerRef.current
    const progress = progressRef.current
    if (!dot || !dotInner || !ring || !ringInner || !progress) return

    document.body.classList.add('cursor-none')

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const ringPos = { x: mouse.x, y: mouse.y }
    let hovering = false
    let rafId = 0

    // Outer wrapper elements own position (translate), inner elements own scale (via anime) —
    // kept on separate nodes so a scale tween never gets clobbered by the next position write.
    const place = (el: HTMLDivElement, x: number, y: number) => {
      el.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`
    }

    // Ring trails the pointer via a continuous rAF lerp instead of a fresh tween per
    // mousemove — restarting a tween on every event reads as stuttery; a per-frame lerp
    // (same technique real "magnetic" cursors use) stays smooth at any pointer speed.
    const tick = () => {
      ringPos.x += (mouse.x - ringPos.x) * 0.16
      ringPos.y += (mouse.y - ringPos.y) * 0.16
      place(ring, ringPos.x, ringPos.y)
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      place(dot, mouse.x, mouse.y) // dot tracks the pointer immediately, for precision

      const target = e.target as HTMLElement
      const isInteractive = !!target.closest(INTERACTIVE_SELECTOR)
      if (isInteractive !== hovering) {
        hovering = isInteractive
        animate(ringInner as any, { scale: hovering ? 1.7 : 1, duration: 350, ease: 'outExpo' })
        ringInner.classList.toggle('cursor-ring--active', hovering)
      }
    }

    // scroll-progress ring: the outline traces total page-scroll progress, like a loading ring
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const pct = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0
      progress.style.strokeDashoffset = String(CIRCUMFERENCE * (1 - pct))
    }

    const onDown = () => {
      animate(ringInner as any, { scale: hovering ? 1.3 : 0.7, duration: 180, ease: 'outQuad' })
      animate(dotInner as any, { scale: 0.5, duration: 150, ease: 'outQuad' })
    }
    const onUp = () => {
      animate(ringInner as any, { scale: hovering ? 1.7 : 1, duration: 300, ease: 'outElastic(1, 0.6)' })
      animate(dotInner as any, { scale: 1, duration: 150, ease: 'outQuad' })
    }
    const onLeave = () => animate([dot, ring] as any, { opacity: 0, duration: 200, ease: 'outQuad' })
    const onEnter = () => animate([dot, ring] as any, { opacity: 1, duration: 200, ease: 'outQuad' })

    progress.style.strokeDasharray = String(CIRCUMFERENCE)
    progress.style.strokeDashoffset = String(CIRCUMFERENCE)
    place(ring, mouse.x, mouse.y)
    place(dot, mouse.x, mouse.y)
    onScroll()

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)

    return () => {
      document.body.classList.remove('cursor-none')
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
    }
  }, [])

  return (
    <>
      <div ref={ringRef} className="cursor-ring" aria-hidden="true">
        <div ref={ringInnerRef} className="cursor-ring-inner">
          <svg width={RING_SIZE} height={RING_SIZE} viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}>
            <circle
              cx={RING_SIZE / 2}
              cy={RING_SIZE / 2}
              r={RADIUS}
              fill="none"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="1.5"
            />
            <circle
              ref={progressRef}
              cx={RING_SIZE / 2}
              cy={RING_SIZE / 2}
              r={RADIUS}
              fill="none"
              stroke="#F5C500"
              strokeWidth="1.5"
              strokeLinecap="round"
              transform={`rotate(-90 ${RING_SIZE / 2} ${RING_SIZE / 2})`}
            />
          </svg>
        </div>
      </div>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true">
        <div ref={dotInnerRef} className="cursor-dot-inner" />
      </div>
    </>
  )
}
