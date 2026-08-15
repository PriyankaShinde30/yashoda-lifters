import { useEffect, useRef } from 'react'
import { animate } from 'animejs'
import { stats } from '../data'
import { useCountUp } from '../hooks/useCountUp'

export default function Stats() {
  return (
    <section className="bg-hazard-yellow py-16 md:py-20">
      <div className="max-w-[1240px] mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((s) => (
          <StatItem key={s.label} {...s} />
        ))}
      </div>
    </section>
  )
}

function StatItem({
  label,
  value,
  suffix,
  decimals,
  gauge,
}: {
  label: string
  value: number
  suffix: string
  decimals: number
  gauge?: boolean
}) {
  const countRef = useCountUp<HTMLSpanElement>({ end: value, suffix, decimals })
  const wrapRef = useRef<HTMLDivElement | null>(null)
  const gaugeFillRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!gauge) return
    const wrap = wrapRef.current
    const fill = gaugeFillRef.current
    if (!wrap || !fill) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(fill as any, {
              width: ['0%', '100%'],
              duration: 1400,
              delay: 200,
              ease: 'outCubic',
            })
            observer.unobserve(wrap)
          }
        })
      },
      { threshold: 0.4 },
    )
    observer.observe(wrap)
    return () => observer.disconnect()
  }, [gauge])

  return (
    <div ref={wrapRef} className="border-l-[3px] border-ink-black pl-4">
      <strong className="block font-display font-extrabold text-4xl md:text-5xl text-ink-black">
        <span ref={countRef}>0</span>
      </strong>
      <span className="text-[11px] md:text-xs font-bold uppercase tracking-wider text-ink-black/65">
        {label}
      </span>
      {gauge && (
        <div className="mt-3 h-1.5 w-full max-w-[140px] rounded-full bg-ink-black/15 overflow-hidden">
          <div ref={gaugeFillRef} className="h-full bg-ink-black rounded-full" style={{ width: '0%' }} />
        </div>
      )}
    </div>
  )
}
