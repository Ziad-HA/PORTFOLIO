import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { projects } from '../data/projects'
import GhostText from './GhostText'

gsap.registerPlugin(useGSAP, ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

const totalProjects = projects.length
const HOVER_QUERY = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

export default function Projects() {
  const root = useRef(null)
  const preview = useRef(null)
  const quick = useRef(null)
  const lastX = useRef(0)
  const [active, setActive] = useState(-1)
  const [open, setOpen] = useState(-1)
  const [canHover, setCanHover] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia(HOVER_QUERY)
    const update = () => setCanHover(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  // Rows rise in once; skipped entirely under reduced motion.
  useGSAP(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.hover-row', {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.hover-list', start: 'top 82%', once: true },
      })
    })
    return () => mm.revert()
  }, { scope: root })

  // Tilted preview that chases the cursor (desktop fine pointer only).
  useEffect(() => {
    if (!canHover || !preview.current) return undefined
    gsap.set(preview.current, { xPercent: -50, yPercent: -58, scale: 0.88, autoAlpha: 0 })
    quick.current = {
      x: gsap.quickTo(preview.current, 'x', { duration: 0.45, ease: 'power3' }),
      y: gsap.quickTo(preview.current, 'y', { duration: 0.45, ease: 'power3' }),
      rotation: gsap.quickTo(preview.current, 'rotation', { duration: 0.5, ease: 'power3' }),
    }
    return () => { quick.current = null }
  }, [canHover])

  useEffect(() => {
    if (!canHover || !preview.current) return
    gsap.to(preview.current, {
      autoAlpha: active >= 0 ? 1 : 0,
      scale: active >= 0 ? 1 : 0.88,
      duration: 0.35,
      ease: 'power3.out',
      overwrite: 'auto',
    })
  }, [active, canHover])

  const onPointerMove = (event) => {
    if (!canHover || !quick.current) return
    const tilt = gsap.utils.clamp(-10, 10, (event.clientX - lastX.current) * 0.45)
    lastX.current = event.clientX
    quick.current.x(event.clientX)
    quick.current.y(event.clientY)
    quick.current.rotation(tilt)
  }

  return (
    <section id="work" className="section work" ref={root}>
      <GhostText className="work-ghost" from={4} to={-42}>SELECTED WORK — SELECTED WORK —</GhostText>
      <div className="section-head">
        <p className="kicker">02 — SELECTED WORK</p>
        <h2>BUILT TO BE<br /><span>EXPERIENCED.</span></h2>
        <p className="hint">Selected brand, storefront, and interactive website work. Tap a project for the details.</p>
      </div>

      <ul
        className={`hover-list${active >= 0 ? ' has-active' : ''}`}
        onPointerMove={onPointerMove}
        onPointerLeave={() => setActive(-1)}
      >
        {projects.map((project, index) => {
          const [name, ...rest] = project.title.split(' — ')
          const isOpen = open === index
          return (
            <li
              key={project.number}
              className={`hover-row${active === index ? ' is-active' : ''}${isOpen ? ' is-open' : ''}`}
              onPointerEnter={() => { if (canHover) setActive(index) }}
            >
              <a
                className="row-thumb"
                href={project.live ?? project.repo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} live website`}
              >
                <img src={project.image} alt={project.alt} loading="lazy" decoding="async" /><span className="row-thumb-label">{project.number} — LIVE SITE ↗</span>
              </a>
              <div className="row-head">
                <button
                  type="button"
                  className="row-main"
                  aria-expanded={isOpen}
                  aria-controls={`project-panel-${project.number}`}
                  onClick={() => setOpen(isOpen ? -1 : index)}
                  onFocus={() => { if (canHover) setActive(index) }}
                >
                  <span className="row-num">{project.number}<span className="row-total"> / 0{totalProjects}</span></span>
                  <span className="row-title-wrap">
                    <span className="row-title">{name}</span>
                    {rest.length > 0 && <span className="row-sub">{rest.join(' — ')}</span>}
                  </span>
                  <span className="row-cat">{project.category}</span>
                  <span className="row-plus" aria-hidden="true">+</span>
                </button>
                <a
                  className="row-open"
                  href={project.live ?? project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} ${project.live ? 'live website' : 'source code'}`}
                >
                  ↗
                </a>
              </div>

              {isOpen && (
                <div className="row-panel" id={`project-panel-${project.number}`}>
                  <img
                    className="row-panel-img"
                    src={project.image}
                    alt={project.alt}
                    loading="lazy"
                    decoding="async"
                    width="1200"
                    height="760"
                    onError={(e) => { e.currentTarget.style.display = 'none' }}
                  />
                  <div className="row-panel-body">
                    <p className="row-panel-desc">{project.description}</p>
                    <div className="row-notes">
                      <div><h4>Focus</h4><p>{project.focus}</p></div>
                      <div><h4>Implementation</h4><p>{project.implementation}</p></div>
                      <div><h4>Key consideration</h4><p>{project.consideration}</p></div>
                    </div>
                    {project.highlights && (
                      <ul className="project-highlights">
                        {project.highlights.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    )}
                    <ul className="tags">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
                    <div className="project-links">
                      {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer">{project.liveLabel ?? 'LIVE DEMO'} ↗</a>}
                      {project.repo && <a href={project.repo} target="_blank" rel="noopener noreferrer">SOURCE CODE ↗</a>}
                    </div>
                  </div>
                </div>
              )}
            </li>
          )
        })}
      </ul>

      {canHover && (
        <div className="hover-preview" ref={preview} aria-hidden="true">
          {projects.map((project, index) => (
            <img
              key={project.number}
              src={project.image}
              alt=""
              loading="lazy"
              decoding="async"
              className={active === index ? 'is-shown' : undefined}
              onError={(e) => { e.currentTarget.style.display = 'none' }}
            />
          ))}
          <span className="hover-preview-label">
            {active >= 0 ? `${projects[active].number} — ${projects[active].title.split(' — ')[0]}` : ''}
          </span>
        </div>
      )}
    </section>
  )
}
