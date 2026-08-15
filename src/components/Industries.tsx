import { industries } from '../data'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'
import { useSectionGlow } from '../hooks/useSectionGlow'

export default function Industries() {
  const gridRef = useRevealOnScroll<HTMLDivElement>({ itemsSelector: '.industry-item', staggerMs: 70 })
  const { sectionRef, glowRef } = useSectionGlow<HTMLElement>()

  return (
    <section
      ref={sectionRef}
      id="industries"
      className="py-24 md:py-28 bg-gradient-to-b from-ink-black via-ink-charcoal to-ink-black text-white relative overflow-hidden"
    >
      <div className="hazard-stripe absolute top-0 left-0 right-0 h-1.5" />
      {/* scroll-linked white wash, lightening the black backdrop while centered in view */}
      <div
        ref={glowRef}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-100 [background:radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.07),transparent_55%)]"
      />
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="max-w-xl mb-14">
          <div className="inline-flex items-center gap-2 text-hazard-yellow text-xs font-bold uppercase tracking-[0.14em] mb-3">
            <span className="w-5 h-0.5 bg-hazard-yellow" /> Who We Serve
          </div>
          <h2 className="font-display font-extrabold text-3xl md:text-[42px] leading-tight">
            Industries running on our cranes
          </h2>
        </div>

        <div ref={gridRef} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {industries.map((name) => (
            <div
              key={name}
              className="industry-item reveal-init flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-5 py-4 hover:border-hazard-yellow hover:bg-white/10 transition-all duration-300"
            >
              <span className="w-2 h-2 rounded-full bg-hazard-yellow flex-shrink-0" />
              <span className="font-semibold text-sm">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
