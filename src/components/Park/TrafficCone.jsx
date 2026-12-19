import { useEffect, useRef } from 'react'
import { LEARNING_OBJECTS_BY_ID } from '../../data/learningObjects'
import { interactionRegistry } from '../../context/InteractionRegistry'
import { useGame } from '../../context/GameContext'
import InteractiveHighlight from './InteractiveHighlight'

export default function TrafficCone() {
  const data = LEARNING_OBJECTS_BY_ID.cone_01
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
      {/* Square weighted rubber base (NOT highlighted for Cone) */}
      <mesh
        position={[0, 0.05, 0]}
        castShadow
        receiveShadow
        userData={{ solid: true }}
      >
        <boxGeometry args={[0.92, 0.1, 0.92]} />
        <meshStandardMaterial color="#374151" roughness={0.85} />
      </mesh>

      {/* Main orange cone body */}
      <mesh
        position={[0, 0.72, 0]}
        castShadow
        receiveShadow
        userData={{ learningId: data.id, solid: true }}
      >
        <coneGeometry args={[0.42, 1.24, 28]} />
        <meshStandardMaterial
          color={isHovered ? '#ff9533' : '#ff6b00'}
          emissive={isHovered ? '#00f5d4' : '#000000'}
          emissiveIntensity={isHovered ? 0.42 : 0}
          roughness={0.42}
        />
      </mesh>

      {/* Lower crisp white reflective stripe band */}
      <mesh position={[0, 0.46, 0]} userData={{ learningId: data.id }}>
        <cylinderGeometry args={[0.295, 0.34, 0.16, 28, 1, true]} />
        <meshStandardMaterial
          color="#f8fafc"
          emissive={isHovered ? '#00f5d4' : '#e2e8f0'}
          emissiveIntensity={isHovered ? 0.4 : 0.08}
          roughness={0.3}
          side={2}
        />
      </mesh>

      {/* Upper white reflective stripe band */}
      <mesh position={[0, 0.78, 0]} userData={{ learningId: data.id }}>
        <cylinderGeometry args={[0.19, 0.23, 0.13, 28, 1, true]} />
        <meshStandardMaterial
          color="#f8fafc"
          emissive={isHovered ? '#00f5d4' : '#e2e8f0'}
          emissiveIntensity={isHovered ? 0.4 : 0.08}
          roughness={0.3}
          side={2}
        />
      </mesh>

      {/* Highlighted outer halo cone when hovered */}
      {isHovered && (
        <mesh position={[0, 0.72, 0]}>
          <coneGeometry args={[0.5, 1.35, 24, 1, true]} />
          <meshBasicMaterial
            color="#00f5d4"
            transparent
            opacity={0.25}
            depthWrite={false}
          />
        </mesh>
      )}

      <InteractiveHighlight
        height={data.beaconHeight}
        ringRadius={0.78}
        isHovered={isHovered}
        isCompleted={isCompleted}
        accentColor="#ff7b00"
      />
    </group>
  )
}
