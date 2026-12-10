import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { projects } from '../data/projects'
import GhostText from './GhostText'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const totalProjects = projects.length

export default function Projects() {
  const root = useRef(null)

  useGSAP(() => {
    const section = root.current
    const mm = gsap.matchMedia()

    // Desktop: pin the section and slide the cards sideways, bending each one away from the centre.
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const pin = section.querySelector('.work-pin')
      const track = section.querySelector('.project-grid')
      const ghost = section.querySelector('.ghost span')
      const cards = gsap.utils.toArray('.project-card', track)
      section.classList.add('work-gallery')

      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth)
      const bend = () => {
        const half = window.innerWidth / 2
        cards.forEach((card) => {
          const rect = card.getBoundingClientRect()
          const d = gsap.utils.clamp(-1.4, 1.4, (rect.left + rect.width / 2 - half) / half)
          gsap.set(card, {
            transformPerspective: 1300,
            rotationY: -d * 26,
            scale: 1 - Math.min(Math.abs(d), 1) * 0.1,
            opacity: 1 - Math.min(Math.abs(d), 1.4) * 0.22,
          })
        })
      }

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: pin,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: bend,
          onRefresh: bend,
        },
      })
      tl.to(track, { x: () => -distance() }, 0)
      if (ghost) tl.fromTo(ghost, { xPercent: 4 }, { xPercent: -42 }, 0)
      bend()

      return () => {
        section.classList.remove('work-gallery')
        gsap.set(cards, { clearProps: 'all' })
      }
    })

    // Phones and reduced motion: normal grid, cards fade up once.
    mm.add('(max-width: 899px), (prefers-reduced-motion: reduce)', () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduce) return undefined
      gsap.set('.project-card', { opacity: 0, y: 40 })
      ScrollTrigger.batch('.project-card', {
        start: 'top 90%',
        once: true,
        onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.12, overwrite: true }),
      })
      return undefined
    })

    return () => mm.revert()
  }, { scope: root })

  return (
    <section id="work" className="section work" ref={root}>
      <div className="work-pin">
        <GhostText manual className="work-ghost">SELECTED WORK — SELECTED WORK —</GhostText>
        <div className="section-head">
          <p className="kicker">02 — SELECTED WORK</p>
          <h2>BUILT TO BE<br /><span>EXPERIENCED.</span></h2>
          <p className="hint">A selection of frontend projects exploring e-commerce and brand experiences.</p>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article key={project.number} className="project-card featured-project">
              <a className="project-media" href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} live website`}>
                <img src={project.image} alt={project.alt} loading="lazy" decoding="async" width="1200" height="760" onError={(e) => { e.currentTarget.style.display = 'none' }} />
                <div className="project-image-overlay"><span>{project.number} / SELECTED WORK</span><span>VIEW LIVE</span></div>
                <div className="project-scan" />
              </a>

              <div className="project-body">
                <div className="project-top"><span>{project.category}</span><span>{project.number} / 0{totalProjects}</span></div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <details className="project-details">
                  <summary>Project notes <span aria-hidden="true">＋</span></summary>
                  <div className="project-details-content">
                    <div><h4>Focus</h4><p>{project.focus}</p></div>
                    <div><h4>Implementation</h4><p>{project.implementation}</p></div>
                    <div><h4>Key consideration</h4><p>{project.consideration}</p></div>
                    {project.highlights && <ul className="project-highlights">{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul>}
                  </div>
                </details>

                <ul className="tags">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
                <div className="project-links">
                  <a href={project.live} target="_blank" rel="noopener noreferrer">{project.liveLabel ?? 'LIVE DEMO'}</a>
                  <a href={project.repo} target="_blank" rel="noopener noreferrer">SOURCE CODE</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
