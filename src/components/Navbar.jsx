import { useEffect, useState } from 'react'
import { motion } from 'motion/react'

const links = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#skills', label: 'Expertise' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)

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
    <motion.header className={`nav${open ? ' is-open' : ''}`} initial={{ opacity: 0, y: -25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
      <a className="nav-logo" href="#top" aria-label="Nobi — back to top">
        NOBI<span> / </span>PORTFOLIO
      </a>
      <button className="nav-toggle" type="button" aria-expanded={open} aria-controls="main-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen((v) => !v)}><i /><i /><i /></button>
      <nav id="main-nav" aria-label="Main navigation">
        {links.map((link, index) => (
          <motion.a key={link.href} href={link.href} onClick={() => setOpen(false)} className={active === link.href ? 'active' : undefined} aria-current={active === link.href ? 'location' : undefined} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + index * 0.1 }}>
            {link.label}
          </motion.a>
        ))}
      </nav>
    </motion.header>
  )
}