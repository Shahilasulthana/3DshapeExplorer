import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'

const ARCH_CONFIGS = [
  {
    id: 'entrance',
    title: 'PARK ENTRANCE',
    subtitle: 'Squares • Rectangles • Octagons • Cuboids',
    position: [0, 0, 14.0],
    rotation: [0, 0, 0],
    primary: '#0ea5e9',
    secondary: '#0284c7',
    accent: '#facc15',
    pillarColor: '#f8fafc',
    lanternColor: '#fef08a',
    buntingColors: ['#38bdf8', '#facc15', '#22c55e', '#ff595e', '#facc15'],
    leftShape: 'square',
    rightShape: 'cuboid',
  },
  {
    id: 'garden',
    title: 'NATURE GARDEN',
    subtitle: 'Circles • Ovals • Hexagons • Cylinders',
    position: [-7.8, 0, 0],
    rotation: [0, Math.PI / 2, 0],
    primary: '#22c55e',
    secondary: '#15803d',
    accent: '#ff6b9d',
    pillarColor: '#b07d4f',
    lanternColor: '#fde68a',
    buntingColors: ['#ff6b9d', '#facc15', '#4ade80', '#38bdf8', '#ff6b9d'],
    leftShape: 'hexagon',
    rightShape: 'cylinder',
  },
  {
    id: 'playground',
    title: 'PLAYGROUND',
    subtitle: 'Spheres • Cones • Cubes • Hemispheres',
    position: [0, 0, -7.2],
    rotation: [0, 0, 0],
    primary: '#f59e0b',
    secondary: '#ea580c',
    accent: '#ff595e',
    pillarColor: '#fff7ed',
    lanternColor: '#fed7aa',
    buntingColors: ['#ff595e', '#ffca3a', '#1982c4', '#8ac926', '#a78bfa'],
    leftShape: 'sphere',
    rightShape: 'cone',
  },
  {
    id: 'shelter',
    title: 'GARDEN SHELTER',
    subtitle: 'Triangles • Pentagons • Prisms • Pyramids',
    position: [7.8, 0, 0],
    rotation: [0, -Math.PI / 2, 0],
    primary: '#8b5cf6',
    secondary: '#6d28d9',
    accent: '#fbbf24',
    pillarColor: '#f5f3ff',
    lanternColor: '#fef08a',
    buntingColors: ['#a78bfa', '#facc15', '#f472b6', '#38bdf8', '#facc15'],
    leftShape: 'pentagon',
    rightShape: 'pyramid',
  },
]

function MiniShapeTopper({ shape, color }) {
  switch (shape) {
    case 'square':
      return (
        <mesh rotation={[0, Math.PI / 4, 0]} castShadow>
          <boxGeometry args={[0.38, 0.38, 0.1]} />
          <meshStandardMaterial color={color} roughness={0.3} metalness={0.2} />
        </mesh>
      )
    case 'cuboid':
      return (
        <mesh castShadow>
          <boxGeometry args={[0.52, 0.28, 0.26]} />
          <meshStandardMaterial color={color} roughness={0.3} metalness={0.2} />
        </mesh>
      )
    case 'hexagon':
      return (
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.26, 0.26, 0.1, 6]} />
          <meshStandardMaterial color={color} roughness={0.3} metalness={0.2} />
        </mesh>
      )
    case 'cylinder':
      return (
        <mesh castShadow>
          <cylinderGeometry args={[0.2, 0.2, 0.44, 16]} />
          <meshStandardMaterial color={color} roughness={0.3} metalness={0.2} />
        </mesh>
      )
    case 'sphere':
      return (
        <mesh castShadow>
          <sphereGeometry args={[0.25, 16, 14]} />
          <meshStandardMaterial color={color} roughness={0.25} metalness={0.18} />
        </mesh>
      )
    case 'cone':
      return (
        <mesh castShadow>
          <coneGeometry args={[0.24, 0.48, 16]} />
          <meshStandardMaterial color={color} roughness={0.3} metalness={0.18} />
        </mesh>
      )
    case 'pentagon':
      return (
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.26, 0.26, 0.1, 5]} />
          <meshStandardMaterial color={color} roughness={0.3} metalness={0.2} />
        </mesh>
      )
    case 'pyramid':
    default:
      return (
        <mesh rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[0.26, 0.46, 4]} />
          <meshStandardMaterial color={color} roughness={0.28} metalness={0.25} />
        </mesh>
      )
  }
}

function ZoneGateway({ config }) {
  const { camera } = useThree()
  const worldPos = useMemo(() => new THREE.Vector3(...config.position), [config.position])
  const leftTopperRef = useRef(null)
  const rightTopperRef = useRef(null)
  const signGroupRef = useRef(null)
  const lanternLeftMatRef = useRef(null)
  const lanternRightMatRef = useRef(null)
  const trimMatRef = useRef(null)
  const proximityRef = useRef(0)

  const span = 2.75 // Wide 5.5-unit opening — never blocks the 3.8-unit walking path!

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const dist = camera.position.distanceTo(worldPos)
    const targetProx = dist < 8.5 ? Math.min(1, (8.5 - dist) / 4.0) : 0
    proximityRef.current = THREE.MathUtils.lerp(proximityRef.current, targetProx, Math.min(1, delta * 5))
    const p = proximityRef.current

    // Gently spin and lift 3D shape charm toppers faster as the child approaches
    const spinSpeed = 0.7 + p * 2.2
    const bob = Math.sin(t * (2.2 + p * 2.0)) * (0.06 + p * 0.05)

    if (leftTopperRef.current) {
      leftTopperRef.current.rotation.y += delta * spinSpeed
      leftTopperRef.current.position.y = 4.55 + bob
    }
    if (rightTopperRef.current) {
      rightTopperRef.current.rotation.y -= delta * spinSpeed
      rightTopperRef.current.position.y = 4.55 - bob * 0.8
    }

    // Subtle welcoming lift/pulse on the signboard itself when nearby
    if (signGroupRef.current) {
      signGroupRef.current.position.y = 3.58 + p * 0.08 + Math.sin(t * 2.8) * 0.025 * p
      const s = 1 + p * 0.035
      signGroupRef.current.scale.set(s, s, s)
    }

    // Warm reactive lantern & frame glow when player gets close
    const glowIntensity = 0.55 + p * 1.15 + Math.sin(t * 3.5) * 0.08
    if (lanternLeftMatRef.current) lanternLeftMatRef.current.emissiveIntensity = glowIntensity
    if (lanternRightMatRef.current) lanternRightMatRef.current.emissiveIntensity = glowIntensity
    if (trimMatRef.current) trimMatRef.current.emissiveIntensity = 0.12 + p * 0.55
  })

  return (
    <group position={config.position} rotation={config.rotation}>
      {/* === Left & Right Decorative Gateway Pillars === */}
      {[-span, span].map((x, idx) => (
        <group key={idx} position={[x, 0, 0]}>
          {/* Stone plinth base */}
          <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.72, 0.44, 0.72]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.78} />
          </mesh>
          {/* Decorative coloured collar */}
          <mesh position={[0, 0.48, 0]} castShadow>
            <boxGeometry args={[0.58, 0.14, 0.58]} />
            <meshStandardMaterial color={config.primary} roughness={0.4} />
          </mesh>
          {/* Main pillar column */}
          <mesh position={[0, 2.05, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.21, 0.25, 3.05, 14]} />
            <meshStandardMaterial color={config.pillarColor} roughness={0.55} />
          </mesh>
          {/* Colourful theme stripe ring around pillar */}
          <mesh position={[0, 1.5, 0]} castShadow>
            <cylinderGeometry args={[0.245, 0.245, 0.22, 14]} />
            <meshStandardMaterial color={config.accent} roughness={0.4} />
          </mesh>
          <mesh position={[0, 2.65, 0]} castShadow>
            <cylinderGeometry args={[0.23, 0.23, 0.18, 14]} />
            <meshStandardMaterial color={config.primary} roughness={0.4} />
          </mesh>
          {/* Pillar capital cap */}
          <mesh position={[0, 3.62, 0]} castShadow>
            <boxGeometry args={[0.58, 0.18, 0.58]} />
            <meshStandardMaterial color={config.secondary} roughness={0.4} />
          </mesh>

          {/* Warm glowing lantern orb mounted on front of pillar */}
          <mesh position={[0, 3.92, 0]}>
            <sphereGeometry args={[0.21, 14, 12]} />
            <meshStandardMaterial
              ref={idx === 0 ? lanternLeftMatRef : lanternRightMatRef}
              color="#fff9db"
              emissive={config.lanternColor}
              emissiveIntensity={0.65}
              roughness={0.25}
            />
          </mesh>

          {/* Flower planter accent tucked cleanly behind outer pillar base */}
          <group position={[idx === 0 ? -0.58 : 0.58, 0, 0]}>
            <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[0.26, 0.22, 0.36, 12]} />
              <meshStandardMaterial color="#b45309" roughness={0.85} />
            </mesh>
            <mesh position={[0, 0.42, 0]} castShadow>
              <sphereGeometry args={[0.24, 10, 8]} />
              <meshStandardMaterial color="#4ade80" roughness={0.82} />
            </mesh>
            <mesh position={[0.08, 0.58, 0.08]}>
              <sphereGeometry args={[0.09, 8, 8]} />
              <meshStandardMaterial color={config.accent} roughness={0.55} />
            </mesh>
            <mesh position={[-0.08, 0.55, -0.06]}>
              <sphereGeometry args={[0.08, 8, 8]} />
              <meshStandardMaterial color="#facc15" roughness={0.55} />
            </mesh>
          </group>
        </group>
      ))}

      {/* === Rotating Mini 3D Shape Charm Toppers === */}
      <group ref={leftTopperRef} position={[-span, 4.55, 0]}>
        <MiniShapeTopper shape={config.leftShape} color={config.accent} />
      </group>
      <group ref={rightTopperRef} position={[span, 4.55, 0]}>
        <MiniShapeTopper shape={config.rightShape} color={config.primary} />
      </group>

      {/* === Sweeping Overhead Arch Curve === */}
      <mesh position={[0, 3.0, 0]} rotation={[0, 0, 0]} castShadow>
        <torusGeometry args={[span, 0.11, 10, 32, Math.PI]} />
        <meshStandardMaterial color={config.secondary} roughness={0.42} />
      </mesh>

      {/* === Nature Garden extra lush leafy garland === */}
      {config.id === 'garden' && (
        <group>
          {[-2.2, -1.5, 1.5, 2.2].map((x, idx) => (
            <group key={idx} position={[x, 3.0 + Math.sqrt(Math.max(0, span * span - x * x)), 0.1]}>
              <mesh>
                <sphereGeometry args={[0.22, 10, 8]} />
                <meshStandardMaterial color="#4ade80" roughness={0.8} />
              </mesh>
              <mesh position={[0, 0.12, 0.14]}>
                <sphereGeometry args={[0.08, 8, 8]} />
                <meshStandardMaterial color="#ff6b9d" roughness={0.5} />
              </mesh>
            </group>
          ))}
        </group>
      )}

      {/* === Main Welcoming Signboard (Double-sided for crisp reading from both directions!) === */}
      <group ref={signGroupRef} position={[0, 3.58, 0]}>
        {/* Outer glowing frame trim */}
        <mesh castShadow>
          <boxGeometry args={[5.45, 1.38, 0.24]} />
          <meshStandardMaterial
            ref={trimMatRef}
            color={config.accent}
            emissive={config.accent}
            emissiveIntensity={0.18}
            roughness={0.35}
            metalness={0.15}
          />
        </mesh>

        {/* Inner coloured signboard face */}
        <mesh castShadow>
          <boxGeometry args={[5.15, 1.12, 0.28]} />
          <meshStandardMaterial color={config.primary} roughness={0.4} />
        </mesh>

        {/* Front Title & Subtitle */}
        <Text
          position={[0, 0.19, 0.16]}
          fontSize={0.46}
          fontWeight={800}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.025}
          outlineColor="#0f172a"
        >
          {config.title}
        </Text>
        <Text
          position={[0, -0.26, 0.16]}
          fontSize={0.19}
          color="#fef9c3"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.012}
          outlineColor="#0f172a"
        >
          {config.subtitle}
        </Text>

        {/* Back Title & Subtitle (readable when exiting the zone!) */}
        <Text
          position={[0, 0.19, -0.16]}
          rotation={[0, Math.PI, 0]}
          fontSize={0.46}
          fontWeight={800}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.025}
          outlineColor="#0f172a"
        >
          {config.title}
        </Text>
        <Text
          position={[0, -0.26, -0.16]}
          rotation={[0, Math.PI, 0]}
          fontSize={0.19}
          color="#fef9c3"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.012}
          outlineColor="#0f172a"
        >
          {config.subtitle}
        </Text>

        {/* Cheerful bottom triangle bunting flags hanging below the board */}
        {config.buntingColors.map((col, idx) => {
          const offset = (idx - 2) * 0.85
          return (
            <mesh
              key={idx}
              position={[offset, -0.82, 0]}
              rotation={[Math.PI, 0, 0]}
              castShadow
            >
              <coneGeometry args={[0.2, 0.34, 3]} />
              <meshStandardMaterial color={col} roughness={0.45} />
            </mesh>
          )
        })}
      </group>
    </group>
  )
}

export default function ZoneArchways() {
  return (
    <group>
      {ARCH_CONFIGS.map((cfg) => (
        <ZoneGateway key={cfg.id} config={cfg} />
      ))}
    </group>
  )
}
