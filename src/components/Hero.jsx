import { useRef } from 'react'
import { motion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import HeroScene from './HeroScene'
import { projects } from '../data/projects'
import { whatsappMessage, whatsappNumber } from '../data/contact'
import './HeroModern.css'

gsap.registerPlugin(useGSAP, ScrollTrigger)

// The preloader is still sliding away for ~0.9s, so the hero waits a beat and then plays in order.
const T = 0.7

const tags = ['React', 'Next.js', 'Node.js', 'MongoDB']
// Floating worlds: three of the five projects, each card links into the work list.
const cards = [projects[0], projects[3], projects[1]]

export default function Hero() {
  const root = useRef(null)

  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const letters = gsap.utils.toArray('.hero-letter > span')

      gsap.from(letters, { yPercent: 125, skewX: -14, duration: 1.1, stagger: 0.09, delay: T + 0.15, ease: 'power4.out', clearProps: 'skewX' })
      gsap.from('.hero-stat-number', { textContent: 0, duration: 1.4, delay: T + 1.5, ease: 'power2.out', snap: { textContent: 1 }, onUpdate() { this.targets()[0].textContent = String(Math.round(this.targets()[0].textContent)).padStart(2, '0') } })

      // Scroll storytelling: type drifts apart, cards sink at different speeds.
      letters.forEach((letter, i) => {
        gsap.to(letter, {
          y: -(40 + i * 34),
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        })
      })
      gsap.utils.toArray('.hero-card').forEach((card, i) => {
        gsap.to(card, {
          y: 60 + i * 55,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        })
      })

      if (window.matchMedia('(pointer: fine)').matches) {
        // Cursor-reactive depth: the card stack tilts toward the pointer.
        const stack = root.current.querySelector('.hero-cards')
        if (stack) {
          const rx = gsap.quickTo(stack, 'rotationX', { duration: 0.7, ease: 'power3' })
          const ry = gsap.quickTo(stack, 'rotationY', { duration: 0.7, ease: 'power3' })
          const move = (e) => {
            ry((e.clientX / window.innerWidth - 0.5) * 14)
            rx((0.5 - e.clientY / window.innerHeight) * 10)
          }
          const leave = () => { rx(0); ry(0) }
          root.current.addEventListener('pointermove', move)
          root.current.addEventListener('pointerleave', leave)
        }
        // Magnetic buttons.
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
    <section id="top" className="hero hero-modern" ref={root}>
      <div className="hero-canvas">
        <HeroScene />
      </div>
      <div className="hero-vignette" />
      <div className="hero-red-glow" aria-hidden="true" />

      <div className="hero-content">
        <div className="hero-main">
          <motion.div className="hero-chat" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: T, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
            <span className="chat-q">what do you do?</span>
            <motion.span className="chat-a" initial={{ opacity: 0, scale: 0.8, y: 8 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: T + 0.45, type: 'spring', stiffness: 320, damping: 20 }}>
              No. I&rsquo;m in web design.
            </motion.span>
          </motion.div>

          <h1 className="hero-title" aria-label="Nobi, Web Developer">
            <span className="hero-name" aria-hidden="true">
              {'NOBI'.split('').map((letter, i) => (
                <span className="hero-letter" key={letter + i}>
                  <span style={{ '--i': i }}>{letter}</span>
                </span>
              ))}
              <span className="hero-dot" aria-hidden="true">.</span>
            </span>
            <motion.span className="hero-role-line" aria-hidden="true" initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: T + 0.75, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
              <span className="outline">WEB</span> DEVELOPER
            </motion.span>
          </h1>

          <motion.p className="lede" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: T + 0.95 }}>
            I build websites for brands and businesses — storefronts and interactive brand experiences with smooth motion and precise mobile sizing.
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

          <motion.p className="hero-stats" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: T + 1.8 }}>
            <b className="hero-stat-number">{String(projects.length).padStart(2, '0')}</b> SELECTED PROJECTS <i aria-hidden="true">/</i> ALEXANDRIA, EGYPT
          </motion.p>
        </div>

        <div className="hero-cards" aria-label="Selected project previews">
          {cards.map((project, i) => (
            <motion.a
              key={project.number}
              className={`hero-card hero-card-${i + 1}`}
              href="#work"
              aria-label={`${project.title} — see it in selected work`}
              initial={{ opacity: 0, y: 70 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: T + 0.85 + i * 0.16, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            >
              <img src={project.image} alt="" loading={i === 0 ? 'eager' : 'lazy'} />
              <span className="hero-card-label"><b>{project.number}</b> {project.title.split(' — ')[0]}</span>
            </motion.a>
          ))}
        </div>
      </div>

      <div className="hero-meta">
        <span className="pulse">OPEN TO SELECT PROJECTS</span>
        <a className="hero-scroll-cue" href="#work">SCROLL <i aria-hidden="true" /></a>
      </div>
    </section>
  )
}
