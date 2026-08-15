import { useEffect, useRef } from 'react'
import { animate, stagger } from 'animejs'

type RevealOptions = {
  /** CSS selector (relative to the container ref) for items to stagger-reveal. Defaults to the container itself. */
  itemsSelector?: string
  translateY?: number
  duration?: number
  delay?: number
  staggerMs?: number
  threshold?: number
}

/**
 * Reveals a container (or its children) with a fade + rise animation the first time
 * it scrolls into view, using anime.js for the actual tween and IntersectionObserver
 * as the scroll trigger.
 */
export function useRevealOnScroll<T extends HTMLElement = HTMLDivElement>(
  options: RevealOptions = {},
) {
  const ref = useRef<T | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const {
      itemsSelector,
      translateY = 32,
      duration = 800,
      delay = 0,
      staggerMs = 90,
      threshold = 0.18,
    } = options

    const targets = itemsSelector ? el.querySelectorAll(itemsSelector) : el

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(targets as any, {
              opacity: [0, 1],
              translateY: [translateY, 0],
              duration,
              delay: itemsSelector ? stagger(staggerMs, { start: delay }) : delay,
              ease: 'outExpo',
            })
            observer.unobserve(el)
          }
        })
      },
      { threshold },
    )

    observer.observe(el)
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return ref
}
