import { useState } from 'react'
import { faqs } from '../data'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const listRef = useRevealOnScroll<HTMLDivElement>({ itemsSelector: '.faq-item', staggerMs: 60 })

  return (
    <section id="faq" className="py-24 md:py-28 bg-white">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="max-w-xl mb-14">
          <div className="inline-flex items-center gap-2 text-hazard-yellowDeep text-xs font-bold uppercase tracking-[0.14em] mb-3">
            <span className="w-5 h-0.5 bg-hazard-yellowDeep" /> Questions
          </div>
          <h2 className="font-display font-extrabold text-3xl md:text-[42px] leading-tight">
            Frequently asked
          </h2>
        </div>

        <div ref={listRef} className="max-w-3xl">
          {faqs.map((item, i) => {
            const open = openIndex === i
            return (
              <div key={item.q} className="faq-item reveal-init border-b border-gray-200">
                <button
                  className="w-full flex items-center justify-between gap-6 py-6 text-left"
                  onClick={() => setOpenIndex(open ? null : i)}
                >
                  <span className="font-display font-bold text-[15px] md:text-base">{item.q}</span>
                  <span
                    className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-base transition-all duration-300 ${
                      open ? 'bg-hazard-yellow rotate-[135deg]' : 'bg-gray-100'
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  className="grid transition-all duration-300 ease-in-out"
                  style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
                >
                  <div className="overflow-hidden">
                    <p className="text-sm text-gray-500 leading-relaxed pb-6 pr-10">{item.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
