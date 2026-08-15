import { fleet } from '../data'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'

export default function Fleet() {
  const gridRef = useRevealOnScroll<HTMLDivElement>({ itemsSelector: '.fleet-card', staggerMs: 60, duration: 550 })

  return (
    <section id="fleet" className="py-24 md:py-28">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="max-w-xl mb-14">
          <div className="inline-flex items-center gap-2 text-hazard-yellowDeep text-xs font-bold uppercase tracking-[0.14em] mb-3">
            <span className="w-5 h-0.5 bg-hazard-yellowDeep" /> Our Fleet
          </div>
          <h2 className="font-display font-extrabold text-3xl md:text-[42px] leading-tight">
            Built for every kind of lift
          </h2>
          <p className="mt-4 text-gray-500 leading-relaxed">
            From tight-clearance warehouse jobs to 50-ton structural steel erection — one call
            covers the full tonnage range, operator included.
          </p>
        </div>

        <div ref={gridRef} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {fleet.map((item) => (
            <div
              key={item.title}
              className="fleet-card reveal-init group relative bg-ink-charcoal text-white rounded-2xl p-8 border border-white/5 overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:border-hazard-yellow hover:bg-ink-charcoal2"
            >
              <span className="absolute top-0 left-0 right-0 h-[3px] bg-hazard-yellow scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />

              <HookIcon />

              <h3 className="text-lg font-display font-bold mb-1">{item.title}</h3>
              <div className="text-hazard-yellow text-xs font-bold uppercase tracking-wide mb-3">
                {item.range}
              </div>
              <p className="text-sm text-white/60 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function HookIcon() {
  return (
    <div className="w-12 h-12 rounded-xl bg-hazard-yellow/10 flex items-center justify-center mb-6 transition-all duration-300 group-hover:bg-hazard-yellow group-hover:-translate-y-1">
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        className="text-hazard-yellow transition-colors duration-300 group-hover:text-ink-black"
      >
        <path d="M12 2v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path
          d="M8 12c0 3 1.8 5 4 5s4-2 4-5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="12" cy="2" r="1.6" fill="currentColor" />
      </svg>
    </div>
  )
}
