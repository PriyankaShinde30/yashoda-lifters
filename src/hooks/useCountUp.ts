import { useEffect, useRef } from 'react'
import { animate } from 'animejs'

type CountUpOptions = {
  end: number
  suffix?: string
  decimals?: number
  duration?: number
}

/**
 * Animates a number counting up from 0 to `end` once the element scrolls into view,
 * writing the formatted value directly into the element's textContent.
 */
export function useCountUp<T extends HTMLElement = HTMLSpanElement>({
  end,
  suffix = '',
  decimals = 0,
  duration = 1600,
}: CountUpOptions) {
  const ref = useRef<T | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const counter = { value: 0 }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(counter as any, {
              value: end,
              duration,
              ease: 'outCubic',
              onUpdate: () => {
                el.textContent =
                  counter.value.toLocaleString(undefined, {
                    minimumFractionDigits: decimals,
                    maximumFractionDigits: decimals,
                  }) + suffix
              },
            })
            observer.unobserve(el)
          }
        })
      },
      { threshold: 0.4 },
    )

    observer.observe(el)
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return ref
}
