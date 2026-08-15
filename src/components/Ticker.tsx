const items = [
  'Cranes available now across Mumbai, Navi Mumbai & Thane',
  '24/7 emergency dispatch',
  'Licensed operators included with every booking',
]

export default function Ticker() {
  const loop = [...items, ...items]
  return (
    <div className="bg-hazard-yellow text-ink-black border-b-2 border-ink-black overflow-hidden whitespace-nowrap">
      <div className="inline-flex animate-marquee py-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider">
        {loop.map((item, i) => (
          <span key={i} className="px-6 inline-flex items-center gap-2 after:content-['◆'] after:text-[8px] after:ml-6 after:opacity-60">
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
