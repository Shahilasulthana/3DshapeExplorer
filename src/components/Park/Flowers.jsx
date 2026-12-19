import { useEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { FLOWER_CLUSTERS } from '../../data/parkLayout'
import { LEARNING_OBJECTS_BY_ID } from '../../data/learningObjects'
import { interactionRegistry } from '../../context/InteractionRegistry'
import { useGame } from '../../context/GameContext'
import InteractiveHighlight from './InteractiveHighlight'

function SmallFlower({ position, petalColor = '#ff6b9d', scale = 1 }) {
  const swayRef = useRef(null)
  const petals = [0, 1, 2, 3, 4, 5]
  const phase = position[0] * 1.7 + position[2] * 1.3

  useFrame((state) => {
    if (swayRef.current) {
      swayRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 1.8 + phase) * 0.08
    }
  })

  return (
    <group ref={swayRef} position={position} scale={[scale, scale, scale]}>
      {/* Stem */}
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.025, 0.03, 0.4, 6]} />
        <meshStandardMaterial color="#34a853" roughness={0.9} />
      </mesh>
      {/* Petals */}
      <group position={[0, 0.42, 0]} rotation={[-0.35, 0, 0]}>
        {petals.map((i) => {
          const angle = (i / petals.length) * Math.PI * 2
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 0.13, 0, Math.sin(angle) * 0.13]}
              scale={[1, 0.4, 0.8]}
            >
              <sphereGeometry args={[0.085, 8, 8]} />
              <meshStandardMaterial color={petalColor} roughness={0.7} />
            </mesh>
          )
        })}
        <mesh position={[0, 0.02, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.04, 12]} />
          <meshStandardMaterial color="#facc15" roughness={0.6} />
        </mesh>
      </group>
    </group>
  )
}

function InteractiveFlower() {
  const data = LEARNING_OBJECTS_BY_ID.flower_01
  const groupRef = useRef(null)
  const { hoveredObjectId, progress } = useGame()
  const isHovered = hoveredObjectId === data.id
  const isCompleted = progress.completedIds.includes(data.id)
  const petals = [0, 1, 2, 3, 4, 5, 6, 7]

  useEffect(() => {
    interactionRegistry.register(data.id, data, () => groupRef.current)
    return () => interactionRegistry.unregister(data.id)
  }, [data])

  return (
    <group ref={groupRef} position={data.position} rotation={data.rotation}>
      {/* Small charming circular planter soil mound */}
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <cylinderGeometry args={[0.72, 0.82, 0.16, 20]} />
        <meshStandardMaterial color="#7a5230" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.06, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.76, 0.07, 8, 24]} />
        <meshStandardMaterial color="#b0b8b0" roughness={0.9} />
      </mesh>

      {/* Tall hero flower stem */}
      <mesh position={[0, 0.72, 0]} castShadow>
        <cylinderGeometry args={[0.06, 0.08, 1.32, 12]} />
        <meshStandardMaterial color="#2e9e4f" roughness={0.85} />
      </mesh>

      {/* Leaves */}
      <mesh
        position={[-0.22, 0.52, 0.05]}
        rotation={[0.2, 0.3, 0.7]}
        scale={[1.4, 0.25, 0.6]}
        castShadow
      >
        <sphereGeometry args={[0.18, 10, 8]} />
        <meshStandardMaterial color="#3cc960" roughness={0.82} />
      </mesh>
      <mesh
        position={[0.24, 0.66, -0.04]}
        rotation={[-0.15, -0.25, -0.65]}
        scale={[1.35, 0.25, 0.6]}
        castShadow
      >
        <sphereGeometry args={[0.18, 10, 8]} />
        <meshStandardMaterial color="#3cc960" roughness={0.82} />
      </mesh>

      {/* Hero blossom tilted toward the walking path so its circular centre faces the child */}
      <group position={[0, 1.36, 0.12]} rotation={[1.05, 0, 0]}>
        {/* Outer petals (decorative only — NOT highlighted for Circle) */}
        {petals.map((i) => {
          const angle = (i / petals.length) * Math.PI * 2
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 0.42, -0.02, Math.sin(angle) * 0.42]}
              rotation={[0, -angle, 0]}
              scale={[1.2, 0.3, 0.78]}
              castShadow
            >
              <sphereGeometry args={[0.22, 12, 10]} />
              <meshStandardMaterial
                color={i % 2 === 0 ? '#ff6b9d' : '#ff85b3'}
                roughness={0.62}
              />
            </mesh>
          )
        })}

        {/* Highlighted flat circular flower centre */}
        <mesh
          position={[0, 0.03, 0]}
          castShadow
          userData={{ learningId: data.id, solid: true }}
        >
          <cylinderGeometry args={[0.3, 0.3, 0.08, 32]} />
          <meshStandardMaterial
            color={isHovered ? '#ffe03d' : '#facc15'}
            emissive={isHovered ? '#00f5d4' : '#f59e0b'}
            emissiveIntensity={isHovered ? 0.65 : 0.1}
            roughness={0.5}
          />
        </mesh>

        {/* Crisp circular outline ring when hovered */}
        {isHovered && (
          <mesh position={[0, 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.3, 0.38, 36]} />
            <meshBasicMaterial color="#00f5d4" side={2} />
          </mesh>
        )}
      </group>

      {/* Companion mini flowers in the same planter */}
      <SmallFlower position={[-0.38, 0.1, 0.32]} petalColor="#a78bfa" scale={0.78} />
      <SmallFlower position={[0.42, 0.1, 0.28]} petalColor="#38bdf8" scale={0.72} />

      <InteractiveHighlight
        height={data.beaconHeight}
        ringRadius={0.86}
        isHovered={isHovered}
        isCompleted={isCompleted}
        accentColor="#facc15"
      />
    </group>
  )
}

export default function Flowers() {
  return (
    <group>
      <InteractiveFlower />
      {FLOWER_CLUSTERS.map((cluster, idx) => (
        <group key={idx} position={cluster.position}>
          <SmallFlower position={[0, 0, 0]} petalColor={cluster.colors[0]} scale={1.0} />
          <SmallFlower position={[0.48, 0, 0.25]} petalColor={cluster.colors[1]} scale={0.85} />
          <SmallFlower position={[-0.42, 0, 0.35]} petalColor={cluster.colors[2]} scale={0.9} />
          <SmallFlower position={[0.15, 0, -0.42]} petalColor={cluster.colors[0]} scale={0.76} />
        </group>
      ))}
    </group>
  )
}
