import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { interactionRegistry } from '../../context/InteractionRegistry'
import { useGame } from '../../context/GameContext'

const CENTER_NDC = new THREE.Vector2(0, 0)
const MAX_RAY_DISTANCE = 7.0

/**
 * Casts a ray from the centre of the player's camera each frame (throttled state updates).
 * Respects occlusion against meshes tagged `userData.solid = true` and only highlights
 * registered learning objects within their configured `interactDistance`.
 *
 * Also handles zero-latency clean un-highlighting when looking away or leaving 'playing'.
 */
export default function ObjectDetection() {
  const { camera, scene } = useThree()
  const { phase, setHoveredObjectId } = useGame()
  const raycasterRef = useRef(new THREE.Raycaster())
  const lastHoveredRef = useRef(null)
  const solidCacheRef = useRef([])
  const cacheTimeRef = useRef(0)

  // Clear highlight when not actively exploring
  useEffect(() => {
    if (phase !== 'playing' && lastHoveredRef.current !== null) {
      lastHoveredRef.current = null
      setHoveredObjectId(null)
    }
  }, [phase, setHoveredObjectId])

  useFrame((state) => {
    if (phase !== 'playing') return

    const raycaster = raycasterRef.current
    raycaster.near = 0.1
    raycaster.far = MAX_RAY_DISTANCE
    raycaster.setFromCamera(CENTER_NDC, camera)

    // Collect interactive meshes from central registry
    const interactables = interactionRegistry.getInteractableMeshes()
    if (interactables.length === 0) {
      if (lastHoveredRef.current !== null) {
        lastHoveredRef.current = null
        setHoveredObjectId(null)
      }
      return
    }

    // Refresh solid-blocker mesh list periodically (scene props are static)
    const now = state.clock.elapsedTime
    if (now - cacheTimeRef.current > 2.0 || solidCacheRef.current.length === 0) {
      const solids = []
      scene.traverse((obj) => {
        if (obj.isMesh && obj.userData?.solid && !obj.userData?.learningId) {
          solids.push(obj)
        }
      })
      solidCacheRef.current = solids
      cacheTimeRef.current = now
    }

    const hitTargets = [...interactables, ...solidCacheRef.current]
    const hits = raycaster.intersectObjects(hitTargets, false)

    let detectedId = null
    if (hits.length > 0) {
      const nearest = hits[0]
      const candidateId = nearest.object.userData?.learningId
      if (candidateId) {
        const meta = interactionRegistry.getMetadata(candidateId)
        const maxDist = meta?.interactDistance ?? 6.5
        if (nearest.distance <= maxDist) {
          detectedId = candidateId
        }
      }
    }

    // Only update React state when the detected target actually changes
    if (detectedId !== lastHoveredRef.current) {
      lastHoveredRef.current = detectedId
      setHoveredObjectId(detectedId)
    }
  })

  return null
}
