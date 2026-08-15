import { useEffect, useState } from 'react'

const navLinks = [
  { label: 'Fleet', href: '#fleet' },
  { label: 'Why Us', href: '#why' },
  { label: 'Industries', href: '#industries' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-gradient-to-r from-ink-black via-ink-charcoal to-ink-black bg-[length:200%_100%] bg-right backdrop-blur border-b border-white/10 py-2 shadow-lg shadow-black/30'
          : 'bg-gradient-to-r from-ink-black via-ink-charcoal to-ink-black bg-[length:200%_100%] bg-left py-4 border-b border-white/5'
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-6 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 font-display font-extrabold text-white text-lg tracking-tight">
          <span className="w-3 h-3 bg-hazard-yellow rotate-45 rounded-[3px]" />
          YASHODA <span className="text-hazard-yellow">LIFTERS</span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-semibold text-white/75 hover:text-white transition-colors relative group"
            >
              {l.label}
              <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-hazard-yellow transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 text-xs font-bold text-white/80 border border-white/15 rounded-full px-3 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
            </span>
            Cranes Available Now
          </div>
          <a
            href="#contact"
            className="hidden sm:inline-flex bg-hazard-yellow text-ink-black text-sm font-bold px-5 py-2.5 rounded-full hover:-translate-y-0.5 hover:shadow-lg hover:shadow-hazard-yellow/30 transition-all"
          >
            Get a Quote
          </a>
          <button
            className="lg:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <span className="w-6 h-0.5 bg-white" />
            <span className="w-6 h-0.5 bg-white" />
            <span className="w-6 h-0.5 bg-white" />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-ink-black border-t border-white/10 px-6 py-4 flex flex-col gap-4">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="text-white/85 font-semibold text-sm"
            >
              {l.label}
            </a>
          ))}
          <a href="#contact" className="bg-hazard-yellow text-ink-black text-sm font-bold px-5 py-2.5 rounded-full text-center">
            Get a Quote
          </a>
        </div>
      )}
    </header>
  )
}
