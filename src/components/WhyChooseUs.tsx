import { useEffect, useRef } from 'react'
import { animate, stagger } from 'animejs'
import { whyUs } from '../data'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'

const mission = 'WE MOVE THE LOAD. WE OWN THE LIFT.'.split(' ')

export default function WhyChooseUs() {
  const headlineWrapRef = useRef<HTMLHeadingElement | null>(null)
  const wordsRef = useRef<HTMLSpanElement[]>([])
  const cardsRef = useRevealOnScroll<HTMLDivElement>({ itemsSelector: '.why-card', staggerMs: 120 })

  useEffect(() => {
    const el = headlineWrapRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(wordsRef.current as any, {
              color: ['#c9c9c9', '#0d0d0d'],
              duration: 450,
              delay: stagger(90),
              ease: 'outQuad',
            })
            observer.unobserve(el)
          }
        })
      },
      { threshold: 0.6 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="why" className="py-24 md:py-28 bg-white">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="max-w-2xl mb-16">
          <div className="inline-flex items-center gap-2 text-hazard-yellowDeep text-xs font-bold uppercase tracking-[0.14em] mb-3">
            <span className="w-5 h-0.5 bg-hazard-yellowDeep" /> Why Yashoda Lifters
          </div>
          <h2
            ref={headlineWrapRef}
            className="font-display font-extrabold text-3xl md:text-[42px] leading-tight uppercase"
          >
            {mission.map((w, i) => (
              <span
                key={i}
                ref={(el) => {
                  if (el) wordsRef.current[i] = el
                }}
                className={`inline-block mr-3 ${
                  w === 'LIFT.' ? 'relative after:content-[""] after:absolute after:-bottom-1 after:left-0 after:right-0 after:h-2 after:bg-hazard-yellow after:-z-10' : ''
                }`}
                style={{ color: '#c9c9c9' }}
              >
                {w}
              </span>
            ))}
          </h2>
        </div>

        <div ref={cardsRef} className="grid md:grid-cols-3 gap-10">
          {whyUs.map((item) => (
            <div key={item.num} className="why-card reveal-init group">
              <div className="text-xs font-display font-extrabold tracking-[0.1em] text-hazard-yellowDeep mb-3">
                {item.num}
              </div>
              <h3 className="text-xl font-display font-bold mb-3">{item.title}</h3>
              <p className="text-gray-500 text-[15px] leading-relaxed">{item.desc}</p>
              <div className="mt-5 h-[3px] w-10 bg-hazard-yellow transition-all duration-300 group-hover:w-20" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
