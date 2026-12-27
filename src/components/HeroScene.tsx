import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

export function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      const id = window.setTimeout(() => setFallback(true), 0)
      return () => window.clearTimeout(id)
    }

    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || window.innerHeight

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8))
    renderer.setSize(width, height)
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 100)
    camera.position.set(0, 0.1, 8.2)

    const heroGroup = new THREE.Group()
    heroGroup.position.set(1.6, 0.1, 0)
    scene.add(heroGroup)

    // Adjust placement on narrow viewports
    const positionCoreForViewport = (w: number) => {
      if (w < 1024) {
        heroGroup.position.set(0, 0.6, -1.2)
        heroGroup.scale.setScalar(0.76)
      } else {
        heroGroup.position.set(1.9, 0.1, 0)
        heroGroup.scale.setScalar(1)
      }
    }
    positionCoreForViewport(width)

    // Outer geometric wireframe icosahedron
    const icoGeo = new THREE.IcosahedronGeometry(1.95, 1)
    const icoMat = new THREE.MeshBasicMaterial({
      color: 0xb6ff00,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    })
    const icoMesh = new THREE.Mesh(icoGeo, icoMat)
    heroGroup.add(icoMesh)

    // Secondary counter-rotating geodesic shell
    const innerGeo = new THREE.OctahedronGeometry(1.12, 0)
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      wireframe: true,
      transparent: true,
      opacity: 0.48,
    })
    const innerMesh = new THREE.Mesh(innerGeo, innerMat)
    heroGroup.add(innerMesh)

    // Solid dark obsidian core for depth contrast
    const coreGeo = new THREE.IcosahedronGeometry(0.68, 1)
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x05070a,
      transparent: true,
      opacity: 0.9,
    })
    heroGroup.add(new THREE.Mesh(coreGeo, coreMat))

    // Glowing orbital rings
    const ring1Geo = new THREE.TorusGeometry(2.65, 0.012, 12, 120)
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0xb6ff00,
      transparent: true,
      opacity: 0.45,
    })
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat)
    ring1.rotation.x = Math.PI * 0.36
    ring1.rotation.y = Math.PI * 0.12
    heroGroup.add(ring1)

    const ring2Geo = new THREE.TorusGeometry(3.15, 0.008, 12, 120)
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0.32,
    })
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat)
    ring2.rotation.x = -Math.PI * 0.28
    ring2.rotation.y = Math.PI * 0.38
    heroGroup.add(ring2)

    // Floating node satellites around the core
    const satGeo = new THREE.SphereGeometry(0.055, 8, 8)
    const satLime = new THREE.MeshBasicMaterial({ color: 0xb6ff00 })
    const satCyan = new THREE.MeshBasicMaterial({ color: 0x00e5ff })
    const satPositions = [
      [2.65, 0, 0],
      [-2.65, 0, 0],
      [0, 3.15, 0],
      [0, -3.15, 0],
    ]
    satPositions.forEach(([x, y, z], idx) => {
      const mesh = new THREE.Mesh(satGeo, idx < 2 ? satLime : satCyan)
      mesh.position.set(x, y, z)
      if (idx < 2) ring1.add(mesh)
      else ring2.add(mesh)
    })

    // Background particle field
    const particleCount = 650
    const positions = new Float32Array(particleCount * 3)
    const colors = new Float32Array(particleCount * 3)
    const limeColor = new THREE.Color(0xb6ff00)
    const cyanColor = new THREE.Color(0x00e5ff)
    const whiteColor = new THREE.Color(0x9fb0c2)

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3
      const radius = 3.2 + Math.random() * 11
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[i3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i3 + 1] = (Math.random() - 0.5) * 9.5
      positions[i3 + 2] = -Math.abs(radius * Math.cos(phi)) * 0.65 + (Math.random() - 0.5) * 4

      const pick = Math.random()
      const c = pick < 0.22 ? limeColor : pick < 0.42 ? cyanColor : whiteColor
      colors[i3] = c.r
      colors[i3 + 1] = c.g
      colors[i3 + 2] = c.b
    }

    const particlesGeo = new THREE.BufferGeometry()
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    const particlesMat = new THREE.PointsMaterial({
      size: 0.036,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    const particles = new THREE.Points(particlesGeo, particlesMat)
    scene.add(particles)

    // Pointer tracking
    const targetMouse = { x: 0, y: 0 }
    const smoothMouse = { x: 0, y: 0 }
    let scrollOffset = 0

    const onMouseMove = (e: MouseEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1
      targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1
    }

    const onScroll = () => {
      scrollOffset = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.4)
    }

    const onResize = () => {
      if (!container) return
      const w = container.clientWidth || window.innerWidth
      const h = container.clientHeight || window.innerHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
      positionCoreForViewport(w)
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)

    let rafId = 0
    const clock = new THREE.Clock()

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime()

      if (!reducedMotion) {
        smoothMouse.x += (targetMouse.x - smoothMouse.x) * 0.045
        smoothMouse.y += (targetMouse.y - smoothMouse.y) * 0.045

        icoMesh.rotation.y = elapsed * 0.16 + smoothMouse.x * 0.35
        icoMesh.rotation.x = elapsed * 0.09 + smoothMouse.y * 0.25

        innerMesh.rotation.y = -elapsed * 0.32
        innerMesh.rotation.z = elapsed * 0.22

        ring1.rotation.z = elapsed * 0.22
        ring2.rotation.z = -elapsed * 0.16

        particles.rotation.y = elapsed * 0.018 + smoothMouse.x * 0.08
        particles.rotation.x = smoothMouse.y * 0.05

        heroGroup.rotation.y = smoothMouse.x * 0.22
        heroGroup.rotation.x = -smoothMouse.y * 0.16 + scrollOffset * 0.35
        heroGroup.position.y =
          (window.innerWidth < 1024 ? 0.6 : 0.1) + Math.sin(elapsed * 0.8) * 0.12 - scrollOffset * 0.8
      }

      renderer.render(scene, camera)
      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame)
      }
    }

    renderFrame()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      icoGeo.dispose()
      icoMat.dispose()
      innerGeo.dispose()
      innerMat.dispose()
      coreGeo.dispose()
      coreMat.dispose()
      ring1Geo.dispose()
      ring1Mat.dispose()
      ring2Geo.dispose()
      ring2Mat.dispose()
      satGeo.dispose()
      satLime.dispose()
      satCyan.dispose()
      particlesGeo.dispose()
      particlesMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute top-1/2 right-[12%] h-[360px] w-[360px] -translate-y-1/2 rounded-full border border-[#B6FF00]/20 bg-[radial-gradient(circle,rgba(182,255,0,0.08)_0%,rgba(0,229,255,0.05)_45%,transparent_70%)]" />
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-90"
    />
  )
}
