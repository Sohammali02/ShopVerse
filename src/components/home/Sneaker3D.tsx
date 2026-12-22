import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useReducedMotion } from 'framer-motion'
import * as THREE from 'three'

// Turns a 2D side outline into a rounded 3D slab
function Slab({ draw, depth, color }: { draw: (s: THREE.Shape) => void; depth: number; color: string }) {
  const geometry = useMemo(() => {
    const shape = new THREE.Shape()
    draw(shape)
    const g = new THREE.ExtrudeGeometry(shape, { depth, bevelThickness: 0.18, bevelSize: 0.1, bevelSegments: 8, curveSegments: 32 })
    g.translate(0, 0, -depth / 2)
    return g
  }, [draw, depth])
  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial color={color} roughness={0.35} metalness={0.25} />
    </mesh>
  )
}

const sole = (s: THREE.Shape) => {
  s.moveTo(-2, -0.7)
  s.lineTo(1.5, -0.7)
  s.quadraticCurveTo(2.3, -0.65, 2.3, -0.25)
  s.lineTo(-2.05, -0.25)
  s.closePath()
}
const upper = (s: THREE.Shape) => {
  s.moveTo(-1.95, -0.15)
  s.lineTo(2.1, -0.15)
  s.quadraticCurveTo(2, 0.35, 1, 0.45)
  s.lineTo(-0.2, 1.05)
  s.quadraticCurveTo(-0.7, 0.55, -1.2, 0.85)
  s.lineTo(-1.8, 1.05)
  s.quadraticCurveTo(-2.15, 0.4, -1.95, -0.15)
}
const stripe = (s: THREE.Shape) => {
  s.moveTo(-1.5, 0)
  s.quadraticCurveTo(0, 0.05, 1.5, 0.3)
  s.quadraticCurveTo(-0.2, 0.45, -1.5, 0)
}

function Shoe() {
  const ref = useRef<THREE.Group>(null)
  const reduce = useReducedMotion()
  useFrame(({ clock, pointer }) => {
    const group = ref.current
    if (!group || reduce) return
    const t = clock.elapsedTime
    group.position.y = Math.sin(t) * 0.12
    group.rotation.y = -0.45 + Math.sin(t * 0.4) * 0.25 + pointer.x * 0.35
  })
  return (
    <group ref={ref} rotation={[0.1, -0.45, 0.12]}>
      <Slab draw={sole} depth={1.15} color="#f8fafc" />
      <Slab draw={upper} depth={0.9} color="#4c3d8f" />
      <Slab draw={stripe} depth={1.22} color="#38bdf8" />
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[0.05 + i * 0.26, 1.05 - i * 0.14, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <capsuleGeometry args={[0.05, 0.8, 4, 8]} />
          <meshStandardMaterial color="#a78bfa" />
        </mesh>
      ))}
    </group>
  )
}

export default function Sneaker3D() {
  return (
    <Canvas camera={{ position: [0, 0.3, 7], fov: 42 }} dpr={[1, 1.5]} aria-label="Floating 3D sneaker" role="img">
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 4, 5]} intensity={2} />
      <pointLight position={[-4, 1, 2]} color="#a78bfa" intensity={30} />
      <pointLight position={[4, -2, 2]} color="#38bdf8" intensity={30} />
      {/* Shrinks the shoe on narrow screens */}
      <Responsive />
    </Canvas>
  )
}

function Responsive() {
  const ref = useRef<THREE.Group>(null)
  useFrame(({ viewport }) => ref.current?.scale.setScalar(Math.min(1, viewport.width / 5.6)))
  return <group ref={ref}><Shoe /></group>
}
