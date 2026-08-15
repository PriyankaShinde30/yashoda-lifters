import { coverageAreas } from '../data'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'

export default function Coverage() {
  const wrapRef = useRevealOnScroll<HTMLDivElement>()

  return (
    <section className="py-24 md:py-28 bg-gray-50">
      <div ref={wrapRef} className="reveal-init max-w-[1240px] mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <div className="inline-flex items-center gap-2 text-hazard-yellowDeep text-xs font-bold uppercase tracking-[0.14em] mb-3">
            <span className="w-5 h-0.5 bg-hazard-yellowDeep" /> Where We Operate
          </div>
          <h2 className="font-display font-extrabold text-3xl md:text-[42px] leading-tight mb-4">
            Dispatched from Wadala, covering the whole MMR
          </h2>
          <p className="text-gray-500 leading-relaxed mb-8 max-w-md">
            Based at Wadala Truck Terminal with equipment staged for fast reach across Mumbai,
            Navi Mumbai, and Thane.
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
            {coverageAreas.map((area) => (
              <li key={area} className="flex items-center gap-2.5 text-sm font-semibold">
                <span className="w-2 h-2 rounded-full bg-hazard-yellowDeep flex-shrink-0" />
                {area}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative h-[360px] rounded-2xl overflow-hidden border border-black/5 shadow-sm">
          <iframe
            title="Yashoda Lifters coverage area — Shram Safalya, Wadala Truck Terminal, Sion, Mumbai"
            src="https://www.google.com/maps?q=Shram+Safalya,+Wadala+Truck+Terminal,+Sion,+Mumbai,+Maharashtra+400037&output=embed"
            className="absolute inset-0 w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  )
}
