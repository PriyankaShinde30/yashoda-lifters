import { useEffect, useRef } from 'react'

/**
 * Scroll-linked backdrop glow: fades a section's overlay in/out as the user scrolls
 * through it, giving dark sections a lighter, less flat feel. Mirrors the pattern
 * used in Hero.tsx so all dark sections share the same scroll-linked treatment.
 */
export function useSectionGlow<T extends HTMLElement = HTMLElement>() {
  const sectionRef = useRef<T | null>(null)
  const glowRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const section = sectionRef.current
    const glow = glowRef.current
    if (!section || !glow) return

    const onScroll = () => {
      const rect = section.getBoundingClientRect()
      const progress =
        1 - Math.abs(rect.top + rect.height / 2 - window.innerHeight / 2) / (window.innerHeight / 2 + rect.height / 2)
      glow.style.opacity = String(Math.min(Math.max(progress, 0), 1))
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return { sectionRef, glowRef }
}
