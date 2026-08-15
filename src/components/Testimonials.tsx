import { testimonials } from '../data'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'

export default function Testimonials() {
  const trackRef = useRevealOnScroll<HTMLDivElement>({ itemsSelector: '.testi-card', staggerMs: 110 })

  return (
    <section className="py-24 md:py-28 bg-white">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="max-w-xl mb-14">
          <div className="inline-flex items-center gap-2 text-hazard-yellowDeep text-xs font-bold uppercase tracking-[0.14em] mb-3">
            <span className="w-5 h-0.5 bg-hazard-yellowDeep" /> From the Field
          </div>
          <h2 className="font-display font-extrabold text-3xl md:text-[42px] leading-tight">
            What site teams say
          </h2>
        </div>

        <div ref={trackRef} className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="testi-card reveal-init bg-gray-50 border border-gray-100 rounded-2xl p-7 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-black/5 transition-all duration-300"
            >
              <div className="text-hazard-yellowDeep text-sm tracking-widest mb-4">★★★★★</div>
              <p className="text-[15px] text-gray-700 leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-ink-black text-hazard-yellow flex items-center justify-center font-display font-bold text-sm flex-shrink-0">
                  {t.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div>
                  <div className="text-sm font-bold">{t.name}</div>
                  <div className="text-xs text-gray-500">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
