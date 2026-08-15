import { useState } from 'react'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'

const images = [
  { src: '/gallery/mobile-crane-steel-erection.jpg', caption: 'Mobile crane erecting structural steel' },
  { src: '/gallery/night-dispatch-crane.jpg', caption: 'Night dispatch, city site' },
  { src: '/gallery/crane-mansionz-one.jpg', caption: 'Commercial building lift, South Mumbai' },
  { src: '/gallery/crane-loading-site-cabin.jpg', caption: 'Site cabin relocation' },
  { src: '/gallery/twin-cranes-flyover.jpg', caption: 'Twin-crane lift under a flyover' },
  { src: '/gallery/crane-transmission-tower.jpg', caption: 'Transmission tower erection' },
  { src: '/gallery/crane-rebar-site.jpg', caption: 'On-site at a rebar yard' },
  { src: '/gallery/crane-forklift-transport.jpg', caption: 'Forklift transport & loading' },
  { src: '/gallery/crane-office-building.jpg', caption: 'Office building site, boom extended' },
]

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null)
  const gridRef = useRevealOnScroll<HTMLDivElement>({ itemsSelector: '.gallery-item', staggerMs: 70 })

  return (
    <section id="gallery" className="py-24 md:py-28 bg-white">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="max-w-xl mb-14">
          <div className="inline-flex items-center gap-2 text-hazard-yellowDeep text-xs font-bold uppercase tracking-[0.14em] mb-3">
            <span className="w-5 h-0.5 bg-hazard-yellowDeep" /> On Site
          </div>
          <h2 className="font-display font-extrabold text-3xl md:text-[42px] leading-tight">
            Real lifts, real jobs
          </h2>
        </div>

        <div ref={gridRef} className="columns-2 md:columns-3 gap-4 [column-fill:_balance]">
          {images.map((img, i) => (
            <button
              key={img.src}
              onClick={() => setActive(i)}
              className="gallery-item reveal-init block w-full mb-4 rounded-xl overflow-hidden relative group break-inside-avoid"
            >
              <img
                src={img.src}
                alt={img.caption}
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-white text-xs font-semibold text-left">{img.caption}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {active !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-6 animate-fadeIn"
          onClick={() => setActive(null)}
        >
          <button
            className="absolute top-6 right-6 text-white/70 hover:text-hazard-yellow text-3xl leading-none"
            onClick={() => setActive(null)}
            aria-label="Close"
          >
            &times;
          </button>
          <img
            src={images[active].src}
            alt={images[active].caption}
            className="max-h-[85vh] max-w-[90vw] rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="absolute bottom-8 text-white/70 text-sm font-medium">{images[active].caption}</p>
        </div>
      )}
    </section>
  )
}
