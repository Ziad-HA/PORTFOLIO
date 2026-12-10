import { useState } from 'react'
import FloatingCTA from './components/FloatingCTA'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ScrollProgress from './components/ScrollProgress'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'

export default function App() {
  const [revealed, setRevealed] = useState(false)
  const [loading, setLoading] = useState(true)

  return (
    <div className="app">
      <div className="noise" />
      {loading && <Preloader onReveal={() => { window.scrollTo(0, 0); setRevealed(true) }} onDone={() => setLoading(false)} />}
      {revealed && (
        <>
          <Cursor />
          <ScrollProgress />
          <Navbar />
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Contact />
          <FloatingCTA />
        </>
      )}
    </div>
  )
}
