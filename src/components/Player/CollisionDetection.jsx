/* eslint-disable react-refresh/only-export-components */
import { PARK_BOUNDS, STATIC_COLLIDERS } from '../../data/parkLayout'
import { LEARNING_OBJECTS } from '../../data/learningObjects'

/**
 * All circular colliders (static props + interactive learning objects).
 * Separated into a pure helper module so both desktop movement and future VR
 * locomotion can share the exact same boundary & obstacle logic.
 */
export const ALL_COLLIDERS = [
  ...STATIC_COLLIDERS,
  ...LEARNING_OBJECTS.map((obj) => obj.collider),
]

/**
 * Resolves a player's proposed XZ position against park boundaries and solid circular colliders.
 * Uses iterative push-out so sliding smoothly along obstacles feels natural.
 */
export function resolvePlayerCollisions(nextX, nextZ, playerRadius = 0.55) {
  let x = nextX
  let z = nextZ

  // Clamp inside park fence boundaries
  x = Math.max(PARK_BOUNDS.minX, Math.min(PARK_BOUNDS.maxX, x))
  z = Math.max(PARK_BOUNDS.minZ, Math.min(PARK_BOUNDS.maxZ, z))

  // Two relaxation passes handle corner overlaps cleanly
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 0; i < ALL_COLLIDERS.length; i++) {
      const col = ALL_COLLIDERS[i]
      if (col.type !== 'circle') continue

      const dx = x - col.x
      const dz = z - col.z
      const minDist = playerRadius + col.radius
      const distSq = dx * dx + dz * dz

      if (distSq < minDist * minDist) {
        const dist = Math.sqrt(distSq)
        if (dist > 0.0001) {
          const push = minDist - dist
          x += (dx / dist) * push
          z += (dz / dist) * push
        } else {
          // Deterministic nudge if perfectly overlapping center
          z += minDist
        }
      }
    }

    x = Math.max(PARK_BOUNDS.minX, Math.min(PARK_BOUNDS.maxX, x))
    z = Math.max(PARK_BOUNDS.minZ, Math.min(PARK_BOUNDS.maxZ, z))
  }

  return { x, z }
}

export default function CollisionDetection() {
  // Logic-only module exports resolvePlayerCollisions and ALL_COLLIDERS;
  // renders nothing in the 3D scene.
  return null
}
