import { useState } from 'react'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'
import { useSectionGlow } from '../hooks/useSectionGlow'

// Set VITE_FORMSPREE_ENDPOINT in .env to your Formspree form URL, e.g.
// https://formspree.io/f/xxxxxxxx (create one at https://formspree.io — no backend needed,
// Formspree emails every submission straight to your inbox).
const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error'

export default function Contact() {
  const wrapRef = useRevealOnScroll<HTMLDivElement>()
  const { sectionRef, glowRef } = useSectionGlow<HTMLElement>()
  const [status, setStatus] = useState<SubmitStatus>('idle')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!FORMSPREE_ENDPOINT) {
      setStatus('error')
      return
    }
    const form = e.currentTarget
    setStatus('submitting')
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })
      if (!res.ok) throw new Error('Formspree submission failed')
      setStatus('success')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-24 md:py-28 bg-gradient-to-b from-ink-black via-ink-charcoal to-ink-black text-white relative overflow-hidden"
    >
      <div className="hazard-stripe absolute top-0 left-0 right-0 h-1.5" />
      {/* scroll-linked white wash, lightening the black backdrop while centered in view */}
      <div
        ref={glowRef}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-100 [background:radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.07),transparent_55%)]"
      />
      <div ref={wrapRef} className="reveal-init max-w-[1240px] mx-auto px-6 grid lg:grid-cols-[0.9fr_1.1fr] gap-14">
        <div>
          <div className="inline-flex items-center gap-2 text-hazard-yellow text-xs font-bold uppercase tracking-[0.14em] mb-3">
            <span className="w-5 h-0.5 bg-hazard-yellow" /> Get In Touch
          </div>
          <h2 className="font-display font-extrabold text-3xl md:text-[40px] leading-tight mb-4">
            Ready to lift?
          </h2>
          <p className="text-white/60 leading-relaxed mb-9 max-w-sm">
            Call dispatch, or send your site details below — we'll confirm equipment and timing
            fast.
          </p>

          <ContactRow icon="call" title="+91 93212 14131" subtitle="24/7 dispatch hotline" />
          <ContactRow icon="mail" title="pramilashinde19" subtitle="Email us anytime" />
          <ContactRow icon="pin" title="Wadala Truck Terminal" subtitle="Mumbai, Maharashtra 400037" />
        </div>

        <form
          className="bg-white text-ink-black rounded-2xl p-8 md:p-10"
          onSubmit={handleSubmit}
        >
          <input type="hidden" name="_subject" value="New Crane Quote Request — Yashoda Lifters" />
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <Field label="Name" name="name" placeholder="Full name" required />
            <Field label="Phone" name="phone" placeholder="+91 00000 00000" type="tel" required />
          </div>
          <div className="mb-4">
            <Field label="Company" name="company" placeholder="Company name (optional)" />
          </div>
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <Field label="Site Location" name="location" placeholder="Area / address" required />
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold uppercase tracking-wide text-gray-500">
                Equipment Needed
              </label>
              <div className="relative">
                <select
                  name="equipment"
                  className="w-full appearance-none bg-white border-[1.5px] border-gray-200 rounded-lg pl-3.5 pr-9 py-3 text-sm leading-normal cursor-pointer focus:outline-none focus:border-hazard-yellowDeep focus:ring-4 focus:ring-hazard-yellow/20 transition-all"
                >
                  <option>Hydra Crane</option>
                  <option>Farana Crane</option>
                  <option>Mobile Crane</option>
                  <option>Pick & Carry Crane</option>
                  <option>Not sure — advise me</option>
                </select>
                <svg
                  className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M6 9l6 6 6-6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <Field label="Approx. Load Weight" name="load_weight" placeholder="e.g. 12 tons" />
            <Field label="Date Needed" name="date_needed" type="date" />
          </div>
          <div className="mb-6">
            <label className="text-xs font-bold uppercase tracking-wide text-gray-500 mb-1.5 block">
              Message (optional)
            </label>
            <textarea
              name="message"
              rows={3}
              placeholder="Anything else we should know?"
              className="w-full border-[1.5px] border-gray-200 rounded-lg px-3.5 py-3 text-sm focus:outline-none focus:border-hazard-yellowDeep focus:ring-4 focus:ring-hazard-yellow/20 transition-all resize-none"
            />
          </div>
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full bg-hazard-yellow text-ink-black font-bold text-sm py-4 rounded-full hover:-translate-y-0.5 hover:shadow-lg hover:shadow-hazard-yellow/30 transition-all disabled:opacity-60 disabled:pointer-events-none"
          >
            {status === 'submitting' ? 'Sending…' : 'Request a Crane →'}
          </button>
          {status === 'success' && (
            <p className="mt-4 text-sm font-semibold text-emerald-600">
              Request sent — we'll be in touch shortly.
            </p>
          )}
          {status === 'error' && (
            <p className="mt-4 text-sm font-semibold text-red-600">
              {FORMSPREE_ENDPOINT
                ? "Couldn't send your request. Please try again or call dispatch directly."
                : 'Form is not connected yet — set VITE_FORMSPREE_ENDPOINT.'}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}

function Field({
  label,
  name,
  placeholder,
  type = 'text',
  required = false,
}: {
  label: string
  name: string
  placeholder?: string
  type?: string
  required?: boolean
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-bold uppercase tracking-wide text-gray-500">{label}</label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required={required}
        className="border-[1.5px] border-gray-200 rounded-lg px-3.5 py-3 text-sm focus:outline-none focus:border-hazard-yellowDeep focus:ring-4 focus:ring-hazard-yellow/20 transition-all"
      />
    </div>
  )
}

function ContactRow({ title, subtitle }: { icon: string; title: string; subtitle: string }) {
  return (
    <div className="flex items-center gap-4 mb-5">
      <div className="w-10 h-10 rounded-xl bg-hazard-yellow/10 flex items-center justify-center text-hazard-yellow flex-shrink-0">
        ●
      </div>
      <div>
        <div className="text-sm font-bold">{title}</div>
        <div className="text-xs text-white/45">{subtitle}</div>
      </div>
    </div>
  )
}
