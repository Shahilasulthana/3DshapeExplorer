import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

/**
 * Animated tiered water fountain at the heart of the Central Plaza.
 * Uses lightweight spheres looping vertically for sparkling water arcs.
 */
function CentralFountain() {
  const dropletsRef = useRef(null)
  const waterSurfaceRef = useRef(null)

  const dropletAngles = [0, 1, 2, 3, 4, 5, 6, 7]

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (waterSurfaceRef.current) {
      waterSurfaceRef.current.position.y = 0.43 + Math.sin(t * 2.8) * 0.015
    }
    if (dropletsRef.current) {
      dropletsRef.current.children.forEach((child, idx) => {
        const phase = (t * 1.45 + idx * 0.125) % 1
        const angle = (idx / dropletAngles.length) * Math.PI * 2 + t * 0.25
        const r = 0.18 + phase * 0.92
        const y = 1.65 + Math.sin(phase * Math.PI) * 0.55 - phase * 1.15
        child.position.set(Math.cos(angle) * r, y, Math.sin(angle) * r)
        const s = 0.8 + Math.sin(phase * Math.PI) * 0.45
        child.scale.setScalar(s)
      })
    }
  })

  return (
    <group position={[0, 0, 0]}>
      {/* Outer sculpted stone basin rim */}
      <mesh position={[0, 0.28, 0]} castShadow receiveShadow userData={{ solid: true }}>
        <cylinderGeometry args={[1.6, 1.72, 0.56, 28]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.72} />
      </mesh>
      <mesh position={[0, 0.54, 0]} rotation={[Math.PI / 2, 0, 0]} receiveShadow>
        <torusGeometry args={[1.56, 0.12, 10, 32]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.55} />
      </mesh>

      {/* Shimmering turquoise basin water */}
      <mesh
        ref={waterSurfaceRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.43, 0]}
      >
        <circleGeometry args={[1.48, 28]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#0284c7"
          emissiveIntensity={0.22}
          roughness={0.18}
          metalness={0.15}
        />
      </mesh>

      {/* Center pedestal */}
      <mesh position={[0, 0.95, 0]} castShadow userData={{ solid: true }}>
        <cylinderGeometry args={[0.24, 0.34, 1.15, 16]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.65} />
      </mesh>

      {/* Upper bowl */}
      <mesh position={[0, 1.48, 0]} castShadow>
        <cylinderGeometry args={[0.68, 0.28, 0.26, 20]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.55} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 1.62, 0]}>
        <circleGeometry args={[0.62, 20]} />
        <meshStandardMaterial color="#7dd3fc" emissive="#38bdf8" emissiveIntensity={0.28} roughness={0.15} />
      </mesh>

      {/* Sparkly finial top */}
      <mesh position={[0, 1.75, 0]} castShadow>
        <sphereGeometry args={[0.16, 12, 12]} />
        <meshStandardMaterial color="#facc15" emissive="#f59e0b" emissiveIntensity={0.35} roughness={0.25} />
      </mesh>

      {/* Looping water fountain spray arcs */}
      <group ref={dropletsRef}>
        {dropletAngles.map((idx) => (
          <mesh key={idx}>
            <sphereGeometry args={[0.075, 8, 8]} />
            <meshBasicMaterial color="#e0f2fe" transparent opacity={0.9} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

function LampPost({ position }) {
  const glowRef = useRef(null)

  useFrame((state) => {
    if (glowRef.current) {
      glowRef.current.emissiveIntensity = 0.78 + Math.sin(state.clock.elapsedTime * 2.1 + position[0]) * 0.14
    }
  })

  return (
    <group position={position}>
      {/* Base */}
      <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.14, 0.22, 0.36, 10]} />
        <meshStandardMaterial color="#334155" roughness={0.55} metalness={0.45} />
      </mesh>
      {/* Pole */}
      <mesh position={[0, 1.6, 0]} castShadow>
        <cylinderGeometry args={[0.055, 0.075, 2.75, 10]} />
        <meshStandardMaterial color="#475569" roughness={0.5} metalness={0.45} />
      </mesh>
      {/* Lantern cap */}
      <mesh position={[0, 3.22, 0]} castShadow>
        <coneGeometry args={[0.24, 0.18, 8]} />
        <meshStandardMaterial color="#1e293b" roughness={0.45} metalness={0.4} />
      </mesh>
      {/* Warm glowing glass orb */}
      <mesh position={[0, 3.0, 0]}>
        <sphereGeometry args={[0.18, 12, 10]} />
        <meshStandardMaterial
          ref={glowRef}
          color="#fffbeb"
          emissive="#fde047"
          emissiveIntensity={0.8}
          roughness={0.2}
        />
      </mesh>
    </group>
  )
}

function BushCluster({ position, scale = 1, color = '#22c55e', flowerColor = null }) {
  return (
    <group position={position} scale={[scale, scale, scale]}>
      <mesh position={[0, 0.38, 0]} castShadow receiveShadow>
        <sphereGeometry args={[0.52, 12, 10]} />
        <meshStandardMaterial color={color} roughness={0.86} />
      </mesh>
      <mesh position={[0.42, 0.28, 0.14]} castShadow>
        <sphereGeometry args={[0.38, 10, 8]} />
        <meshStandardMaterial color="#16a34a" roughness={0.86} />
      </mesh>
      <mesh position={[-0.38, 0.3, -0.12]} castShadow>
        <sphereGeometry args={[0.4, 10, 8]} />
        <meshStandardMaterial color="#4ade80" roughness={0.86} />
      </mesh>
      {flowerColor && (
        <>
          <mesh position={[0.15, 0.72, 0.22]}>
            <sphereGeometry args={[0.09, 8, 8]} />
            <meshStandardMaterial color={flowerColor} roughness={0.55} />
          </mesh>
          <mesh position={[-0.22, 0.62, 0.28]}>
            <sphereGeometry args={[0.08, 8, 8]} />
            <meshStandardMaterial color="#facc15" roughness={0.55} />
          </mesh>
          <mesh position={[0.38, 0.52, -0.1]}>
            <sphereGeometry args={[0.08, 8, 8]} />
            <meshStandardMaterial color={flowerColor} roughness={0.55} />
          </mesh>
        </>
      )}
    </group>
  )
}

function Butterfly({ center, color = '#ff6b9d', phase = 0 }) {
  const groupRef = useRef(null)
  const leftWingRef = useRef(null)
  const rightWingRef = useRef(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime + phase
    if (groupRef.current) {
      groupRef.current.position.set(
        center[0] + Math.sin(t * 0.9) * 1.4,
        center[1] + Math.sin(t * 2.2) * 0.35,
        center[2] + Math.cos(t * 0.75) * 1.2
      )
      groupRef.current.rotation.y = Math.atan2(
        Math.cos(t * 0.9) * 1.4,
        -Math.sin(t * 0.75) * 1.2
      )
    }
    const flap = Math.sin(t * 14) * 0.75
    if (leftWingRef.current) leftWingRef.current.rotation.z = flap
    if (rightWingRef.current) rightWingRef.current.rotation.z = -flap
  })

  return (
    <group ref={groupRef} position={center}>
      <mesh ref={leftWingRef} position={[-0.08, 0, 0]}>
        <circleGeometry args={[0.1, 8]} />
        <meshBasicMaterial color={color} side={2} />
      </mesh>
      <mesh ref={rightWingRef} position={[0.08, 0, 0]}>
        <circleGeometry args={[0.1, 8]} />
        <meshBasicMaterial color={color} side={2} />
      </mesh>
    </group>
  )
}

function ShelterBunting() {
  const colors = ['#facc15', '#a78bfa', '#f472b6', '#38bdf8', '#fb923c']
  return (
    <group>
      {/* Festive banner flags along front & back edges of the Garden Shelter pergola */}
      {[13.6, 18.8].map((x) =>
        [-3.2, -1.6, 0, 1.6, 3.2].map((z, idx) => (
          <mesh
            key={`${x}-${z}`}
            position={[x, 3.96, z]}
            rotation={[Math.PI, Math.PI / 2, 0]}
          >
            <coneGeometry args={[0.2, 0.34, 3]} />
            <meshStandardMaterial color={colors[idx % colors.length]} roughness={0.45} />
          </mesh>
        ))
      )}
    </group>
  )
}

export default function ParkDecor() {
  const lampPositions = [
    [-2.5, 0, 9.2],
    [2.5, 0, 9.2],
    [-2.5, 0, -4.6],
    [2.5, 0, -4.6],
    [-5.2, 0, 2.3],
    [-5.2, 0, -2.3],
    [5.2, 0, 2.3],
    [5.2, 0, -2.3],
  ]

  const bushes = [
    { pos: [-5.8, 0, 13.8], color: '#22c55e', flower: '#f472b6', scale: 1.0 },
    { pos: [5.8, 0, 13.8], color: '#16a34a', flower: '#facc15', scale: 1.05 },
    { pos: [-5.8, 0, 8.6], color: '#4ade80', flower: '#38bdf8', scale: 0.9 },
    { pos: [5.8, 0, 8.6], color: '#22c55e', flower: '#fb7185', scale: 0.9 },
    { pos: [-9.2, 0, 6.2], color: '#16a34a', flower: '#ff6b9d', scale: 1.15 },
    { pos: [-18.8, 0, 5.4], color: '#22c55e', flower: '#facc15', scale: 1.1 },
    { pos: [-18.6, 0, -5.2], color: '#4ade80', flower: '#a78bfa', scale: 1.05 },
    { pos: [9.2, 0, 6.2], color: '#22c55e', flower: '#a78bfa', scale: 1.0 },
    { pos: [19.4, 0, 5.4], color: '#16a34a', flower: '#facc15', scale: 1.1 },
    { pos: [19.4, 0, -5.4], color: '#22c55e', flower: '#fb923c', scale: 1.0 },
    { pos: [-7.8, 0, -9.8], color: '#4ade80', flower: '#ff595e', scale: 1.0 },
    { pos: [7.8, 0, -9.8], color: '#22c55e', flower: '#facc15', scale: 1.0 },
  ]

  return (
    <group>
      <CentralFountain />
      <ShelterBunting />

      {lampPositions.map((pos, idx) => (
        <LampPost key={idx} position={pos} />
      ))}

      {bushes.map((b, idx) => (
        <BushCluster
          key={idx}
          position={b.pos}
          scale={b.scale}
          color={b.color}
          flowerColor={b.flower}
        />
      ))}

      {/* Playful animated butterflies fluttering in the Nature Garden */}
      <Butterfly center={[-12.2, 2.2, 1.4]} color="#ff6b9d" phase={0} />
      <Butterfly center={[-14.6, 2.5, -1.6]} color="#facc15" phase={1.7} />
      <Butterfly center={[-11.2, 1.9, -2.2]} color="#38bdf8" phase={3.2} />
      <Butterfly center={[14.2, 2.3, 0.2]} color="#c084fc" phase={0.9} />
    </group>
  )
}
