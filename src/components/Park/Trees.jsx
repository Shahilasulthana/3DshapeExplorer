import { useEffect, useRef } from 'react'
import { DECORATIVE_TREES } from '../../data/parkLayout'
import { LEARNING_OBJECTS_BY_ID } from '../../data/learningObjects'
import { interactionRegistry } from '../../context/InteractionRegistry'
import { useGame } from '../../context/GameContext'
import InteractiveHighlight from './InteractiveHighlight'

function DecorativeTree({ position, scale = 1, color = '#3ea84b' }) {
  return (
    <group position={position} scale={[scale, scale, scale]}>
      {/* Trunk */}
      <mesh position={[0, 1.35, 0]} castShadow receiveShadow userData={{ solid: true }}>
        <cylinderGeometry args={[0.26, 0.34, 2.7, 14]} />
        <meshStandardMaterial color="#8d5c32" roughness={0.9} />
      </mesh>
      {/* Layered friendly leaf spheres */}
      <mesh position={[0, 3.1, 0]} castShadow receiveShadow>
        <sphereGeometry args={[1.25, 16, 14]} />
        <meshStandardMaterial color={color} roughness={0.85} />
      </mesh>
      <mesh position={[0.72, 2.65, 0.35]} castShadow>
        <sphereGeometry args={[0.78, 14, 12]} />
        <meshStandardMaterial color={color} roughness={0.85} />
      </mesh>
      <mesh position={[-0.68, 2.72, -0.28]} castShadow>
        <sphereGeometry args={[0.82, 14, 12]} />
        <meshStandardMaterial color={color} roughness={0.85} />
      </mesh>
      <mesh position={[0.05, 3.95, -0.15]} castShadow>
        <sphereGeometry args={[0.78, 14, 12]} />
        <meshStandardMaterial color="#67cf5d" roughness={0.82} />
      </mesh>
    </group>
  )
}

function InteractiveTreeTrunk() {
  const data = LEARNING_OBJECTS_BY_ID.tree_01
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
      {/* Interactive cylindrical tree trunk */}
      <mesh
        position={[0, 1.5, 0]}
        castShadow
        receiveShadow
        userData={{ learningId: data.id, solid: true }}
      >
        <cylinderGeometry args={[0.42, 0.48, 3.0, 24]} />
        <meshStandardMaterial
          color={isHovered ? '#b07137' : '#8c5628'}
          emissive={isHovered ? '#00f5d4' : '#000000'}
          emissiveIntensity={isHovered ? 0.35 : 0}
          roughness={0.82}
        />
      </mesh>

      {/* Subtle bark rings to emphasize cylindrical curvature */}
      <mesh
        position={[0, 1.0, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        userData={{ learningId: data.id }}
      >
        <torusGeometry args={[0.46, 0.025, 8, 28]} />
        <meshStandardMaterial
          color={isHovered ? '#72f7e4' : '#6f421d'}
          emissive={isHovered ? '#00f5d4' : '#000000'}
          emissiveIntensity={isHovered ? 0.6 : 0}
        />
      </mesh>
      <mesh
        position={[0, 2.0, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        userData={{ learningId: data.id }}
      >
        <torusGeometry args={[0.44, 0.025, 8, 28]} />
        <meshStandardMaterial
          color={isHovered ? '#72f7e4' : '#6f421d'}
          emissive={isHovered ? '#00f5d4' : '#000000'}
          emissiveIntensity={isHovered ? 0.6 : 0}
        />
      </mesh>

      {/* Glowing highlight wrap around the trunk when hovered */}
      {isHovered && (
        <mesh position={[0, 1.5, 0]}>
          <cylinderGeometry args={[0.53, 0.57, 3.05, 24, 1, true]} />
          <meshBasicMaterial
            color="#00f5d4"
            transparent
            opacity={0.28}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* Lush friendly canopy */}
      <mesh position={[0, 3.35, 0]} castShadow receiveShadow>
        <sphereGeometry args={[1.45, 20, 16]} />
        <meshStandardMaterial color="#38b04d" roughness={0.82} />
      </mesh>
      <mesh position={[0.88, 2.95, 0.42]} castShadow>
        <sphereGeometry args={[0.92, 16, 14]} />
        <meshStandardMaterial color="#4ac859" roughness={0.82} />
      </mesh>
      <mesh position={[-0.85, 3.0, -0.35]} castShadow>
        <sphereGeometry args={[0.95, 16, 14]} />
        <meshStandardMaterial color="#2f9e44" roughness={0.82} />
      </mesh>
      <mesh position={[0.1, 4.3, -0.15]} castShadow>
        <sphereGeometry args={[0.88, 16, 14]} />
        <meshStandardMaterial color="#70e062" roughness={0.8} />
      </mesh>

      <InteractiveHighlight
        height={data.beaconHeight}
        ringRadius={0.85}
        isHovered={isHovered}
        isCompleted={isCompleted}
        accentColor="#facc15"
      />
    </group>
  )
}

export default function Trees() {
  return (
    <group>
      <InteractiveTreeTrunk />
      {DECORATIVE_TREES.map((tree) => (
        <DecorativeTree
          key={tree.id}
          position={tree.position}
          scale={tree.scale}
          color={tree.color}
        />
      ))}
    </group>
  )
}
