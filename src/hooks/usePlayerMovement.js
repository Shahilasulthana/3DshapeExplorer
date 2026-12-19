import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { PLAYER_CONFIG } from '../data/parkLayout'
import { resolvePlayerCollisions } from '../components/Player/CollisionDetection'

/**
 * Handles smooth WASD keyboard movement relative to the camera's horizontal facing,
 * keeping eye height constant and respecting park boundaries & collisions.
 */
export function usePlayerMovement({ enabled }) {
  const keysRef = useRef({
    forward: false,
    backward: false,
    left: false,
    right: false,
    sprint: false,
    turnLeft: false,
    turnRight: false,
  })

  // Pre-allocated vectors to avoid GC churn inside useFrame
  const forwardVec = useRef(new THREE.Vector3())
  const rightVec = useRef(new THREE.Vector3())
  const moveVec = useRef(new THREE.Vector3())
  const upVec = useRef(new THREE.Vector3(0, 1, 0))

  useEffect(() => {
    const clearKeys = () => {
      const k = keysRef.current
      k.forward = false
      k.backward = false
      k.left = false
      k.right = false
      k.sprint = false
      k.turnLeft = false
      k.turnRight = false
    }

    const onKeyDown = (event) => {
      const tag = event.target?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return

      switch (event.code) {
        case 'KeyW':
        case 'ArrowUp':
          keysRef.current.forward = true
          break
        case 'KeyS':
        case 'ArrowDown':
          keysRef.current.backward = true
          break
        case 'KeyA':
          keysRef.current.left = true
          break
        case 'KeyD':
          keysRef.current.right = true
          break
        case 'ArrowLeft':
          keysRef.current.turnLeft = true
          break
        case 'ArrowRight':
          keysRef.current.turnRight = true
          break
        case 'ShiftLeft':
        case 'ShiftRight':
          keysRef.current.sprint = true
          break
        default:
          break
      }
    }

    const onKeyUp = (event) => {
      switch (event.code) {
        case 'KeyW':
        case 'ArrowUp':
          keysRef.current.forward = false
          break
        case 'KeyS':
        case 'ArrowDown':
          keysRef.current.backward = false
          break
        case 'KeyA':
          keysRef.current.left = false
          break
        case 'KeyD':
          keysRef.current.right = false
          break
        case 'ArrowLeft':
          keysRef.current.turnLeft = false
          break
        case 'ArrowRight':
          keysRef.current.turnRight = false
          break
        case 'ShiftLeft':
        case 'ShiftRight':
          keysRef.current.sprint = false
          break
        default:
          break
      }
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    window.addEventListener('blur', clearKeys)

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', clearKeys)
    }
  }, [])

  // Reset held keys when movement is disabled (e.g., panel opens)
  useEffect(() => {
    if (!enabled) {
      const k = keysRef.current
      k.forward = false
      k.backward = false
      k.left = false
      k.right = false
      k.sprint = false
      k.turnLeft = false
      k.turnRight = false
    }
  }, [enabled])

  const updateMovement = (camera, delta, yawRef) => {
    if (!enabled) return

    const dt = Math.min(delta, 0.05)
    const keys = keysRef.current

    // Optional keyboard turning via Left/Right arrow keys for accessibility
    const turnSpeed = 1.9
    if (keys.turnLeft) yawRef.current += turnSpeed * dt
    if (keys.turnRight) yawRef.current -= turnSpeed * dt

    const moveZ = (keys.forward ? 1 : 0) - (keys.backward ? 1 : 0)
    const moveX = (keys.right ? 1 : 0) - (keys.left ? 1 : 0)

    if (moveZ === 0 && moveX === 0) {
      // Keep constant eye height even while idle
      camera.position.y = PLAYER_CONFIG.eyeHeight
      return
    }

    // Horizontal forward vector projected onto XZ plane
    forwardVec.current.set(-Math.sin(yawRef.current), 0, -Math.cos(yawRef.current))
    rightVec.current.crossVectors(forwardVec.current, upVec.current).normalize()

    moveVec.current
      .set(0, 0, 0)
      .addScaledVector(forwardVec.current, moveZ)
      .addScaledVector(rightVec.current, moveX)

    if (moveVec.current.lengthSq() > 0) {
      moveVec.current.normalize()
    }

    const speed =
      PLAYER_CONFIG.speed * (keys.sprint ? PLAYER_CONFIG.sprintMultiplier : 1)

    const nextX = camera.position.x + moveVec.current.x * speed * dt
    const nextZ = camera.position.z + moveVec.current.z * speed * dt

    const resolved = resolvePlayerCollisions(nextX, nextZ, PLAYER_CONFIG.radius)
    camera.position.set(resolved.x, PLAYER_CONFIG.eyeHeight, resolved.z)
  }

  return { updateMovement }
}
