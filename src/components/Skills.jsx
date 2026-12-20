import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

const categories = ['All', 'Web Development', 'UI & UX', 'Tools']
const skills = [
  { name: 'React', level: 'Component-based UI', category: 'Web Development' },
  { name: 'JavaScript', level: 'ES6+', category: 'Web Development' },
  { name: 'Next.js', level: 'React framework', category: 'Web Development' },
  { name: 'HTML & CSS', level: 'Web fundamentals', category: 'Web Development' },
  { name: 'Tailwind CSS', level: 'Utility-first styling', category: 'Web Development' },
  { name: 'Responsive Design', level: 'Mobile-first layouts', category: 'Web Development' },
  { name: 'React Three Fiber', level: '3D web experiences', category: 'Web Development' },
  { name: 'Node.js', level: 'Server-side JavaScript', category: 'Web Development' },
  { name: 'Express', level: 'APIs and web services', category: 'Web Development' },
  { name: 'MongoDB', level: 'Document database', category: 'Web Development' },
  { name: 'UI Implementation', level: 'Design to code', category: 'UI & UX' },
  { name: 'Figma', level: 'Interface design tool', category: 'UI & UX' },
  { name: 'Git & GitHub', level: 'Version control', category: 'Tools' },
  { name: 'VS Code', level: 'Development environment', category: 'Tools' },
  { name: 'Vercel', level: 'Deployment', category: 'Tools' },
]

const services = [
  { number: '01', title: 'Business websites', copy: 'Responsive websites that explain what you offer and make it easy for customers to take the next step.' },
  { number: '02', title: 'Landing pages', copy: 'Focused pages for a product, service, campaign, or personal brand — built around a clear call to action.' },
  { number: '03', title: 'React interfaces', copy: 'Interactive web experiences with reusable components, thoughtful states, and clean navigation.' },
  { number: '04', title: 'UI development', copy: 'Turning an existing design or reference into a polished, responsive implementation.' },
]

export default function Skills() {
  const [active, setActive] = useState('All')
  const visible = active === 'All' ? skills : skills.filter((skill) => skill.category === active)

  return (
    <section id="skills" className="section skills">
      <div className="section-head">
        <p className="kicker">03 — EXPERTISE</p>
        <h2>WHAT I BRING<br /><span>TO THE BUILD.</span></h2>
        <p className="hint">A focused web development toolkit, with UI/UX as a supporting skill for building responsive, polished web experiences.</p>
      </div>

      <div className="skill-tabs" role="tablist" aria-label="Skill categories">
        {categories.map((category) => {
          const count = category === 'All' ? skills.length : skills.filter((skill) => skill.category === category).length
          return <button key={category} type="button" role="tab" aria-selected={active === category} className={active === category ? 'active' : undefined} onClick={() => setActive(category)}>{category}<span>{count}</span></button>
        })}
      </div>

      <motion.ul className="skill-grid" layout>
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((skill) => (
            <motion.li key={skill.name} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} whileHover={{ y: -5 }} transition={{ type: 'spring', stiffness: 260, damping: 24 }}>
              <i>{skill.category}</i><span>{skill.name}</span><em>{skill.level}</em>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <div className="services-heading"><p className="kicker">HOW I CAN HELP</p><h3>From first idea to finished interface.</h3></div>
      <div className="service-grid">
        {services.map((service, i) => (
          <motion.article key={service.number} className="service-card" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} whileHover={{ y: -5 }} viewport={{ once: true }} transition={{ delay: i * 0.07, type: 'spring', stiffness: 180, damping: 20 }}>
            <span className="service-number">{service.number}</span><h3>{service.title}</h3><p>{service.copy}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
