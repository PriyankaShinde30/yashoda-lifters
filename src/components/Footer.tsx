export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-ink-black to-ink-charcoal text-white/60 pt-16 pb-7">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2.5 font-display font-extrabold text-white text-lg mb-4">
              <span className="w-3 h-3 bg-hazard-yellow rotate-45 rounded-[3px]" />
              YASHODA <span className="text-hazard-yellow">LIFTERS</span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              Hydra, Mobile & Pick-and-Carry Cranes with trained Operators dispatched fast
              across Mumbai, Navi Mumbai & Thane.
            </p>
          </div>

          <FooterCol
            title="Company"
            links={['Home', 'Fleet', 'Why Us', 'Industries']}
            hrefs={['#top', '#fleet', '#why', '#industries']}
          />
          <FooterCol
            title="Equipment"
            links={['Hydra Cranes', 'Farana Cranes', 'Mobile Cranes', 'Pick & Carry Cranes']}
            hrefs={['#fleet', '#fleet', '#fleet', '#fleet']}
          />
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-5">Contact</h4>
            <ul className="space-y-2.5 text-sm">
              <li>+91 93212 14131</li>
              <li>pramilashinde19</li>
              <li>Wadala Truck Terminal, Mumbai</li>
              <li>24/7 dispatch</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-wrap items-center justify-between gap-3 text-xs">
          <span>© 2026 Yashoda Lifters. All rights reserved.</span>
          <div className="flex gap-5">
            <a href="#" className="hover:text-hazard-yellow transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-hazard-yellow transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-hazard-yellow transition-colors">
              Licensing
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, links, hrefs }: { title: string; links: string[]; hrefs: string[] }) {
  return (
    <div>
      <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-5">{title}</h4>
      <ul className="space-y-2.5 text-sm">
        {links.map((l, i) => (
          <li key={l}>
            <a href={hrefs[i]} className="hover:text-hazard-yellow transition-colors">
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
