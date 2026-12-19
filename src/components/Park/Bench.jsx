import { useEffect, useRef } from 'react'
import { DECORATIVE_BENCHES } from '../../data/parkLayout'
import { LEARNING_OBJECTS_BY_ID } from '../../data/learningObjects'
import { interactionRegistry } from '../../context/InteractionRegistry'
import { useGame } from '../../context/GameContext'
import InteractiveHighlight from './InteractiveHighlight'

function BenchGeometry({ interactiveId = null, isHovered = false }) {
  const userData = interactiveId
    ? { learningId: interactiveId, solid: true }
    : { solid: true }

  const seatColor = isHovered ? '#ffbe4f' : '#e08b3e'

  return (
    <group>
      {/* Left & right sturdy metal legs */}
      {[-0.95, 0.95].map((x, idx) => (
        <group key={idx} position={[x, 0, 0]}>
          <mesh position={[0, 0.25, 0.22]} castShadow receiveShadow userData={{ solid: true }}>
            <boxGeometry args={[0.1, 0.5, 0.1]} />
            <meshStandardMaterial color="#3c4f5c" roughness={0.5} metalness={0.4} />
          </mesh>
          <mesh position={[0, 0.25, -0.22]} castShadow receiveShadow userData={{ solid: true }}>
            <boxGeometry args={[0.1, 0.5, 0.1]} />
            <meshStandardMaterial color="#3c4f5c" roughness={0.5} metalness={0.4} />
          </mesh>
          {/* Side armrest */}
          <mesh position={[0, 0.68, 0]} castShadow userData={{ solid: true }}>
            <boxGeometry args={[0.1, 0.08, 0.62]} />
            <meshStandardMaterial color="#3c4f5c" roughness={0.5} metalness={0.4} />
          </mesh>
          {/* Backrest post */}
          <mesh
            position={[0, 0.72, -0.28]}
            rotation={[-0.14, 0, 0]}
            castShadow
            userData={{ solid: true }}
          >
            <boxGeometry args={[0.1, 0.68, 0.09]} />
            <meshStandardMaterial color="#3c4f5c" roughness={0.5} metalness={0.4} />
          </mesh>
        </group>
      ))}

      {/* Rectangular seat (primary highlighted element for Rectangle concept) */}
      <mesh position={[0, 0.52, 0.02]} castShadow receiveShadow userData={userData}>
        <boxGeometry args={[2.25, 0.12, 0.66]} />
        <meshStandardMaterial
          color={seatColor}
          emissive={isHovered ? '#00f5d4' : '#000000'}
          emissiveIntensity={isHovered ? 0.5 : 0}
          roughness={0.68}
        />
      </mesh>

      {/* Seat outline glow frame when hovered */}
      {isHovered && (
        <mesh position={[0, 0.52, 0.02]}>
          <boxGeometry args={[2.38, 0.18, 0.76]} />
          <meshBasicMaterial
            color="#00f5d4"
            transparent
            opacity={0.34}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* Backrest wooden slats (solid blockers only — NOT highlighted for Rectangle) */}
      <mesh
        position={[0, 0.88, -0.28]}
        rotation={[-0.14, 0, 0]}
        castShadow
        receiveShadow
        userData={{ solid: true }}
      >
        <boxGeometry args={[2.25, 0.18, 0.09]} />
        <meshStandardMaterial color="#d97b2c" roughness={0.72} />
      </mesh>
      <mesh
        position={[0, 1.1, -0.31]}
        rotation={[-0.14, 0, 0]}
        castShadow
        receiveShadow
        userData={{ solid: true }}
      >
        <boxGeometry args={[2.25, 0.16, 0.09]} />
        <meshStandardMaterial color="#e69138" roughness={0.72} />
      </mesh>
    </group>
  )
}

function InteractiveBench() {
  const data = LEARNING_OBJECTS_BY_ID.bench_01
  const groupRef = useRef(null)
  const { hoveredObjectId, progress } = useGame()
  const isHovered = hoveredObjectId === data.id
  const isCompleted = progress.completedIds.includes(data.id)

  useEffect(() => {
    interactionRegistry.register(data.id, data, () => groupRef.current)
    return () => interactionRegistry.unregister(data.id)
  }, [data])

  return (
    <group ref={groupRef} position={data.position} rotation={data.rotation}>
      <BenchGeometry interactiveId={data.id} isHovered={isHovered} />
      <InteractiveHighlight
        height={data.beaconHeight}
        ringRadius={1.35}
        isHovered={isHovered}
        isCompleted={isCompleted}
        accentColor="#f59e0b"
      />
    </group>
  )
}

export default function Bench() {
  return (
    <group>
      <InteractiveBench />
      {DECORATIVE_BENCHES.map((bench) => (
        <group key={bench.id} position={bench.position} rotation={bench.rotation}>
          <BenchGeometry />
        </group>
      ))}
    </group>
  )
}
