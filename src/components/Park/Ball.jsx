import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { LEARNING_OBJECTS_BY_ID } from '../../data/learningObjects'
import { interactionRegistry } from '../../context/InteractionRegistry'
import { useGame } from '../../context/GameContext'
import InteractiveHighlight from './InteractiveHighlight'

/**
 * Generates a cheerful striped beach-ball CanvasTexture (zero external assets).
 */
function createBallTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 128
  const ctx = canvas.getContext('2d')

  const colors = ['#ff595e', '#ffca3a', '#1982c4', '#ffffff', '#8ac926', '#ff924c']
  const stripeW = canvas.width / colors.length
  colors.forEach((c, i) => {
    ctx.fillStyle = c
    ctx.fillRect(i * stripeW, 0, stripeW + 1, canvas.height)
  })

  // Polar caps
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, canvas.width, 16)
  ctx.fillRect(0, canvas.height - 16, canvas.width, 16)

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

export default function Ball() {
  const data = LEARNING_OBJECTS_BY_ID.ball_01
  const groupRef = useRef(null)
  const ballRef = useRef(null)
  const { hoveredObjectId, progress } = useGame()
  const isHovered = hoveredObjectId === data.id
  const isCompleted = progress.completedIds.includes(data.id)
  const ballTex = useMemo(() => createBallTexture(), [])

  useEffect(() => {
    return () => ballTex.dispose()
  }, [ballTex])

  useEffect(() => {
    interactionRegistry.register(data.id, data, () => groupRef.current)
    return () => interactionRegistry.unregister(data.id)
  }, [data])

  useFrame((state, delta) => {
    if (!ballRef.current) return
    const t = state.clock.elapsedTime
    ballRef.current.rotation.y += delta * (isHovered ? 1.4 : 0.45)
    ballRef.current.position.y = 0.56 + (isHovered ? Math.abs(Math.sin(t * 5)) * 0.14 : 0)
  })

  return (
    <group ref={groupRef} position={data.position} rotation={data.rotation}>
      {/* Interactive playground ball */}
      <mesh
        ref={ballRef}
        position={[0, 0.56, 0]}
        castShadow
        receiveShadow
        userData={{ learningId: data.id, solid: true }}
      >
        <sphereGeometry args={[0.56, 32, 24]} />
        <meshStandardMaterial
          map={ballTex}
          emissive={isHovered ? '#00f5d4' : '#000000'}
          emissiveIntensity={isHovered ? 0.35 : 0}
          roughness={0.28}
          metalness={0.05}
        />
      </mesh>

      {/* Soft glowing aura sphere when hovered */}
      {isHovered && (
        <mesh position={[0, 0.62, 0]}>
          <sphereGeometry args={[0.65, 24, 20]} />
          <meshBasicMaterial
            color="#00f5d4"
            transparent
            opacity={0.2}
            depthWrite={false}
          />
        </mesh>
      )}

      <InteractiveHighlight
        height={data.beaconHeight}
        ringRadius={0.82}
        isHovered={isHovered}
        isCompleted={isCompleted}
        accentColor="#ff595e"
      />
    </group>
  )
}
