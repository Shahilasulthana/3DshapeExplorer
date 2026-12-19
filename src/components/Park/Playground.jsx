import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { DECORATIVE_ROCKS } from '../../data/parkLayout'

function Slide() {
  return (
    <group position={[-2.8, 0, -15.2]}>
      {[
        [-0.6, -0.6],
        [0.6, -0.6],
        [-0.6, 0.6],
        [0.6, 0.6],
      ].map(([x, z], idx) => (
        <mesh key={idx} position={[x, 1.05, z]} castShadow userData={{ solid: true }}>
          <cylinderGeometry args={[0.075, 0.075, 2.1, 10]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.55} />
        </mesh>
      ))}
      <mesh position={[0, 1.35, 0]} castShadow receiveShadow userData={{ solid: true }}>
        <boxGeometry args={[1.45, 0.14, 1.45]} />
        <meshStandardMaterial color="#3b82f6" roughness={0.55} />
      </mesh>
      <mesh position={[0, 2.45, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[1.25, 0.85, 4]} />
        <meshStandardMaterial color="#ef4444" roughness={0.5} />
      </mesh>
      <mesh position={[0, 1.72, -0.65]} castShadow>
        <boxGeometry args={[1.3, 0.08, 0.08]} />
        <meshStandardMaterial color="#facc15" roughness={0.5} />
      </mesh>
      {[0.32, 0.66, 1.0].map((y, idx) => (
        <mesh key={idx} position={[-0.78, y, 0]} castShadow>
          <boxGeometry args={[0.08, 0.06, 0.72]} />
          <meshStandardMaterial color="#facc15" roughness={0.5} />
        </mesh>
      ))}
      <mesh
        position={[1.75, 0.72, 0]}
        rotation={[0, 0, -0.52]}
        castShadow
        receiveShadow
        userData={{ solid: true }}
      >
        <boxGeometry args={[2.55, 0.12, 0.82]} />
        <meshStandardMaterial color="#ffca3a" roughness={0.35} />
      </mesh>
      {[-0.42, 0.42].map((z, idx) => (
        <mesh
          key={idx}
          position={[1.75, 0.86, z]}
          rotation={[0, 0, -0.52]}
          castShadow
        >
          <boxGeometry args={[2.55, 0.18, 0.08]} />
          <meshStandardMaterial color="#ef4444" roughness={0.45} />
        </mesh>
      ))}
    </group>
  )
}

function Seesaw() {
  const plankRef = useRef(null)

  useFrame((state) => {
    if (plankRef.current) {
      plankRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 1.1) * 0.16
    }
  })

  return (
    <group position={[3.4, 0, -15.0]}>
      <mesh position={[0, 0.34, 0]} castShadow userData={{ solid: true }}>
        <cylinderGeometry args={[0.16, 0.24, 0.68, 12]} />
        <meshStandardMaterial color="#6366f1" roughness={0.5} />
      </mesh>
      <group ref={plankRef} position={[0, 0.68, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[3.1, 0.12, 0.38]} />
          <meshStandardMaterial color="#ec4899" roughness={0.45} />
        </mesh>
        <mesh position={[-1.32, 0.1, 0]} castShadow>
          <boxGeometry args={[0.42, 0.08, 0.42]} />
          <meshStandardMaterial color="#facc15" roughness={0.45} />
        </mesh>
        <mesh position={[1.32, 0.1, 0]} castShadow>
          <boxGeometry args={[0.42, 0.08, 0.42]} />
          <meshStandardMaterial color="#38bdf8" roughness={0.45} />
        </mesh>
      </group>
    </group>
  )
}

function SwingSet() {
  const swing1Ref = useRef(null)
  const swing2Ref = useRef(null)

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (swing1Ref.current) swing1Ref.current.rotation.x = Math.sin(t * 1.4) * 0.18
    if (swing2Ref.current) swing2Ref.current.rotation.x = Math.sin(t * 1.4 + 1.8) * 0.14
  })

  return (
    <group position={[0.2, 0, -18.8]}>
      <mesh position={[0, 2.75, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 4.3, 12]} />
        <meshStandardMaterial color="#22c55e" roughness={0.45} />
      </mesh>
      {[-2.0, 2.0].map((x, idx) => (
        <group key={idx} position={[x, 0, 0]}>
          <mesh position={[0, 1.38, -0.58]} rotation={[0.38, 0, 0]} castShadow userData={{ solid: true }}>
            <cylinderGeometry args={[0.075, 0.085, 3.0, 10]} />
            <meshStandardMaterial color="#16a34a" roughness={0.5} />
          </mesh>
          <mesh position={[0, 1.38, 0.58]} rotation={[-0.38, 0, 0]} castShadow userData={{ solid: true }}>
            <cylinderGeometry args={[0.075, 0.085, 3.0, 10]} />
            <meshStandardMaterial color="#16a34a" roughness={0.5} />
          </mesh>
        </group>
      ))}
      <group ref={swing1Ref} position={[-0.75, 2.72, 0]}>
        <mesh position={[-0.24, -1.0, 0]}>
          <cylinderGeometry args={[0.015, 0.015, 2.0, 6]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.5} roughness={0.3} />
        </mesh>
        <mesh position={[0.24, -1.0, 0]}>
          <cylinderGeometry args={[0.015, 0.015, 2.0, 6]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.5} roughness={0.3} />
        </mesh>
        <mesh position={[0, -2.0, 0]} castShadow>
          <boxGeometry args={[0.56, 0.07, 0.3]} />
          <meshStandardMaterial color="#ff595e" roughness={0.45} />
        </mesh>
      </group>
      <group ref={swing2Ref} position={[0.75, 2.72, 0]}>
        <mesh position={[-0.24, -1.0, 0]}>
          <cylinderGeometry args={[0.015, 0.015, 2.0, 6]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.5} roughness={0.3} />
        </mesh>
        <mesh position={[0.24, -1.0, 0]}>
          <cylinderGeometry args={[0.015, 0.015, 2.0, 6]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.5} roughness={0.3} />
        </mesh>
        <mesh position={[0, -2.0, 0]} castShadow>
          <boxGeometry args={[0.56, 0.07, 0.3]} />
          <meshStandardMaterial color="#facc15" roughness={0.45} />
        </mesh>
      </group>
    </group>
  )
}

/**
 * Open, sunlit wooden pergola for the Garden Shelter zone (East).
 * Framed clearly with 4 outer corner posts so kids walk freely inside.
 */
function GardenShelterPergola() {
  const posts = [
    [13.6, -5.0],
    [18.8, -5.0],
    [13.6, 5.0],
    [18.8, 5.0],
  ]

  return (
    <group>
      {posts.map(([x, z], idx) => (
        <mesh key={idx} position={[x, 2.1, z]} castShadow userData={{ solid: true }}>
          <boxGeometry args={[0.28, 4.2, 0.28]} />
          <meshStandardMaterial color="#9a6b3e" roughness={0.85} />
        </mesh>
      ))}
      <mesh position={[16.2, 4.25, -5.0]} castShadow>
        <boxGeometry args={[5.8, 0.24, 0.3]} />
        <meshStandardMaterial color="#b07d4f" roughness={0.82} />
      </mesh>
      <mesh position={[16.2, 4.25, 5.0]} castShadow>
        <boxGeometry args={[5.8, 0.24, 0.3]} />
        <meshStandardMaterial color="#b07d4f" roughness={0.82} />
      </mesh>
      <mesh position={[13.6, 4.25, 0]} castShadow>
        <boxGeometry args={[0.3, 0.24, 10.6]} />
        <meshStandardMaterial color="#b07d4f" roughness={0.82} />
      </mesh>
      <mesh position={[18.8, 4.25, 0]} castShadow>
        <boxGeometry args={[0.3, 0.24, 10.6]} />
        <meshStandardMaterial color="#b07d4f" roughness={0.82} />
      </mesh>
      {[-3.6, -1.8, 0, 1.8, 3.6].map((z, idx) => (
        <mesh key={idx} position={[16.2, 4.44, z]} castShadow>
          <boxGeometry args={[6.1, 0.14, 0.24]} />
          <meshStandardMaterial color="#d4a373" roughness={0.8} />
        </mesh>
      ))}
    </group>
  )
}

function DecorativeRocks() {
  return (
    <group>
      {DECORATIVE_ROCKS.map((rock) => (
        <mesh
          key={rock.id}
          position={[rock.position[0], rock.scale[1] * 0.48, rock.position[2]]}
          rotation={[0, rock.rotation, 0]}
          scale={rock.scale}
          castShadow
          receiveShadow
          userData={{ solid: true }}
        >
          <dodecahedronGeometry args={[0.68, 0]} />
          <meshStandardMaterial color="#9aa3ad" roughness={0.92} />
        </mesh>
      ))}
    </group>
  )
}

function ParkFence() {
  const half = 27
  const postPositions = []
  for (let i = -half; i <= half; i += 4.5) {
    postPositions.push(i)
  }

  const sides = [
    { position: [0, 0, -half], rotation: [0, 0, 0] },
    { position: [0, 0, half], rotation: [0, 0, 0] },
    { position: [-half, 0, 0], rotation: [0, Math.PI / 2, 0] },
    { position: [half, 0, 0], rotation: [0, Math.PI / 2, 0] },
  ]

  return (
    <group>
      {sides.map((side, sIdx) => (
        <group key={sIdx} position={side.position} rotation={side.rotation}>
          <mesh position={[0, 0.45, 0]} receiveShadow>
            <boxGeometry args={[half * 2, 0.1, 0.08]} />
            <meshStandardMaterial color="#d4a373" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.9, 0]} receiveShadow>
            <boxGeometry args={[half * 2, 0.1, 0.08]} />
            <meshStandardMaterial color="#d4a373" roughness={0.85} />
          </mesh>
          {postPositions.map((x) => (
            <mesh key={x} position={[x, 0.62, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.18, 1.24, 0.18]} />
              <meshStandardMaterial color="#b07d4f" roughness={0.88} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  )
}

function Cloud({ position, scale = 1, speed = 0.25 }) {
  const ref = useRef(null)
  const startX = position[0]

  useFrame((state) => {
    if (ref.current) {
      ref.current.position.x = startX + Math.sin(state.clock.elapsedTime * speed * 0.25) * 3.5
    }
  })

  return (
    <group ref={ref} position={position} scale={[scale, scale, scale]}>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[1.6, 12, 10]} />
        <meshStandardMaterial color="#ffffff" roughness={0.95} />
      </mesh>
      <mesh position={[1.5, -0.25, 0.1]}>
        <sphereGeometry args={[1.25, 12, 10]} />
        <meshStandardMaterial color="#ffffff" roughness={0.95} />
      </mesh>
      <mesh position={[-1.45, -0.2, -0.1]}>
        <sphereGeometry args={[1.3, 12, 10]} />
        <meshStandardMaterial color="#f8fbff" roughness={0.95} />
      </mesh>
      <mesh position={[0.5, 0.7, -0.2]}>
        <sphereGeometry args={[1.15, 12, 10]} />
        <meshStandardMaterial color="#ffffff" roughness={0.95} />
      </mesh>
    </group>
  )
}

export function SkyDecor() {
  return (
    <group>
      <mesh position={[30, 28, -36]}>
        <sphereGeometry args={[4.4, 24, 24]} />
        <meshBasicMaterial color="#ffe066" />
      </mesh>
      <mesh position={[30, 28, -36]}>
        <sphereGeometry args={[5.8, 20, 20]} />
        <meshBasicMaterial color="#fff3b0" transparent opacity={0.32} />
      </mesh>

      <Cloud position={[-16, 16, -24]} scale={1.25} speed={0.28} />
      <Cloud position={[12, 19, -28]} scale={1.45} speed={0.22} />
      <Cloud position={[-24, 14, 2]} scale={1.15} speed={0.32} />
      <Cloud position={[22, 15, -4]} scale={1.1} speed={0.2} />
      <Cloud position={[0, 18, 22]} scale={1.25} speed={0.24} />
    </group>
  )
}

export default function Playground() {
  return (
    <group>
      <Slide />
      <Seesaw />
      <SwingSet />
      <GardenShelterPergola />
      <DecorativeRocks />
      <ParkFence />
    </group>
  )
}
