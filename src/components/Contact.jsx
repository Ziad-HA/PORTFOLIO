import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import gsap from 'gsap'
import GhostText from './GhostText'
import { projects } from '../data/projects'
import { whatsappMessage, whatsappNumber } from '../data/contact'

const TRAIL_QUERY = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

export default function Contact() {
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
  const footerRef = useRef(null)
  const trailRef = useRef(null)
  const trailState = useRef({ x: -999, y: -999, index: 0, enabled: false })

  useEffect(() => {
    const mq = window.matchMedia(TRAIL_QUERY)
    const update = () => { trailState.current.enabled = mq.matches }
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  // Cursor image trail over the giant footer wordmark (desktop pointer only).
  const onFooterPointerMove = (event) => {
    const state = trailState.current
    const layer = trailRef.current
    const footer = footerRef.current
    if (!state.enabled || !layer || !footer) return

    const dx = event.clientX - state.x
    const dy = event.clientY - state.y
    if (dx * dx + dy * dy < 90 * 90) return
    state.x = event.clientX
    state.y = event.clientY

    const rect = footer.getBoundingClientRect()
    const project = projects[state.index % projects.length]
    state.index += 1

    const img = document.createElement('img')
    img.src = project.image
    img.alt = ''
    img.className = 'trail-img'
    img.style.left = `${event.clientX - rect.left}px`
    img.style.top = `${event.clientY - rect.top}px`
    img.onerror = () => img.remove()
    layer.appendChild(img)
    while (layer.childElementCount > 14) layer.firstElementChild.remove()

    gsap.fromTo(img,
      { scale: 0.55, autoAlpha: 0, rotation: gsap.utils.random(-12, 12), xPercent: -50, yPercent: -50 },
      {
        scale: 1,
        autoAlpha: 1,
        duration: 0.45,
        ease: 'power3.out',
        onComplete: () => {
          gsap.to(img, {
            autoAlpha: 0,
            scale: 0.82,
            y: 34,
            duration: 0.7,
            delay: 0.5,
            ease: 'power2.in',
            onComplete: () => img.remove(),
          })
        },
      })
  }

  return (
    <section id="contact" className="section contact">
      <GhostText className="contact-ghost" from={-6} to={-36}>LET’S TALK — LET’S TALK —</GhostText>
      <motion.div className="contact-panel" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <p className="kicker">04 — HAVE A PROJECT IN MIND?</p>
        <h2>LET’S MAKE<br /><span>IT WORK.</span></h2>
        <p className="contact-intro">Tell me what you’re building, what you need, and when you want to launch. I’ll get back to you so we can discuss the right next step.</p>
        <div className="contact-row">
          {whatsappNumber && <a className="btn-primary" href={whatsappUrl} target="_blank" rel="noopener noreferrer">Start a WhatsApp chat</a>}
          <a className="btn-ghost" href="mailto:zh.nobii@gmail.com?subject=Website%20project%20inquiry">Send an email</a>
        </div>
        <div className="contact-socials">
          <a href="https://github.com/Ziad-HA/" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/z-nobii/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://instagram.com/zi4dddd" target="_blank" rel="noopener noreferrer">Instagram</a>
          <span>Alexandria, Egypt · Available for selected projects</span>
        </div>
      </motion.div>

      <footer className="site-footer" ref={footerRef} onPointerMove={onFooterPointerMove}>
        <p className="footer-kicker">NOBI — WEB DEVELOPER · ALEXANDRIA, EGYPT</p>
        <div className="footer-wordmark" aria-hidden="true">NOBI<span>.</span></div>
        <div className="footer-trail" ref={trailRef} aria-hidden="true" />
        <div className="footer-bar">
          <span>© {new Date().getFullYear()} NOBI — WEB DEVELOPER</span>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </footer>
    </section>
  )
}
