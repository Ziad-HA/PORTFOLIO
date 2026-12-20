import { useRef } from 'react'
import { motion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { projects } from '../data/projects'
import { whatsappMessage, whatsappNumber } from '../data/contact'
import './HeroTunnel.css'

gsap.registerPlugin(useGSAP, ScrollTrigger)

// The preloader is still sliding away for ~0.9s, so the hero waits a beat and then plays in order.
const T = 0.7

// Tunnel lanes: where each project lives on the tunnel walls (x/y direction from centre).
const lanes = [
  { x: -1, y: -0.58 },
  { x: 1, y: -0.52 },
  { x: -1.06, y: 0.46 },
  { x: 1.06, y: 0.52 },
  { x: 0, y: -1.02 },
]
// Three rings of the five projects receding to the vanishing point.
const rings = [0, 0.34, 0.67]
const tunnelCards = rings.flatMap((ringDepth, ring) =>
  projects.map((project, i) => ({
    project,
    ring,
    lane: lanes[i],
    depth: (ringDepth + i * 0.055) % 1,
  })),
)

const clamp01 = (v) => Math.min(1, Math.max(0, v))
const smooth = (a, b, v) => {
  const t = clamp01((v - a) / (b - a))
  return t * t * (3 - 2 * t)
}

export default function Hero() {
  const root = useRef(null)

  useGSAP(() => {
    const cards = gsap.utils.toArray('.tunnel-card')
    const stage = root.current.querySelector('.tunnel-stage')

    // One depth model for every card: z 0 = vanishing point, z 1 = passing the camera.
    const render = (travel) => {
      cards.forEach((card, i) => {
        const { lane, depth } = tunnelCards[i]
        const z = (depth + travel) % 1
        const spread = 0.16 + z * 1.12
        const x = lane.x * spread * 52
        const y = lane.y * spread * 44
        const scale = 0.32 + z * z * 1.5
        const opacity = smooth(0, 0.14, z) * (1 - smooth(0.9, 1, z))
        card.style.transform =
          `translate(-50%, -50%) translate(${x}vw, ${y}vh) ` +
          `rotateY(${-lane.x * 34}deg) rotateX(${lane.y * 16}deg) scale(${scale})`
        card.style.opacity = opacity.toFixed(3)
        card.style.filter = `brightness(${(0.42 + z * 0.58).toFixed(3)})`
        card.style.zIndex = String(Math.round(z * 100))
      })
    }

    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: reduce)', () => {
      render(0.16)
    })

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const letters = gsap.utils.toArray('.hero-letter > span')
      gsap.from(letters, { yPercent: 125, skewX: -14, duration: 1.1, stagger: 0.09, delay: T + 0.15, ease: 'power4.out', clearProps: 'skewX' })
      gsap.fromTo(stage, { opacity: 0 }, { opacity: 1, duration: 1.4, delay: T, ease: 'power2.out' })

      // Scroll = travel through the tunnel; type recedes as you pass through.
      const state = { travel: 0 }
      render(0)
      gsap.to(state, {
        travel: 1.7,
        ease: 'none',
        onUpdate: () => render(state.travel),
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.4 },
      })
      gsap.to('.tunnel-copy', {
        scale: 0.9,
        opacity: 0.18,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: true },
      })
      gsap.to('.tunnel-vanish', {
        scale: 2.6,
        opacity: 0.9,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: true },
      })

      if (window.matchMedia('(pointer: fine)').matches) {
        // Mouse steers the vanishing point.
        const sx = gsap.quickTo(stage, 'x', { duration: 0.9, ease: 'power3' })
        const sy = gsap.quickTo(stage, 'y', { duration: 0.9, ease: 'power3' })
        const move = (e) => {
          sx((e.clientX / window.innerWidth - 0.5) * -34)
          sy((e.clientY / window.innerHeight - 0.5) * -22)
        }
        const leave = () => { sx(0); sy(0) }
        root.current.addEventListener('pointermove', move)
        root.current.addEventListener('pointerleave', leave)

        // Magnetic buttons.
        gsap.utils.toArray('.hero-actions a').forEach((btn) => {
          const x = gsap.quickTo(btn, 'x', { duration: 0.5, ease: 'power3' })
          const y = gsap.quickTo(btn, 'y', { duration: 0.5, ease: 'power3' })
          const btnMove = (e) => {
            const r = btn.getBoundingClientRect()
            x((e.clientX - (r.left + r.width / 2)) * 0.28)
            y((e.clientY - (r.top + r.height / 2)) * 0.4)
          }
          const btnLeave = () => { x(0); y(0) }
          btn.addEventListener('pointermove', btnMove)
          btn.addEventListener('pointerleave', btnLeave)
        })
      }
    })

    return () => mm.revert()
  }, { scope: root })

  return (
    <section id="top" className="hero hero-tunnel" ref={root}>
      <div className="tunnel-sticky">
        <div className="tunnel-stage" aria-hidden="true">
          {tunnelCards.map(({ project, ring }) => (
            <div className={`tunnel-card tunnel-ring-${ring}`} key={`${project.number}-${ring}`}>
              <img src={project.image} alt="" loading={ring === 0 ? 'eager' : 'lazy'} decoding="async" />
              <span className="tunnel-card-label"><b>{project.number}</b> {project.title.split(' — ')[0]}</span>
            </div>
          ))}
          <div className="tunnel-vanish" />
        </div>
        <div className="tunnel-shade" aria-hidden="true" />

        <div className="tunnel-copy">
          <motion.p className="tunnel-eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: T, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
            SELECTED WORK <b>01—05</b> / SCROLL THROUGH
          </motion.p>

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
        </div>

        <div className="hero-meta">
          <span className="pulse">OPEN TO SELECT PROJECTS</span>
          <a className="hero-scroll-cue" href="#work">SCROLL <i aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  )
}
