import { lazy, Suspense, useRef } from 'react'
import { motion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import HeroScene from './HeroScene'
import GhostText from './GhostText'
import CodeTerminal from './CodeTerminal'
import { projects } from '../data/projects'
import { whatsappMessage, whatsappNumber } from '../data/contact'
import './HeroMotion.css'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const HeroScene3D = lazy(() => import('./HeroScene3D'))

// The preloader is still sliding away for ~0.9s, so the hero waits a beat and then plays in order.
const T = 0.7

const tags = ['React', 'Next.js', 'Node.js', 'MongoDB']
const symbols = ['</>', '{ }', '=>', '( )', ';', '[ ]', '//', '&&']

export default function Hero() {
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const letters = gsap.utils.toArray('.hero-letter > span')

      // Letters rise in with a slight skew, then the role line follows.
      gsap.from(letters, { yPercent: 125, skewX: -14, duration: 1.1, stagger: 0.09, delay: T + 0.1, ease: 'power4.out', clearProps: 'skewX' })
      gsap.from('.hero-stat-number', { textContent: 0, duration: 1.4, delay: T + 1.5, ease: 'power2.out', snap: { textContent: 1 }, onUpdate() { this.targets()[0].textContent = String(Math.round(this.targets()[0].textContent)).padStart(2, '0') } })

      // As the hero scrolls away each letter drifts at its own pace.
      letters.forEach((letter, i) => {
        gsap.to(letter, {
          y: -(50 + i * 38),
          skewX: (i % 2 ? 1 : -1) * 8,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        })
      })
      gsap.to('.hero-role-line', { y: -70, opacity: 0.15, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: '70% top', scrub: true } })

      // Magnetic buttons on devices with a real pointer.
      if (window.matchMedia('(pointer: fine)').matches) {
        gsap.utils.toArray('.hero-actions a').forEach((btn) => {
          const x = gsap.quickTo(btn, 'x', { duration: 0.5, ease: 'power3' })
          const y = gsap.quickTo(btn, 'y', { duration: 0.5, ease: 'power3' })
          const move = (e) => {
            const r = btn.getBoundingClientRect()
            x((e.clientX - (r.left + r.width / 2)) * 0.28)
            y((e.clientY - (r.top + r.height / 2)) * 0.4)
          }
          const leave = () => { x(0); y(0) }
          btn.addEventListener('pointermove', move)
          btn.addEventListener('pointerleave', leave)
        })
      }
    })

    return () => mm.revert()
  }, { scope: root })

  return (
    <section id="top" className="hero" ref={root}>
      <div className="hero-canvas">
        <HeroScene />
        <Suspense fallback={null}><HeroScene3D /></Suspense>
      </div>
      <div className="hero-vignette" />
      <GhostText className="hero-ghost" from={-4} to={-34}>PORTFOLIO — PORTFOLIO —</GhostText>
      <div className="hero-symbols" aria-hidden="true">
        {symbols.map((symbol) => <span key={symbol}>{symbol}</span>)}
      </div>

      <div className="hero-content">
        <div className="hero-headline">
          <motion.p className="eyebrow" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: T }}>
            WEB DEVELOPER · REACT & NEXT.JS
          </motion.p>

          <h1 className="hero-title" aria-label="Nobi, Web Developer">
            <span className="hero-name" aria-hidden="true">
              {'NOBI'.split('').map((letter, i) => (
                <span className="hero-letter" key={letter + i}>
                  <span style={{ '--i': i }}>{letter}</span>
                </span>
              ))}
            </span>
            <motion.span className="hero-role-line" aria-hidden="true" initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: T + 0.7, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
              <span className="outline">Web</span> Developer
              <motion.i className="hero-underline" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: T + 1.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }} />
            </motion.span>
          </h1>
        </div>

        <div className="hero-copy">
          <motion.p className="lede" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: T + 0.95 }}>
            I build websites for brands and businesses — from commercial invitation platforms to storefronts — with thoughtful UI, smooth interactions, and reliable code.
          </motion.p>

          <motion.div className="hero-actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: T + 1.15 }}>
            <a className="btn-primary" href="#work">Explore my work <span className="btn-arrow" aria-hidden="true">↗</span></a>
            <a className="btn-ghost" href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
          </motion.div>
          <ul className="hero-proof" aria-label="Core focus">
            {tags.map((tag, i) => (
              <motion.li key={tag} initial={{ opacity: 0, scale: 0.6, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: T + 1.35 + i * 0.1, type: 'spring', stiffness: 260, damping: 18 }}>
                <span style={{ '--i': i }}>{tag}</span>
              </motion.li>
            ))}
          </ul>
          <motion.p className="hero-stats" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: T + 1.8 }}><b className="hero-stat-number">{String(projects.length).padStart(2, '0')}</b> SELECTED PROJECTS <i aria-hidden="true">/</i> ALEXANDRIA, EGYPT</motion.p>
        </div>

        <motion.div className="hero-terminal" initial={{ opacity: 0, y: 60, scale: 0.94 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
          <div className="terminal-header">
            <div className="terminal-dots"><span className="dot red" /><span className="dot yellow" /><span className="dot green" /></div>
            <div className="terminal-title">nobi.profile.ts</div>
            <span className="terminal-badge">AVAILABLE</span>
          </div>
          <CodeTerminal />
          <div className="terminal-footer"><span className="terminal-status-dot" /><span>Thoughtful interfaces. Built for real screens.</span></div>
        </motion.div>
      </div>

      <div className="hero-meta"><span className="pulse">OPEN TO SELECT PROJECTS</span><a href="#about">SCROLL TO EXPLORE ↓</a></div>
    </section>
  )
}
