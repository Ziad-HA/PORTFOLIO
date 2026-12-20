import { useEffect, useState } from 'react'
import { motion } from 'motion/react'

const links = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#skills', label: 'Expertise' },
  { href: '#contact', label: 'Contact' },
]

// Floating pill nav: fixed bottom-center, persistent over the whole page.
export default function Navbar() {
  const [active, setActive] = useState('')

  useEffect(() => {
    const sections = links.map((link) => document.querySelector(link.href)).filter(Boolean)
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(`#${entry.target.id}`)
      })
    }, { rootMargin: '-42% 0px -52% 0px' })

    sections.forEach((section) => observer.observe(section))
    const hero = document.querySelector('#top')
    const heroObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setActive('')
    }, { rootMargin: '-42% 0px -52% 0px' })
    if (hero) heroObserver.observe(hero)

    return () => {
      observer.disconnect()
      heroObserver.disconnect()
    }
  }, [])

  return (
    <motion.header
      className="nav nav-pill"
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
    >
      <a className="nav-logo" href="#top" aria-label="Nobi — back to top">
        NOBI<span className="nav-logo-rest"> / PORTFOLIO</span>
      </a>
      <nav id="main-nav" aria-label="Main navigation">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={active === link.href ? 'active' : undefined}
            aria-current={active === link.href ? 'location' : undefined}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </motion.header>
  )
}
