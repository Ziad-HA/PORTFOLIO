import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)

// A wobbly circle drawn as a single closed path.
const blob = (() => {
  const points = 160
  let d = ''
  for (let i = 0; i <= points; i += 1) {
    const a = (i / points) * Math.PI * 2
    const r = 92 + 5 * Math.sin(a * 11)
    d += `${i ? 'L' : 'M'}${(110 + r * Math.cos(a)).toFixed(2)} ${(110 + r * Math.sin(a)).toFixed(2)} `
  }
  return `${d}Z`
})()

export default function Preloader({ onReveal, onDone }) {
  const root = useRef(null)

  useGSAP(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const html = document.documentElement
    html.classList.add('is-loading')
    const finish = () => html.classList.remove('is-loading')

    if (reduce) {
      onReveal()
      finish()
      onDone()
      return undefined
    }

    const counter = { value: 0 }
    const count = root.current.querySelector('.preloader-count')
    const path = root.current.querySelector('.preloader-blob path')
    const length = path.getTotalLength()
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length })

    const tl = gsap.timeline({ onComplete: () => { finish(); onDone() } })
    tl.to(path, { strokeDashoffset: 0, duration: 1.9, ease: 'power2.inOut' }, 0)
      .to(counter, { value: 100, duration: 1.9, ease: 'power2.inOut', onUpdate: () => { count.textContent = String(Math.round(counter.value)).padStart(3, '0') } }, 0)
      .from('.preloader-name span', { yPercent: 110, stagger: 0.08, duration: 0.7, ease: 'power4.out' }, 0.3)
      .to('.preloader-blob', { rotation: 90, transformOrigin: '50% 50%', duration: 2.4, ease: 'none' }, 0)
      .add(onReveal, '>-0.05')
      .to('.preloader-center', { scale: 1.15, opacity: 0, duration: 0.5, ease: 'power2.in' }, '<')
      .to(root.current, { yPercent: -100, duration: 0.95, ease: 'power4.inOut' }, '<0.1')
    return () => { finish() }
  }, { scope: root })

  return (
    <div className="preloader" ref={root} aria-hidden="true">
      <div className="preloader-center">
        <svg className="preloader-blob" viewBox="0 0 220 220"><path d={blob} fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
        <p className="preloader-name">{'NOBI'.split('').map((l, i) => <span key={l + i}>{l}</span>)}</p>
      </div>
      <span className="preloader-count">000</span>
      <span className="preloader-label">PORTFOLIO / LOADING</span>
    </div>
  )
}
