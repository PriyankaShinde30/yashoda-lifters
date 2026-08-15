import React, { useEffect, useRef, useState } from 'react'
import { animate } from 'animejs'

// Keyframe status states
type KeyframeStep = 'EXTEND' | 'LOWER_PICKUP' | 'HOIST' | 'TRAVERSE_TRUCK' | 'LOWER_TRUCK' | 'DISPATCH'

export default function CraneRig() {
  const rigRef = useRef<SVGSVGElement | null>(null)
  const boomRef = useRef<SVGGElement | null>(null)
  const trolleyRef = useRef<SVGGElement | null>(null)
  const ropeRef = useRef<SVGGElement | null>(null)
  const cableRef = useRef<SVGGElement | null>(null)
  const pickupCargoRef = useRef<SVGGElement | null>(null)
  const hookCargoRef = useRef<SVGGElement | null>(null)
  const truckCargoRef = useRef<SVGGElement | null>(null)
  const truckRef = useRef<SVGGElement | null>(null)
  const ledRef = useRef<SVGCircleElement | null>(null)

  const [stepStatus, setStepStatus] = useState<string>('Initializing crane sequence...')
  const [activeStep, setActiveStep] = useState<number>(1)
  const [isPlaying, setIsPlaying] = useState<boolean>(true)

  useEffect(() => {
    const rig = rigRef.current
    const boom = boomRef.current
    const trolley = trolleyRef.current
    const rope = ropeRef.current
    const cable = cableRef.current
    const pickupCargo = pickupCargoRef.current
    const hookCargo = hookCargoRef.current
    const truckCargo = truckCargoRef.current
    const truck = truckRef.current
    const led = ledRef.current

    if (!rig || !boom || !trolley || !rope || !cable || !pickupCargo || !hookCargo || !truckCargo || !truck || !led)
      return

    const ropeLines = rope.querySelectorAll('line')

    // Position Coordinates inside 520x400 SVG ViewBox
    // Tower Mast at X: 240
    // Pickup Cargo Zone at X: 110 (relative trolley offset: -130px)
    // Truck Bed Zone at X: 370 (relative trolley offset: +130px)
    const TROLLEY_CENTER = 0
    const TROLLEY_PICKUP = -130
    const TROLLEY_TRUCK = 130

    const CABLE_UP = 0
    const CABLE_DOWN = 135
    // Rope's resting y2 (matches the JSX's initial y2="60"). y1 stays pinned to the trolley
    // pulley, so animating y2 by the same delta as the hook's translateY makes the rope
    // actually stretch/retract with the hook instead of staying permanently at full length.
    const ROPE_REST_LEN = 40

    const liveAnimations: { pause?: () => void }[] = []
    const track = <T extends { pause?: () => void }>(anim: T) => {
      liveAnimations.push(anim)
      return anim
    }

    let cancelled = false

    const tween = (target: SVGElement | any, params: Record<string, unknown>) =>
      new Promise<void>((resolve) => {
        track(animate(target, { ...params, onComplete: () => resolve() }))
      })

    const tweenCable = (cableEl: SVGGElement, from: number, to: number, duration: number, ease: string) =>
      new Promise<void>((resolve) => {
        track(animate(cableEl, { translateY: [from, to], duration, ease, onComplete: () => resolve() }))
        track(animate(ropeLines, { y2: [ROPE_REST_LEN + from, ROPE_REST_LEN + to], duration, ease }))
      })

    async function runKeyframeCycle(
      trolleyEl: SVGGElement,
      cableEl: SVGGElement,
      pickupEl: SVGGElement,
      hookCargoEl: SVGGElement,
      truckCargoEl: SVGGElement,
      truckEl: SVGGElement,
      ledEl: SVGCircleElement,
      boomEl: SVGGElement,
    ) {
      while (!cancelled) {
        // RESET CYCLE POSITIONS
        pickupEl.style.opacity = '1'
        hookCargoEl.style.opacity = '0'
        truckCargoEl.style.opacity = '0'
        truckEl.style.transform = 'translateX(0px)'
        truckEl.style.opacity = '1'
        ledEl.setAttribute('fill', '#F59E0B')

        // KEYFRAME 1: Crane arm extends trolley over package
        setActiveStep(1)
        setStepStatus('1. Extending jib arm over pickup cargo...')
        await tween(trolleyEl, { translateX: [TROLLEY_CENTER, TROLLEY_PICKUP], duration: 1200, ease: 'easeInOutSine' })
        if (cancelled) return

        // KEYFRAME 2: Cable lowers, attaches to package, and retracts upward
        setActiveStep(2)
        setStepStatus('2. Cable lowering & engaging magnetic lock...')
        await tweenCable(cableEl, CABLE_UP, CABLE_DOWN, 1100, 'easeInOutQuad')
        if (cancelled) return

        // Lock onto package
        ledEl.setAttribute('fill', '#10B981')
        pickupEl.style.opacity = '0'
        hookCargoEl.style.opacity = '1'
        await tween(hookCargoEl, { scale: [0.9, 1], duration: 200, ease: 'easeOutQuad' })
        if (cancelled) return

        setStepStatus('2. Hoisting cargo upward...')
        await tweenCable(cableEl, CABLE_DOWN, CABLE_UP, 1000, 'easeOutQuad')
        if (cancelled) return

        // KEYFRAME 3: Crane arm rotates / traverses to align with parked transport truck
        setActiveStep(3)
        setStepStatus('3. Traversing crane arm to align with transport truck...')
        // Boom subtle flex tilt
        track(animate(boomEl, { rotate: [0, 1.2, 0], duration: 1800, ease: 'easeInOutQuad' }))
        await tween(trolleyEl, { translateX: [TROLLEY_PICKUP, TROLLEY_TRUCK], duration: 1800, ease: 'easeInOutCubic' })
        if (cancelled) return

        // KEYFRAME 4: Cable lowers package neatly onto the truck bed
        setActiveStep(4)
        setStepStatus('4. Lowering package neatly onto delivery truck bed...')
        await tweenCable(cableEl, CABLE_UP, CABLE_DOWN, 1100, 'easeInOutQuad')
        if (cancelled) return

        // Release onto truck bed
        ledEl.setAttribute('fill', '#F59E0B')
        hookCargoEl.style.opacity = '0'
        truckCargoEl.style.opacity = '1'
        await tween(truckCargoEl, { scale: [0.9, 1], duration: 200, ease: 'easeOutQuad' })
        if (cancelled) return

        // Retract empty cable upward
        await tweenCable(cableEl, CABLE_DOWN, CABLE_UP, 900, 'easeOutQuad')
        if (cancelled) return

        // KEYFRAME 5: Delivery Truck Dispatch & Return
        setActiveStep(5)
        setStepStatus('5. Cargo secured! Transport truck dispatching...')
        await tween(truckEl, { translateX: [0, 220], opacity: [1, 0], duration: 1600, ease: 'easeInQuad' })
        if (cancelled) return

        // Return trolley to center for smooth loop reset
        setStepStatus('Resetting crane positioning for next load...')
        await tween(trolleyEl, { translateX: [TROLLEY_TRUCK, TROLLEY_CENTER], duration: 1000, ease: 'easeInOutSine' })
        if (cancelled) return
      }
    }

    // Brief power-up pause before the crane starts its work cycle. The boom stays level
    // throughout — no intro tilt, since there's no starting rotation to snap to/from on load.
    const introTimer = window.setTimeout(() => {
      if (cancelled) return
      // Gentle idle float
      track(
        animate(rig, {
          translateY: [0, -3, 0],
          duration: 2600,
          ease: 'easeInOutSine',
          loop: true,
        }),
      )
      runKeyframeCycle(trolley, cable, pickupCargo, hookCargo, truckCargo, truck, led, boom)
    }, 400)

    return () => {
      cancelled = true
      window.clearTimeout(introTimer)
      liveAnimations.forEach((anim) => anim.pause?.())
    }
  }, [isPlaying])

  return (
    <div className="relative w-full h-[380px] sm:h-[440px] flex flex-col justify-between select-none">
      {/* Real-time Status Overlay Header */}


      {/* Main SVG Vector Canvas */}
      <svg
        ref={rigRef}
        viewBox="0 0 520 380"
        className="absolute inset-0 w-full h-full drop-shadow-[0_20px_30px_rgba(0,0,0,0.6)]"
      >
        <defs>
          {/* Yellow Crane Gradient */}
          <linearGradient id="yellowHazard" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5C500" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>

          {/* Steel Structure Gradient */}
          <linearGradient id="steelDarkGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>

          {/* Truck Glass */}
          <linearGradient id="windshield" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" opacity="0.9" />
            <stop offset="100%" stopColor="#0284C7" opacity="0.7" />
          </linearGradient>

          {/* Laser guide line */}
          <linearGradient id="laserBeamGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(6, 182, 212, 0.7)" />
            <stop offset="100%" stopColor="rgba(6, 182, 212, 0.0)" />
          </linearGradient>

          {/* Stripe Pattern */}
          <pattern id="mastStripe" width="8" height="8" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
            <rect width="4" height="8" fill="#0F172A" opacity="0.3" />
          </pattern>

          {/* Ground hazard tape pattern — same 45deg yellow/black bands as the .hazard-stripe CSS class */}
          <pattern id="groundHazardStripe" width="32" height="32" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
            <rect width="32" height="32" fill="#F5C500" />
            <rect x="16" width="16" height="32" fill="#0D0D0D" />
          </pattern>

          {/* Glow filter */}
          <filter id="lightGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Backdrop ground details */}
        <rect x="0" y="325" width="520" height="55" fill="#090D16" />
        <line x1="0" y1="325" x2="520" y2="325" stroke="#334155" strokeWidth="2" />

        {/* Ground hazard stripe bar (front edge of the platform) */}
        <rect x="0" y="368" width="520" height="12" fill="url(#groundHazardStripe)" stroke="#090D16" strokeWidth="3" />

        {/* Pickup Zone Base (Left - X: 110) */}
        <g transform="translate(75, 275)">
          <rect x="0" y="35" width="70" height="15" rx="3" fill="#1E293B" stroke="#475569" strokeWidth="1.5" />
          <rect x="5" y="46" width="60" height="4" fill="#F5C500" opacity="0.8" />
          <rect x="10" y="27" width="50" height="8" rx="2" fill="#78350F" />
        </g>

        {/* CARGO CONTAINER AT PICKUP SITE */}
        <g ref={pickupCargoRef} transform="translate(85, 255)">
          <rect
            x="0"
            y="0"
            width="50"
            height="45"
            rx="5"
            fill="#F5C500"
            stroke="#0F172A"
            strokeWidth="2"
            className="drop-shadow-md"
          />
          <rect x="5" y="6" width="40" height="6" fill="rgba(0,0,0,0.15)" rx="1.5" />
          <rect x="5" y="33" width="40" height="6" fill="rgba(0,0,0,0.15)" rx="1.5" />
          <text x="25" y="25" fill="#0F172A" fontSize="9" fontWeight="900" textAnchor="middle">
            LIFT-50
          </text>
        </g>

        {/* DELIVERY TRANSPORT TRUCK: outer g = ground-level position, inner g = animejs-animated x */}
        <g transform="translate(320, 233)">
          <g ref={truckRef}>
            {/* Ground shadow */}
            <ellipse cx="90" cy="92" rx="90" ry="6" fill="rgba(0,0,0,0.6)" />

            {/* Truck Underchassis */}
            <rect x="10" y="68" width="160" height="12" rx="2" fill="#1E293B" />

            {/* Truck Wheels */}
            {[-5, 30, 125, 155].map((wx, idx) => (
              <g key={idx} transform={`translate(${wx + 10}, 72)`}>
                <circle cx="10" cy="10" r="10" fill="#0F172A" stroke="#475569" strokeWidth="2" />
                <circle cx="10" cy="10" r="4" fill="#94A3B8" />
              </g>
            ))}

            {/* Flatbed Trailer Bed */}
            <rect x="0" y="58" width="120" height="10" rx="2" fill="#334155" stroke="#475569" strokeWidth="1" />
            <rect x="5" y="55" width="110" height="3" fill="#F59E0B" opacity="0.7" />

            {/* Semi-Truck Cab */}
            <path
              d="M 120 68 L 120 20 C 120 16, 124 12, 132 12 L 155 12 C 165 12, 175 22, 180 40 L 184 68 Z"
              fill="#0F172A"
              stroke="#F5C500"
              strokeWidth="2.5"
            />
            <path d="M 122 38 L 175 38 L 178 50 L 122 50 Z" fill="#F5C500" />
            {/* Driver Window */}
            <path d="M 136 18 L 155 18 C 160 18, 166 24, 170 32 L 136 32 Z" fill="url(#windshield)" />

            {/* Headlight */}
            <circle cx="182" cy="58" r="4" fill="#FDE047" filter="url(#lightGlow)" />

            {/* CARGO ON TRUCK BED (static offset lives on the wrapper so animejs's
                scale transform on truckCargoRef doesn't clobber the SVG transform attribute).
                x=25 matches the hook's drop point (trolley x 370 - half box width 25 - truck
                wrapper x 320 = 25) so the box doesn't jump sideways when it lands. */}
            <g transform="translate(25, 10)">
              <g ref={truckCargoRef} opacity="0" style={{ transformOrigin: '25px 22px' }}>
                <rect x="0" y="0" width="50" height="45" rx="5" fill="#F5C500" stroke="#0F172A" strokeWidth="2" />
                <rect x="5" y="6" width="40" height="6" fill="rgba(0,0,0,0.15)" rx="1.5" />
                <text x="25" y="25" fill="#0F172A" fontSize="9" fontWeight="900" textAnchor="middle">
                  LIFT-50
                </text>
                <line x1="12" y1="-2" x2="12" y2="47" stroke="#F59E0B" strokeWidth="2" />
                <line x1="38" y1="-2" x2="38" y2="47" stroke="#F59E0B" strokeWidth="2" />
              </g>
            </g>
          </g>
        </g>


        {/* TOWER CRANE MAIN STRUCTURE */}
        {/* Concrete Foundation Footing at X: 240 */}
        <g transform="translate(205, 300)">
          <rect x="0" y="0" width="70" height="15" rx="3" fill="#0F172A" stroke="#334155" strokeWidth="2" />
          <rect x="-10" y="12" width="90" height="10" rx="3" fill="#1E293B" />
        </g>

        {/* Vertical Tower Lattice Mast */}
        <g transform="translate(230, 70)">
          <rect x="0" y="0" width="20" height="235" rx="2" fill="url(#steelDarkGrad)" stroke="#F5C500" strokeWidth="2" />
          <rect x="0" y="0" width="20" height="235" fill="url(#mastStripe)" />

          {/* Internal Diagonal Cross Bracing */}
          {Array.from({ length: 11 }).map((_, i) => (
            <g key={i} transform={`translate(0, ${i * 21})`}>
              <line x1="0" y1="0" x2="20" y2="21" stroke="#F5C500" strokeWidth="1.2" opacity="0.6" />
              <line x1="20" y1="0" x2="0" y2="21" stroke="#F5C500" strokeWidth="1.2" opacity="0.6" />
            </g>
          ))}

          {/* Slewing Ring & Operator Cab */}
          <g transform="translate(-10, -15)">
            <circle cx="20" cy="12" r="14" fill="#0F172A" stroke="#F5C500" strokeWidth="2" />
            <rect x="10" y="2" width="20" height="18" rx="3" fill="#0284C7" stroke="#FFF" strokeWidth="1" />
            {/* Warning light beacon */}
            <circle cx="8" cy="-2" r="3.5" fill="#EF4444" filter="url(#lightGlow)" />
          </g>
        </g>

        {/* HORIZONTAL JIB BOOM ARM & TROLLEY (Pivot at X: 240, Y: 55) */}
        <g ref={boomRef} style={{ transformOrigin: '240px 55px' }}>
          {/* Main Jib Boom Girder (Extends from X: 60 to X: 440) */}
          <g transform="translate(60, 48)">
            <rect x="0" y="0" width="380" height="12" rx="2" fill="url(#yellowHazard)" stroke="#0F172A" strokeWidth="1.5" />
            {/* Counterweight Block on Left */}
            <rect x="5" y="-12" width="45" height="22" rx="3" fill="#0F172A" stroke="#64748B" strokeWidth="1.5" />
            <text x="27" y="2" fill="#94A3B8" fontSize="7" fontWeight="bold" textAnchor="middle">
              6.5T
            </text>

            {/* Pendant Cables */}
            <line x1="25" y1="-12" x2="180" y2="-30" stroke="#94A3B8" strokeWidth="1.5" />
            <line x1="180" y1="-30" x2="280" y2="0" stroke="#94A3B8" strokeWidth="1.5" />
            <line x1="180" y1="-30" x2="370" y2="0" stroke="#94A3B8" strokeWidth="1" />
          </g>

          {/* Tower Apex Point */}
          <polygon points="234,48 240,18 246,48" fill="#F5C500" stroke="#0F172A" strokeWidth="1.5" />

          {/* HOIST TROLLEY ASSEMBLY (Origin at X: 240, Y: 60) */}
          <g transform="translate(240, 60)">
            <g ref={trolleyRef}>
              {/* Trolley Frame */}
              <rect x="-16" y="-4" width="32" height="9" rx="2" fill="#0F172A" stroke="#F5C500" strokeWidth="1" />
              {/* Trolley Wheels */}
              <circle cx="-10" cy="-4" r="3" fill="#334155" />
              <circle cx="10" cy="-4" r="3" fill="#334155" />

              {/* DUAL STEEL HOIST CABLE: y1 pinned to the trolley pulley, y2 animated in tandem
                  with the hook's drop so the rope actually stretches/retracts instead of
                  staying permanently at full length */}
              <g ref={ropeRef}>
                <line x1="-7" y1="5" x2="-7" y2="40" stroke="#475569" strokeWidth="1.5" />
                <line x1="7" y1="5" x2="7" y2="40" stroke="#475569" strokeWidth="1.5" />
              </g>

              {/* HOIST HOOK ASSEMBLY (Y drop animated via translateY, kept in sync with the rope above) */}
              <g ref={cableRef}>
                <g transform="translate(0, 38)">
                  <rect x="-20" y="0" width="40" height="7" rx="1.5" fill="#F5C500" stroke="#0F172A" strokeWidth="1" />

                  {/* Magnetic Lock LED Indicator */}
                  <circle ref={ledRef} cx="0" cy="3.5" r="2.5" fill="#F59E0B" filter="url(#lightGlow)" />

                  {/* Heavy Duty Swivel Hook (CC0, svgrepo.com/svg/234366/hook), scaled from its
                      512x512 source viewBox down to this ~16-unit slot below the spreader bar */}
                  <g transform="translate(-8, 6) scale(0.03125)" fill="#E2E8F0">
                    <path
                      d="M359.161,74.064h-14.218V10.581C344.943,4.737,340.205,0,334.362,0H292.04c-5.843,0-10.581,4.737-10.581,10.581v63.484
                      h-50.918V10.581C230.541,4.737,225.803,0,219.96,0h-42.322c-5.843,0-10.581,4.737-10.581,10.581v63.484h-14.218
                      c-5.843,0-10.581,4.737-10.581,10.581v116.386c0,1.828,0.474,3.626,1.375,5.216l44.968,79.354
                      c1.878,3.315,5.395,5.364,9.205,5.364h5.29v31.742c0,5.844,4.738,10.581,10.581,10.581h10.347
                      c0.32,21.716,8.906,42.087,24.295,57.477l22.846,22.844c3.696,3.696,5.731,8.612,5.731,13.84v1.493
                      c0,10.793-8.781,19.574-19.574,19.574c-10.793,0-19.574-8.781-19.574-19.574v-14.284c0-17.502-14.239-31.742-31.742-31.742
                      c-17.502,0-31.742,14.239-31.742,31.742v14.284c0,45.798,37.26,83.058,83.058,83.058c45.798,0,83.058-37.26,83.058-83.058v-1.493
                      c0-22.186-8.639-43.044-24.326-58.731l-22.846-22.844c-3.398-3.398-5.371-7.831-5.67-12.587h10.784
                      c5.843,0,10.581-4.737,10.581-10.581v-31.742h5.29c3.811,0,7.327-2.049,9.205-5.364l44.967-79.354
                      c0.901-1.59,1.375-3.388,1.375-5.216V84.645C369.741,78.801,365.003,74.064,359.161,74.064z M302.621,21.161h21.161v52.903
                      h-21.161V21.161z M188.219,21.161h21.161v52.903h-21.161V21.161z M301.091,383.683c11.691,11.689,18.129,27.233,18.129,43.767
                      v1.493h-0.001c0,34.13-27.767,61.896-61.896,61.896c-34.13,0-61.896-27.767-61.896-61.896v-14.284
                      c0-5.834,4.746-10.581,10.581-10.581c5.834,0,10.581,4.746,10.581,10.581v14.284c0,22.462,18.274,40.735,40.735,40.735
                      c22.461,0,40.735-18.274,40.735-40.735v-1.493c0-10.882-4.237-21.111-11.93-28.804l-22.845-22.844
                      c-11.395-11.394-17.8-26.448-18.116-42.514h21.168c0.312,10.412,4.515,20.153,11.912,27.551L301.091,383.683z M287.742,312.127
                      h-63.484v-21.161h63.484V312.127z M348.58,198.242l-40.552,71.563H203.973l-40.553-71.563V95.225h185.16V198.242z"
                    />
                    <path
                      d="M256,203.047c20.419,0,37.032-16.613,37.032-37.032c0-20.419-16.613-37.032-37.032-37.032
                      c-20.419,0-37.032,16.613-37.032,37.032C218.968,186.434,235.582,203.047,256,203.047z M256,150.144
                      c8.751,0,15.871,7.12,15.871,15.871c0,8.751-7.12,15.871-15.871,15.871c-8.751,0-15.871-7.12-15.871-15.871
                      C240.129,157.264,247.249,150.144,256,150.144z"
                    />
                  </g>

                  {/* CARGO ATTACHED TO HOOK (static offset lives on the wrapper so animejs's
                      scale transform on hookCargoRef doesn't clobber the SVG transform attribute) */}
                  <g transform="translate(-25, 16)">
                    <g ref={hookCargoRef} opacity="0" style={{ transformOrigin: '25px 22px' }}>
                      <rect x="0" y="0" width="50" height="45" rx="5" fill="#F5C500" stroke="#0F172A" strokeWidth="2" />
                      <rect x="5" y="6" width="40" height="6" fill="rgba(0,0,0,0.15)" rx="1.5" />
                      <text x="25" y="25" fill="#0F172A" fontSize="9" fontWeight="900" textAnchor="middle">
                        LIFT-50
                      </text>
                      {/* Magnetic spreader chains */}
                      <line x1="8" y1="-9" x2="8" y2="0" stroke="#10B981" strokeWidth="1.5" />
                      <line x1="42" y1="-9" x2="42" y2="0" stroke="#10B981" strokeWidth="1.5" />
                    </g>
                  </g>
                </g>
              </g>
            </g>
          </g>
        </g>
      </svg>
    </div>
  )
}
