import { useEffect, useMemo, useRef } from 'react'
import { Text } from '@react-three/drei'
import * as THREE from 'three'
import { LEARNING_OBJECTS_BY_ID } from '../../data/learningObjects'
import { interactionRegistry } from '../../context/InteractionRegistry'
import { useGame } from '../../context/GameContext'
import InteractiveHighlight from './InteractiveHighlight'

/**
 * Shared registration hook for interactive shape objects.
 */
function useRegisterShape(id) {
  const data = LEARNING_OBJECTS_BY_ID[id]
  const groupRef = useRef(null)
  const { hoveredObjectId, progress } = useGame()
  const isHovered = hoveredObjectId === id
  const isCompleted = progress.completedIds.includes(id)

  useEffect(() => {
    interactionRegistry.register(id, data, () => groupRef.current)
    return () => interactionRegistry.unregister(id)
  }, [id, data])

  return { data, groupRef, isHovered, isCompleted }
}

/**
 * Creates a flat regular polygon geometry (for Triangle, Square, Pentagon, Hexagon, Octagon)
 * oriented cleanly facing +Z.
 */
function createPolygonGeometry(sides, radius = 0.72, rotationOffset = 0) {
  const shape = new THREE.Shape()
  for (let i = 0; i < sides; i++) {
    const angle = (i / sides) * Math.PI * 2 + rotationOffset
    const x = Math.cos(angle) * radius
    const y = Math.sin(angle) * radius
    if (i === 0) shape.moveTo(x, y)
    else shape.lineTo(x, y)
  }
  shape.closePath()
  return new THREE.ShapeGeometry(shape)
}

/**
 * Creates a true 3D triangular prism using ExtrudeGeometry.
 */
function createTriangularPrismGeometry(width = 1.6, height = 1.15, depth = 2.0) {
  const shape = new THREE.Shape()
  shape.moveTo(-width / 2, 0)
  shape.lineTo(width / 2, 0)
  shape.lineTo(0, height)
  shape.closePath()
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: false,
  })
  geo.translate(0, 0, -depth / 2)
  geo.computeVertexNormals()
  return geo
}

/* =========================================================
   PARK ENTRANCE: Octagon, Square, Cuboid
========================================================= */

function StopSignOctagon() {
  const { data, groupRef, isHovered, isCompleted } = useRegisterShape('octagon_01')
  const octGeo = useMemo(() => createPolygonGeometry(8, 0.72, Math.PI / 8), [])

  useEffect(() => () => octGeo.dispose(), [octGeo])

  return (
    <group ref={groupRef} position={data.position} rotation={data.rotation}>
      {/* Post (NOT highlighted — only the octagon face is interactive!) */}
      <mesh position={[0, 1.0, -0.05]} castShadow userData={{ solid: true }}>
        <cylinderGeometry args={[0.06, 0.07, 2.0, 10]} />
        <meshStandardMaterial color="#64748b" metalness={0.5} roughness={0.4} />
      </mesh>
      {/* Flat dark backing rim */}
      <mesh position={[0, 1.72, -0.02]}>
        <primitive object={octGeo} attach="geometry" />
        <meshStandardMaterial color="#ffffff" roughness={0.5} side={THREE.DoubleSide} />
      </mesh>
      {/* Highlighted flat 2D Octagon face */}
      <mesh
        position={[0, 1.72, 0.02]}
        userData={{ learningId: data.id, solid: true }}
      >
        <primitive object={octGeo} attach="geometry" />
        <meshStandardMaterial
          color={isHovered ? '#ff6b6b' : '#ef4444'}
          emissive={isHovered ? '#00f5d4' : '#000000'}
          emissiveIntensity={isHovered ? 0.55 : 0}
          roughness={0.42}
          side={THREE.DoubleSide}
        />
      </mesh>
      <Text
        position={[0, 1.72, 0.04]}
        fontSize={0.28}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        STOP
      </Text>
      {isHovered && (
        <mesh position={[0, 1.72, 0.015]} scale={[1.12, 1.12, 1]}>
          <primitive object={octGeo} attach="geometry" />
          <meshBasicMaterial color="#00f5d4" transparent opacity={0.32} side={THREE.DoubleSide} />
        </mesh>
      )}
      <InteractiveHighlight
        height={data.beaconHeight}
        ringRadius={0.62}
        isHovered={isHovered}
        isCompleted={isCompleted}
        accentColor={data.accentColor}
      />
    </group>
  )
}

function SquareTileBoard() {
  const { data, groupRef, isHovered, isCompleted } = useRegisterShape('square_01')

  return (
    <group ref={groupRef} position={data.position} rotation={data.rotation}>
      {/* Stand post (NOT highlighted) */}
      <mesh position={[0, 0.85, -0.06]} castShadow userData={{ solid: true }}>
        <cylinderGeometry args={[0.07, 0.08, 1.7, 10]} />
        <meshStandardMaterial color="#94a3b8" roughness={0.6} />
      </mesh>
      {/* Square outer frame */}
      <mesh position={[0, 1.48, -0.02]}>
        <planeGeometry args={[1.3, 1.3]} />
        <meshStandardMaterial color="#ffffff" roughness={0.5} side={THREE.DoubleSide} />
      </mesh>
      {/* Highlighted flat 2D Square face (equal 1.16 × 1.16 sides!) */}
      <mesh
        position={[0, 1.48, 0.01]}
        userData={{ learningId: data.id, solid: true }}
      >
        <planeGeometry args={[1.16, 1.16]} />
        <meshStandardMaterial
          color={isHovered ? '#60a5fa' : '#3b82f6'}
          emissive={isHovered ? '#00f5d4' : '#000000'}
          emissiveIntensity={isHovered ? 0.55 : 0}
          roughness={0.4}
          side={THREE.DoubleSide}
        />
      </mesh>
      {isHovered && (
        <mesh position={[0, 1.48, 0.015]}>
          <planeGeometry args={[1.38, 1.38]} />
          <meshBasicMaterial color="#00f5d4" transparent opacity={0.3} side={THREE.DoubleSide} />
        </mesh>
      )}
      <InteractiveHighlight
        height={data.beaconHeight}
        ringRadius={0.72}
        isHovered={isHovered}
        isCompleted={isCompleted}
        accentColor={data.accentColor}
      />
    </group>
  )
}

function WoodenCrateCuboid() {
  const { data, groupRef, isHovered, isCompleted } = useRegisterShape('cuboid_01')

  return (
    <group ref={groupRef} position={data.position} rotation={data.rotation}>
      {/* Clearly elongated 3D Cuboid (width 1.95, height 0.92, depth 0.86) */}
      <mesh
        position={[0, 0.46, 0]}
        castShadow
        receiveShadow
        userData={{ learningId: data.id, solid: true }}
      >
        <boxGeometry args={[1.95, 0.92, 0.86]} />
        <meshStandardMaterial
          color={isHovered ? '#22d3ee' : '#0891b2'}
          emissive={isHovered ? '#00f5d4' : '#000000'}
          emissiveIntensity={isHovered ? 0.4 : 0}
          roughness={0.45}
        />
      </mesh>
      {/* Trim straps to highlight rectangular faces */}
      <mesh position={[0, 0.46, 0]}>
        <boxGeometry args={[1.98, 0.12, 0.9]} />
        <meshStandardMaterial color="#facc15" roughness={0.4} />
      </mesh>
      {isHovered && (
        <mesh position={[0, 0.46, 0]}>
          <boxGeometry args={[2.08, 1.04, 0.98]} />
          <meshBasicMaterial color="#00f5d4" transparent opacity={0.28} depthWrite={false} />
        </mesh>
      )}
      <InteractiveHighlight
        height={data.beaconHeight}
        ringRadius={1.15}
        isHovered={isHovered}
        isCompleted={isCompleted}
        accentColor={data.accentColor}
      />
    </group>
  )
}

/* =========================================================
   NATURE GARDEN: Oval, Hexagon
========================================================= */

function GardenOvalPlaque() {
  const { data, groupRef, isHovered, isCompleted } = useRegisterShape('oval_01')

  return (
    <group ref={groupRef} position={data.position} rotation={data.rotation}>
      {/* Decorative wooden stand (NOT highlighted) */}
      <mesh position={[0, 0.78, -0.06]} castShadow userData={{ solid: true }}>
        <cylinderGeometry args={[0.07, 0.08, 1.56, 10]} />
        <meshStandardMaterial color="#8d5c32" roughness={0.85} />
      </mesh>
      {/* Backing rim */}
      <mesh position={[0, 1.48, -0.02]} scale={[0.78, 1.15, 1]}>
        <circleGeometry args={[0.66, 36]} />
        <meshStandardMaterial color="#ffffff" roughness={0.45} side={THREE.DoubleSide} />
      </mesh>
      {/* Highlighted flat 2D Oval face */}
      <mesh
        position={[0, 1.48, 0.015]}
        scale={[0.72, 1.06, 1]}
        userData={{ learningId: data.id, solid: true }}
      >
        <circleGeometry args={[0.66, 36]} />
        <meshStandardMaterial
          color={isHovered ? '#f472b6' : '#ec4899'}
          emissive={isHovered ? '#00f5d4' : '#000000'}
          emissiveIntensity={isHovered ? 0.55 : 0}
          roughness={0.38}
          side={THREE.DoubleSide}
        />
      </mesh>
      {isHovered && (
        <mesh position={[0, 1.48, 0.02]} scale={[0.84, 1.22, 1]}>
          <circleGeometry args={[0.66, 36]} />
          <meshBasicMaterial color="#00f5d4" transparent opacity={0.3} side={THREE.DoubleSide} />
        </mesh>
      )}
      <InteractiveHighlight
        height={data.beaconHeight}
        ringRadius={0.78}
        isHovered={isHovered}
        isCompleted={isCompleted}
        accentColor={data.accentColor}
      />
    </group>
  )
}

function BeeHotelHexagon() {
  const { data, groupRef, isHovered, isCompleted } = useRegisterShape('hexagon_01')
  const hexGeo = useMemo(() => createPolygonGeometry(6, 0.72, 0), [])

  useEffect(() => () => hexGeo.dispose(), [hexGeo])

  return (
    <group ref={groupRef} position={data.position} rotation={data.rotation}>
      {/* Stand post (NOT highlighted) */}
      <mesh position={[0, 0.9, -0.18]} castShadow userData={{ solid: true }}>
        <cylinderGeometry args={[0.075, 0.085, 1.8, 10]} />
        <meshStandardMaterial color="#8d5c32" roughness={0.85} />
      </mesh>
      {/* Wooden housing behind the flat hexagon front */}
      <mesh position={[0, 1.56, -0.18]} rotation={[Math.PI / 2, 0, Math.PI / 6]} castShadow>
        <cylinderGeometry args={[0.78, 0.78, 0.34, 6]} />
        <meshStandardMaterial color="#a16207" roughness={0.8} />
      </mesh>
      {/* Highlighted flat 2D Hexagon front face */}
      <mesh
        position={[0, 1.56, 0.01]}
        userData={{ learningId: data.id, solid: true }}
      >
        <primitive object={hexGeo} attach="geometry" />
        <meshStandardMaterial
          color={isHovered ? '#fde047' : '#fbbf24'}
          emissive={isHovered ? '#00f5d4' : '#000000'}
          emissiveIntensity={isHovered ? 0.55 : 0}
          roughness={0.42}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Decorative tiny honeycomb cell dots */}
      {[
        [0, 0],
        [0.24, 0.14],
        [-0.24, 0.14],
        [0.24, -0.14],
        [-0.24, -0.14],
        [0, 0.28],
        [0, -0.28],
      ].map(([x, y], i) => (
        <mesh key={i} position={[x, 1.56 + y, 0.03]}>
          <circleGeometry args={[0.085, 6]} />
          <meshStandardMaterial color="#78350f" roughness={0.9} />
        </mesh>
      ))}
      {isHovered && (
        <mesh position={[0, 1.56, 0.02]} scale={[1.12, 1.12, 1]}>
          <primitive object={hexGeo} attach="geometry" />
          <meshBasicMaterial color="#00f5d4" transparent opacity={0.3} side={THREE.DoubleSide} />
        </mesh>
      )}
      <InteractiveHighlight
        height={data.beaconHeight}
        ringRadius={0.78}
        isHovered={isHovered}
        isCompleted={isCompleted}
        accentColor={data.accentColor}
      />
    </group>
  )
}

/* =========================================================
   PLAYGROUND: Cube, Hemisphere
========================================================= */

function PlayBlockCube() {
  const { data, groupRef, isHovered, isCompleted } = useRegisterShape('cube_01')

  return (
    <group ref={groupRef} position={data.position} rotation={data.rotation}>
      {/* True equal-sided 3D Cube (1.15 × 1.15 × 1.15) */}
      <mesh
        position={[0, 0.575, 0]}
        castShadow
        receiveShadow
        userData={{ learningId: data.id, solid: true }}
      >
        <boxGeometry args={[1.15, 1.15, 1.15]} />
        <meshStandardMaterial
          color={isHovered ? '#a78bfa' : '#8b5cf6'}
          emissive={isHovered ? '#00f5d4' : '#000000'}
          emissiveIntensity={isHovered ? 0.45 : 0}
          roughness={0.36}
        />
      </mesh>
      <Text
        position={[0, 0.58, 0.59]}
        fontSize={0.5}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        A
      </Text>
      <Text
        position={[0.59, 0.58, 0]}
        rotation={[0, Math.PI / 2, 0]}
        fontSize={0.5}
        color="#fef08a"
        anchorX="center"
        anchorY="middle"
      >
        B
      </Text>
      <Text
        position={[0, 0.58, -0.59]}
        rotation={[0, Math.PI, 0]}
        fontSize={0.5}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        C
      </Text>
      {isHovered && (
        <mesh position={[0, 0.575, 0]}>
          <boxGeometry args={[1.28, 1.28, 1.28]} />
          <meshBasicMaterial color="#00f5d4" transparent opacity={0.28} depthWrite={false} />
        </mesh>
      )}
      <InteractiveHighlight
        height={data.beaconHeight}
        ringRadius={0.9}
        isHovered={isHovered}
        isCompleted={isCompleted}
        accentColor={data.accentColor}
      />
    </group>
  )
}

function DomeSeatHemisphere() {
  const { data, groupRef, isHovered, isCompleted } = useRegisterShape('hemisphere_01')

  return (
    <group ref={groupRef} position={data.position} rotation={data.rotation}>
      {/* True 3D Hemisphere (upper half sphere resting flat-side down) */}
      <mesh
        position={[0, 0.02, 0]}
        castShadow
        receiveShadow
        userData={{ learningId: data.id, solid: true }}
      >
        <sphereGeometry args={[0.88, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial
          color={isHovered ? '#2dd4bf' : '#14b8a6'}
          emissive={isHovered ? '#00f5d4' : '#000000'}
          emissiveIntensity={isHovered ? 0.45 : 0}
          roughness={0.35}
        />
      </mesh>
      {/* Flat circular bottom rim accent */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
        <circleGeometry args={[0.88, 32]} />
        <meshStandardMaterial color="#0f766e" roughness={0.6} side={THREE.DoubleSide} />
      </mesh>
      {isHovered && (
        <mesh position={[0, 0.03, 0]}>
          <sphereGeometry args={[0.98, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshBasicMaterial color="#00f5d4" transparent opacity={0.25} depthWrite={false} />
        </mesh>
      )}
      <InteractiveHighlight
        height={data.beaconHeight}
        ringRadius={0.98}
        isHovered={isHovered}
        isCompleted={isCompleted}
        accentColor={data.accentColor}
      />
    </group>
  )
}

/* =========================================================
   GARDEN SHELTER: Triangle, Pentagon, Triangular Prism, Pyramid
========================================================= */

function PennantFlagTriangle() {
  const { data, groupRef, isHovered, isCompleted } = useRegisterShape('triangle_01')
  const triGeo = useMemo(() => createPolygonGeometry(3, 0.78, Math.PI / 2), [])

  useEffect(() => () => triGeo.dispose(), [triGeo])

  return (
    <group ref={groupRef} position={data.position} rotation={data.rotation}>
      {/* Pole (NOT highlighted) */}
      <mesh position={[0, 1.0, -0.05]} castShadow userData={{ solid: true }}>
        <cylinderGeometry args={[0.06, 0.07, 2.0, 10]} />
        <meshStandardMaterial color="#64748b" roughness={0.55} />
      </mesh>
      {/* Flat backing border */}
      <mesh position={[0, 1.56, -0.015]} scale={[1.1, 1.1, 1]}>
        <primitive object={triGeo} attach="geometry" />
        <meshStandardMaterial color="#ffffff" roughness={0.45} side={THREE.DoubleSide} />
      </mesh>
      {/* Highlighted flat 2D Triangle face */}
      <mesh
        position={[0, 1.56, 0.015]}
        userData={{ learningId: data.id, solid: true }}
      >
        <primitive object={triGeo} attach="geometry" />
        <meshStandardMaterial
          color={isHovered ? '#34d399' : '#10b981'}
          emissive={isHovered ? '#00f5d4' : '#000000'}
          emissiveIntensity={isHovered ? 0.55 : 0}
          roughness={0.4}
          side={THREE.DoubleSide}
        />
      </mesh>
      {isHovered && (
        <mesh position={[0, 1.56, 0.02]} scale={[1.18, 1.18, 1]}>
          <primitive object={triGeo} attach="geometry" />
          <meshBasicMaterial color="#00f5d4" transparent opacity={0.3} side={THREE.DoubleSide} />
        </mesh>
      )}
      <InteractiveHighlight
        height={data.beaconHeight}
        ringRadius={0.68}
        isHovered={isHovered}
        isCompleted={isCompleted}
        accentColor={data.accentColor}
      />
    </group>
  )
}

function BirdhousePentagon() {
  const { data, groupRef, isHovered, isCompleted } = useRegisterShape('pentagon_01')
  const pentGeo = useMemo(() => createPolygonGeometry(5, 0.72, Math.PI / 2), [])

  useEffect(() => () => pentGeo.dispose(), [pentGeo])

  return (
    <group ref={groupRef} position={data.position} rotation={data.rotation}>
      {/* Stand post (NOT highlighted) */}
      <mesh position={[0, 0.9, -0.18]} castShadow userData={{ solid: true }}>
        <cylinderGeometry args={[0.075, 0.085, 1.8, 10]} />
        <meshStandardMaterial color="#8d5c32" roughness={0.85} />
      </mesh>
      {/* Box body behind panel */}
      <mesh position={[0, 1.56, -0.22]} castShadow>
        <boxGeometry args={[1.05, 0.95, 0.36]} />
        <meshStandardMaterial color="#c2a382" roughness={0.82} />
      </mesh>
      {/* Highlighted flat 2D Pentagon front face */}
      <mesh
        position={[0, 1.56, 0.01]}
        userData={{ learningId: data.id, solid: true }}
      >
        <primitive object={pentGeo} attach="geometry" />
        <meshStandardMaterial
          color={isHovered ? '#818cf8' : '#6366f1'}
          emissive={isHovered ? '#00f5d4' : '#000000'}
          emissiveIntensity={isHovered ? 0.55 : 0}
          roughness={0.42}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Tiny bird entry hole */}
      <mesh position={[0, 1.58, 0.03]}>
        <circleGeometry args={[0.14, 18]} />
        <meshStandardMaterial color="#1e1b4b" roughness={0.9} />
      </mesh>
      {isHovered && (
        <mesh position={[0, 1.56, 0.02]} scale={[1.12, 1.12, 1]}>
          <primitive object={pentGeo} attach="geometry" />
          <meshBasicMaterial color="#00f5d4" transparent opacity={0.3} side={THREE.DoubleSide} />
        </mesh>
      )}
      <InteractiveHighlight
        height={data.beaconHeight}
        ringRadius={0.76}
        isHovered={isHovered}
        isCompleted={isCompleted}
        accentColor={data.accentColor}
      />
    </group>
  )
}

function ReadingTentTriPrism() {
  const { data, groupRef, isHovered, isCompleted } = useRegisterShape('tri_prism_01')
  const prismGeo = useMemo(() => createTriangularPrismGeometry(1.75, 1.35, 2.25), [])

  useEffect(() => () => prismGeo.dispose(), [prismGeo])

  return (
    <group ref={groupRef} position={data.position} rotation={data.rotation}>
      {/* True 3D Triangular Prism reading tent */}
      <mesh
        position={[0, 0.02, 0]}
        castShadow
        receiveShadow
        userData={{ learningId: data.id, solid: true }}
      >
        <primitive object={prismGeo} attach="geometry" />
        <meshStandardMaterial
          color={isHovered ? '#fb923c' : '#f97316'}
          emissive={isHovered ? '#00f5d4' : '#000000'}
          emissiveIntensity={isHovered ? 0.4 : 0}
          roughness={0.48}
        />
      </mesh>
      {isHovered && (
        <mesh position={[0, 0.02, 0]} scale={[1.07, 1.07, 1.05]}>
          <primitive object={prismGeo} attach="geometry" />
          <meshBasicMaterial color="#00f5d4" transparent opacity={0.25} depthWrite={false} />
        </mesh>
      )}
      <InteractiveHighlight
        height={data.beaconHeight}
        ringRadius={1.32}
        isHovered={isHovered}
        isCompleted={isCompleted}
        accentColor={data.accentColor}
      />
    </group>
  )
}

function GoldenPyramid() {
  const { data, groupRef, isHovered, isCompleted } = useRegisterShape('pyramid_01')

  return (
    <group ref={groupRef} position={data.position} rotation={data.rotation}>
      {/* Low stone pedestal (NOT highlighted — only the pyramid body is!) */}
      <mesh position={[0, 0.14, 0]} castShadow receiveShadow userData={{ solid: true }}>
        <boxGeometry args={[1.52, 0.28, 1.52]} />
        <meshStandardMaterial color="#94a3b8" roughness={0.85} />
      </mesh>
      {/* True 3D Square-Based Pyramid (4-sided cone rotated 45°) */}
      <mesh
        position={[0, 1.06, 0]}
        rotation={[0, Math.PI / 4, 0]}
        castShadow
        receiveShadow
        userData={{ learningId: data.id, solid: true }}
      >
        <coneGeometry args={[0.92, 1.56, 4]} />
        <meshStandardMaterial
          color={isHovered ? '#fde047' : '#eab308'}
          emissive={isHovered ? '#00f5d4' : '#000000'}
          emissiveIntensity={isHovered ? 0.45 : 0}
          roughness={0.32}
          metalness={0.22}
        />
      </mesh>
      {isHovered && (
        <mesh position={[0, 1.06, 0]} rotation={[0, Math.PI / 4, 0]}>
          <coneGeometry args={[1.0, 1.66, 4]} />
          <meshBasicMaterial color="#00f5d4" transparent opacity={0.25} depthWrite={false} />
        </mesh>
      )}
      <InteractiveHighlight
        height={data.beaconHeight}
        ringRadius={1.0}
        isHovered={isHovered}
        isCompleted={isCompleted}
        accentColor={data.accentColor}
      />
    </group>
  )
}

export default function ZoneShapes() {
  return (
    <group>
      {/* Park Entrance */}
      <StopSignOctagon />
      <SquareTileBoard />
      <WoodenCrateCuboid />

      {/* Nature Garden */}
      <GardenOvalPlaque />
      <BeeHotelHexagon />

      {/* Playground */}
      <PlayBlockCube />
      <DomeSeatHemisphere />

      {/* Garden Shelter */}
      <PennantFlagTriangle />
      <BirdhousePentagon />
      <ReadingTentTriPrism />
      <GoldenPyramid />
    </group>
  )
}
