import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// A wireframe knot with an inner core and a drifting particle field.
// It follows the pointer, scales in on load and tumbles away as the hero scrolls out.
export default function HeroScene3D() {
  const mount = useRef(null)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    const el = mount.current
    if (!el) return undefined
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches

    // Weak devices get the lightweight CSS version instead of a heavy WebGL scene.
    const weak = (navigator.hardwareConcurrency || 8) <= 2 || (navigator.deviceMemory || 8) <= 2
    let renderer
    try {
      if (weak) throw new Error('low-end device')
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !coarse, powerPreference: 'high-performance' })
    } catch {
      setFallback(true)
      return undefined
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, coarse ? 1.5 : 2))
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 60)
    camera.position.z = 9
    const rig = new THREE.Group()
    scene.add(rig)

    const accent = new THREE.Color('#ff2e1f')
    const light = new THREE.Color('#ffd9d4')

    const knotMat = new THREE.MeshBasicMaterial({ color: accent, wireframe: true, transparent: true, opacity: 0.26 })
    const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.7, 0.46, coarse ? 110 : 200, coarse ? 12 : 18, 2, 3), knotMat)
    const coreMat = new THREE.MeshBasicMaterial({ color: light, wireframe: true, transparent: true, opacity: 0.85 })
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.85, 1), coreMat)
    rig.add(knot, core)

    const count = coarse ? 350 : 900
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      const r = 3.2 + Math.random() * 7
      const a = Math.random() * Math.PI * 2
      const b = Math.acos(2 * Math.random() - 1)
      positions[i * 3] = r * Math.sin(b) * Math.cos(a)
      positions[i * 3 + 1] = r * Math.sin(b) * Math.sin(a)
      positions[i * 3 + 2] = r * Math.cos(b)
    }
    const dotsGeo = new THREE.BufferGeometry()
    dotsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const dotsMat = new THREE.PointsMaterial({ color: accent, size: coarse ? 0.045 : 0.035, transparent: true, opacity: 0.75, depthWrite: false })
    const dots = new THREE.Points(dotsGeo, dotsMat)
    rig.add(dots)

    const base = { x: 3, y: 0.2, s: 1 }
    const state = { intro: reduce ? 1 : 0, scroll: 0 }
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }

    const resize = () => {
      const w = el.clientWidth || 1
      const h = el.clientHeight || 1
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      if (w / h > 1.1) Object.assign(base, { x: 4.2, y: -0.2, s: 0.78 })
      else Object.assign(base, { x: 0, y: 2.6, s: 0.72 })
    }

    const apply = () => {
      const s = base.s * state.intro * (1 - state.scroll * 0.25)
      rig.scale.setScalar(Math.max(s, 0.0001))
      rig.position.set(base.x, base.y + state.scroll * 1.2, -state.scroll * 5)
      rig.rotation.z = state.scroll * 1.1
      const fade = 1 - state.scroll
      knotMat.opacity = 0.26 * fade
      coreMat.opacity = 0.85 * fade
      dotsMat.opacity = 0.75 * fade
    }

    const clock = new THREE.Clock()
    const frame = () => {
      const dt = Math.min(clock.getDelta(), 0.05)
      pointer.x += (pointer.tx - pointer.x) * 0.06
      pointer.y += (pointer.ty - pointer.y) * 0.06
      knot.rotation.x += dt * 0.16
      knot.rotation.y += dt * 0.22
      core.rotation.x -= dt * 0.35
      core.rotation.y += dt * 0.3
      dots.rotation.y += dt * 0.025
      rig.rotation.y = pointer.x * 0.5
      rig.rotation.x = -pointer.y * 0.35
      apply()
      renderer.render(scene, camera)
    }

    resize()
    apply()
    renderer.render(scene, camera)
    requestAnimationFrame(() => el.classList.add('is-ready'))

    const onMove = (e) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1
    }
    const ro = new ResizeObserver(() => { resize(); apply(); if (reduce) renderer.render(scene, camera) })
    ro.observe(el)

    let intro
    let scrollTween
    let io
    let onVisibility
    if (!reduce) {
      if (!coarse) window.addEventListener('pointermove', onMove, { passive: true })
      intro = gsap.to(state, { intro: 1, duration: 1.8, delay: 0.3, ease: 'elastic.out(1, 0.65)' })
      scrollTween = gsap.to(state, {
        scroll: 1,
        ease: 'none',
        scrollTrigger: { trigger: el.closest('.hero') || el, start: 'top top', end: 'bottom top', scrub: true },
      })

      // Only draw while the hero is on screen and the tab is visible.
      let inView = true
      const update = () => renderer.setAnimationLoop(inView && !document.hidden ? frame : null)
      io = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; clock.getDelta(); update() })
      io.observe(el)
      onVisibility = () => { clock.getDelta(); update() }
      document.addEventListener('visibilitychange', onVisibility)
      update()
    }

    return () => {
      renderer.setAnimationLoop(null)
      window.removeEventListener('pointermove', onMove)
      if (onVisibility) document.removeEventListener('visibilitychange', onVisibility)
      io?.disconnect()
      ro.disconnect()
      intro?.kill()
      scrollTween?.scrollTrigger?.kill()
      scrollTween?.kill()
      knot.geometry.dispose()
      core.geometry.dispose()
      dotsGeo.dispose()
      knotMat.dispose()
      coreMat.dispose()
      dotsMat.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
    }
  }, [])

  if (fallback) {
    return <div className="hero-3d hero-3d-fallback is-ready" aria-hidden="true"><i /><i /><i /></div>
  }
  return <div className="hero-3d" ref={mount} aria-hidden="true" />
}
