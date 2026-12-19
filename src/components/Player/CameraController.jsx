/* eslint-disable react-hooks/immutability */
import { useEffect, useRef } from 'react'
import { useThree } from '@react-three/fiber'
import { PLAYER_CONFIG } from '../../data/parkLayout'
import { useGame } from '../../context/GameContext'

const MAX_PITCH = Math.PI / 2 - 0.12
const MIN_PITCH = -Math.PI / 2 + 0.18
const POINTER_SENSITIVITY = 0.0022
const DRAG_SENSITIVITY = 0.0045

/**
 * First-person camera controller.
 * Supports Pointer Lock for smooth mouse-look, plus click-and-drag fallback
 * when pointer lock is unavailable or released.
 */
export default function CameraController({ yawRef, pitchRef }) {
  const { camera, gl } = useThree()
  const { phase, isPointerLocked, setIsPointerLocked, playerResetToken } = useGame()
  const isDraggingRef = useRef(false)
  const lastMouseRef = useRef({ x: 0, y: 0 })
  const phaseRef = useRef(phase)

  useEffect(() => {
    phaseRef.current = phase
  }, [phase])

  // Initialize and reset camera spawn position/orientation
  useEffect(() => {
    camera.rotation.order = 'YXZ'
    camera.position.set(...PLAYER_CONFIG.spawnPosition)
    yawRef.current = PLAYER_CONFIG.spawnYaw
    pitchRef.current = -0.05
    camera.rotation.set(pitchRef.current, yawRef.current, 0)
  }, [camera, yawRef, pitchRef, playerResetToken])

  // Pointer lock & mouse-look event listeners
  useEffect(() => {
    const domElement = gl.domElement

    const handlePointerLockChange = () => {
      const locked = document.pointerLockElement === domElement
      setIsPointerLocked(locked)
    }

    const handlePointerLockError = () => {
      setIsPointerLocked(false)
    }

    const handleMouseMove = (event) => {
      if (phaseRef.current !== 'playing') return

      if (document.pointerLockElement === domElement) {
        yawRef.current -= event.movementX * POINTER_SENSITIVITY
        pitchRef.current = Math.max(
          MIN_PITCH,
          Math.min(MAX_PITCH, pitchRef.current - event.movementY * POINTER_SENSITIVITY)
        )
      } else if (isDraggingRef.current) {
        const dx = event.clientX - lastMouseRef.current.x
        const dy = event.clientY - lastMouseRef.current.y
        lastMouseRef.current = { x: event.clientX, y: event.clientY }
        yawRef.current -= dx * DRAG_SENSITIVITY
        pitchRef.current = Math.max(
          MIN_PITCH,
          Math.min(MAX_PITCH, pitchRef.current - dy * DRAG_SENSITIVITY)
        )
      }
    }

    const handleMouseDown = (event) => {
      if (phaseRef.current !== 'playing') return
      if (event.button !== 0) return

      isDraggingRef.current = true
      lastMouseRef.current = { x: event.clientX, y: event.clientY }
    }

    const handleMouseUp = () => {
      isDraggingRef.current = false
    }

    const handleDoubleClick = () => {
      if (phaseRef.current !== 'playing') return
      if (document.pointerLockElement !== domElement) {
        domElement.requestPointerLock?.()
      }
    }

    document.addEventListener('pointerlockchange', handlePointerLockChange)
    document.addEventListener('pointerlockerror', handlePointerLockError)
    window.addEventListener('mousemove', handleMouseMove)
    domElement.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)
    domElement.addEventListener('dblclick', handleDoubleClick)

    return () => {
      document.removeEventListener('pointerlockchange', handlePointerLockChange)
      document.removeEventListener('pointerlockerror', handlePointerLockError)
      window.removeEventListener('mousemove', handleMouseMove)
      domElement.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      domElement.removeEventListener('dblclick', handleDoubleClick)
    }
  }, [gl, yawRef, pitchRef, setIsPointerLocked])

  // Ensure pointer lock exits cleanly when leaving active exploration
  useEffect(() => {
    if (phase !== 'playing' && isPointerLocked && document.pointerLockElement) {
      document.exitPointerLock?.()
    }
  }, [phase, isPointerLocked])

  return null
}
