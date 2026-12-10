import { useEffect, useState } from 'react'

// Phone-only call to action that follows the visitor until they reach the contact section.
export default function FloatingCTA() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const contact = document.querySelector('#contact')
    let pastHero = false
    let atContact = false
    const update = () => setVisible(pastHero && !atContact)
    const onScroll = () => { pastHero = window.scrollY > 520; update() }
    const io = contact ? new IntersectionObserver(([entry]) => { atContact = entry.isIntersecting; update() }, { rootMargin: '0px 0px -20% 0px' }) : null
    io?.observe(contact)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => { window.removeEventListener('scroll', onScroll); io?.disconnect() }
  }, [])

  return (
    <a className={`floating-cta${visible ? ' is-visible' : ''}`} href="#contact" tabIndex={visible ? 0 : -1} aria-hidden={!visible}>
      Start a project <span aria-hidden="true">↗</span>
    </a>
  )
}
