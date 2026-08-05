import { useEffect, useRef } from 'react'
import * as THREE from 'three'

// Signature visual: a living "knowledge graph" of glowing nodes connected by
// pulsing synapse-lines, representing the AI teacher's ever-learning brain.
export default function NeuralGraph({ className = '' }) {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const width = mount.clientWidth
    const height = mount.clientHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100)
    camera.position.set(0, 0, 9)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mount.appendChild(renderer.domElement)

    const group = new THREE.Group()
    scene.add(group)

    // Nodes
    const NODE_COUNT = 34
    const nodePositions = []
    const nodeGeo = new THREE.SphereGeometry(0.055, 16, 16)
    const colors = [0x7b61ff, 0xff7a45, 0x2dd4bf, 0x9284ff]

    for (let i = 0; i < NODE_COUNT; i++) {
      const radius = 3.4
      const phi = Math.acos(-1 + (2 * i) / NODE_COUNT)
      const theta = Math.sqrt(NODE_COUNT * Math.PI) * phi
      const x = radius * Math.cos(theta) * Math.sin(phi) * (0.6 + Math.random() * 0.7)
      const y = radius * Math.sin(theta) * Math.sin(phi) * (0.6 + Math.random() * 0.7)
      const z = radius * Math.cos(phi) * (0.6 + Math.random() * 0.7)
      const pos = new THREE.Vector3(x, y, z)
      nodePositions.push(pos)

      const color = colors[i % colors.length]
      const mat = new THREE.MeshBasicMaterial({ color })
      const mesh = new THREE.Mesh(nodeGeo, mat)
      mesh.position.copy(pos)
      group.add(mesh)

      // soft glow halo
      const haloGeo = new THREE.SphereGeometry(0.14, 12, 12)
      const haloMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.12 })
      const halo = new THREE.Mesh(haloGeo, haloMat)
      halo.position.copy(pos)
      group.add(halo)
    }

    // Connections (synapses) - connect nearby nodes
    const lineMat = new THREE.LineBasicMaterial({ color: 0x9284ff, transparent: true, opacity: 0.18 })
    const linePositions = []
    for (let i = 0; i < nodePositions.length; i++) {
      for (let j = i + 1; j < nodePositions.length; j++) {
        if (nodePositions[i].distanceTo(nodePositions[j]) < 2.1) {
          linePositions.push(nodePositions[i].x, nodePositions[i].y, nodePositions[i].z)
          linePositions.push(nodePositions[j].x, nodePositions[j].y, nodePositions[j].z)
        }
      }
    }
    const lineGeo = new THREE.BufferGeometry()
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3))
    const lines = new THREE.LineSegments(lineGeo, lineMat)
    group.add(lines)

    // Traveling pulse particles along the graph (simple sprites moving toward camera-ish)
    const pulseGeo = new THREE.SphereGeometry(0.045, 8, 8)
    const pulses = []
    for (let i = 0; i < 8; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 })
      const mesh = new THREE.Mesh(pulseGeo, mat)
      const a = nodePositions[Math.floor(Math.random() * nodePositions.length)]
      const b = nodePositions[Math.floor(Math.random() * nodePositions.length)]
      mesh.userData = { a, b, t: Math.random(), speed: 0.002 + Math.random() * 0.004 }
      mesh.position.copy(a)
      group.add(mesh)
      pulses.push(mesh)
    }

    let mouseX = 0
    let mouseY = 0
    const handleMouse = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', handleMouse)

    let raf
    const clock = new THREE.Clock()
    const animate = () => {
      const t = clock.getElapsedTime()
      group.rotation.y = t * 0.06 + mouseX * 0.3
      group.rotation.x = mouseY * 0.15 + Math.sin(t * 0.1) * 0.05

      pulses.forEach((p) => {
        p.userData.t += p.userData.speed
        if (p.userData.t > 1) {
          p.userData.t = 0
          p.userData.a = nodePositions[Math.floor(Math.random() * nodePositions.length)]
          p.userData.b = nodePositions[Math.floor(Math.random() * nodePositions.length)]
        }
        p.position.lerpVectors(p.userData.a, p.userData.b, p.userData.t)
      })

      renderer.render(scene, camera)
      raf = requestAnimationFrame(animate)
    }
    animate()

    const handleResize = () => {
      const w = mount.clientWidth
      const h = mount.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handleMouse)
      renderer.dispose()
      nodeGeo.dispose()
      lineGeo.dispose()
      pulseGeo.dispose()
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={mountRef} className={className} />
}
