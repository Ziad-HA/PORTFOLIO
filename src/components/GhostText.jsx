import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

// Huge outlined text that slides sideways as its section scrolls past.
export default function GhostText({ children, from = 8, to = -28, className = '', trigger, manual = false }) {
  const ref = useRef(null)

  useGSAP(() => {
    if (manual) return undefined
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(ref.current, { xPercent: from }, {
        xPercent: to,
        ease: 'none',
        scrollTrigger: { trigger: trigger || ref.current.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    })
    return () => mm.revert()
  }, { scope: ref })

  return <div className={`ghost ${className}`} aria-hidden="true"><span ref={ref}>{children}</span></div>
}
