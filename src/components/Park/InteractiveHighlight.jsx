import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

/**
 * Reusable floating beacon & ground ring for interactive learning objects.
 * Shows a pulsing golden star-diamond when undiscovered, bright teal while hovered,
 * and a calm green halo when mastered.
 */
export default function InteractiveHighlight({
  height = 2.5,
  ringRadius = 0.9,
  isHovered = false,
  isCompleted = false,
  accentColor = '#facc15',
}) {
  const beaconRef = useRef(null)
  const ringRef = useRef(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (beaconRef.current) {
      beaconRef.current.position.y = height + Math.sin(t * 2.6) * 0.16
      beaconRef.current.rotation.y = t * (isHovered ? 2.4 : 1.0)
      const pulse = isHovered ? 1.28 + Math.sin(t * 8) * 0.1 : 1.0
      beaconRef.current.scale.setScalar(pulse)
    }
    if (ringRef.current) {
      const ringPulse = isHovered
        ? 1.12 + Math.sin(t * 7) * 0.06
        : 1.0 + Math.sin(t * 2.2) * 0.03
      ringRef.current.scale.set(ringPulse, ringPulse, 1)
    }
  })

  const activeColor = isHovered
    ? '#00f5d4'
    : isCompleted
      ? '#22c55e'
      : accentColor

  return (
    <group>
      {/* Ground selection / discovery ring */}
      <mesh
        ref={ringRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.04, 0]}
        receiveShadow={false}
      >
        <ringGeometry args={[ringRadius, ringRadius + 0.16, 40]} />
        <meshBasicMaterial
          color={activeColor}
          transparent
          opacity={isHovered ? 0.95 : isCompleted ? 0.55 : 0.65}
        />
      </mesh>

      {/* Soft inner glow disc when hovered */}
      {isHovered && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.035, 0]}>
          <circleGeometry args={[ringRadius, 36]} />
          <meshBasicMaterial color="#00f5d4" transparent opacity={0.18} />
        </mesh>
      )}

      {/* Floating beacon marker */}
      <group ref={beaconRef} position={[0, height, 0]}>
        {isCompleted ? (
          <mesh>
            <torusGeometry args={[0.2, 0.055, 12, 24]} />
            <meshStandardMaterial
              color="#22c55e"
              emissive="#16a34a"
              emissiveIntensity={0.65}
              roughness={0.3}
            />
          </mesh>
        ) : (
          <mesh>
            <octahedronGeometry args={[0.22, 0]} />
            <meshStandardMaterial
              color={activeColor}
              emissive={activeColor}
              emissiveIntensity={isHovered ? 0.95 : 0.55}
              roughness={0.2}
              metalness={0.15}
            />
          </mesh>
        )}
      </group>
    </group>
  )
}
