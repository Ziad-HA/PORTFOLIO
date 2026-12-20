import { motion } from 'motion/react'

const principles = [
  { n:'01', title:'Design-aware', copy:'Layout, type and motion are part of the build — not decoration added at the end.' },
  { n:'02', title:'React-focused', copy:'Reusable components, clear states and navigation that stays understandable.' },
  { n:'03', title:'End-to-end delivery', copy:'From first structure to responsive polish and deployment on Vercel.' },
]
const fade={initial:{opacity:0,y:28},whileInView:{opacity:1,y:0},viewport:{once:true,amount:.25},transition:{duration:.65,ease:[.22,1,.36,1]}}
export default function About(){
 return <section id="about" className="section about below-about">
  <div className="about-layout">
   <motion.div className="about-sticky" {...fade}>
    <p className="kicker">01 — ABOUT</p>
    <h2 className="about-title">DESIGN<br/>MINDED.<span>DEVELOPMENT<br/>LED.</span></h2>
    <p className="about-location">ALEXANDRIA, EGYPT<br/>WEB DEVELOPER</p>
   </motion.div>
   <div className="about-story">
    <motion.p className="about-manifesto" {...fade}>I’m <em>Nobi</em>. I build responsive, interactive websites with React and Next.js — with Node.js, Express and MongoDB when a project needs them.</motion.p>
    <div className="principle-list">
     {principles.map((p,i)=><motion.article className="principle-card" key={p.n} {...fade} transition={{...fade.transition,delay:i*.08}} whileHover={{x:8}}>
       <span>{p.n}</span><div><h3>{p.title}</h3><p>{p.copy}</p></div><b aria-hidden="true">↗</b>
     </motion.article>)}
    </div>
   </div>
  </div>
  <div className="about-marquee" aria-hidden="true"><div>REACT — NEXT.JS — MOTION — UI/UX — RESPONSIVE — REACT — NEXT.JS — MOTION — UI/UX — RESPONSIVE —&nbsp;</div></div>
 </section>
}
