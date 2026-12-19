/* eslint-disable react-hooks/immutability */
import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { PLAYER_CONFIG } from '../../data/parkLayout'
import { getZoneForPosition } from '../../data/learningObjects'
import { useGame } from '../../context/GameContext'
import { usePlayerMovement } from '../../hooks/usePlayerMovement'
import CameraController from './CameraController'
import ObjectDetection from '../Learning/ObjectDetection'

/**
 * Coordinates player navigation, camera orientation, object detection, zone tracking, and
 * keyboard-based interaction bindings (E to interact, B for Shape Book, ESC to pause/close).
 */
export default function PlayerController() {
  const { camera } = useThree()
  const {
    phase,
    hoveredObjectId,
    interactWithObject,
    closeLearningPanel,
    closeBook,
    toggleBook,
    pauseGame,
    resumeGame,
    playerResetToken,
    setCurrentZone,
  } = useGame()

  const yawRef = useRef(PLAYER_CONFIG.spawnYaw)
  const pitchRef = useRef(-0.05)
  const wasWelcomeRef = useRef(true)
  const lastZoneIdRef = useRef('entrance')

  const { updateMovement } = usePlayerMovement({
    enabled: phase === 'playing',
  })

  // Snap smoothly back to child eye-height spawn when leaving the welcome screen
  useEffect(() => {
    if (phase === 'playing' && wasWelcomeRef.current) {
      wasWelcomeRef.current = false
      camera.rotation.order = 'YXZ'
      camera.position.set(...PLAYER_CONFIG.spawnPosition)
      yawRef.current = PLAYER_CONFIG.spawnYaw
      pitchRef.current = -0.05
      camera.rotation.set(pitchRef.current, yawRef.current, 0)
      const zone = getZoneForPosition(camera.position.x, camera.position.z)
      lastZoneIdRef.current = zone.id
      setCurrentZone(zone)
    } else if (phase === 'welcome') {
      wasWelcomeRef.current = true
    }
  }, [phase, camera, playerResetToken, setCurrentZone])

  // Keyboard action bindings (decoupled from LearningPanel/QuizPanel internals)
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.repeat) return

      if (event.code === 'KeyE') {
        if (phase === 'playing' && hoveredObjectId) {
          event.preventDefault()
          interactWithObject(hoveredObjectId)
        }
      } else if (event.code === 'KeyB') {
        if (phase === 'playing' || phase === 'paused' || phase === 'learning' || phase === 'book') {
          event.preventDefault()
          toggleBook()
        }
      } else if (event.code === 'Escape') {
        if (phase === 'book') {
          event.preventDefault()
          closeBook()
        } else if (phase === 'learning') {
          event.preventDefault()
          closeLearningPanel()
        } else if (phase === 'playing') {
          pauseGame()
        } else if (phase === 'paused') {
          resumeGame()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [
    phase,
    hoveredObjectId,
    interactWithObject,
    closeLearningPanel,
    closeBook,
    toggleBook,
    pauseGame,
    resumeGame,
  ])

  useFrame((state, delta) => {
    if (phase === 'welcome') {
      // Gentle scenic showcase orbit behind the welcome screen
      const t = state.clock.elapsedTime * 0.14
      const radius = 16.5
      camera.position.set(
        Math.sin(t) * radius * 0.65,
        6.2 + Math.sin(t * 1.4) * 0.4,
        14.0 + Math.cos(t) * 3.5
      )
      camera.lookAt(0, 1.4, -2.0)
      return
    }

    if (phase === 'completed') {
      // Cheerful gentle aerial pull-back over the park
      const t = state.clock.elapsedTime * 0.16
      camera.position.set(Math.sin(t) * 20, 9.5, Math.cos(t) * 20)
      camera.lookAt(0, 1.0, -1.0)
      return
    }

    if (phase === 'playing') {
      updateMovement(camera, delta, yawRef)
      camera.rotation.order = 'YXZ'
      camera.rotation.set(pitchRef.current, yawRef.current, 0)

      const zone = getZoneForPosition(camera.position.x, camera.position.z)
      if (zone.id !== lastZoneIdRef.current) {
        lastZoneIdRef.current = zone.id
        setCurrentZone(zone)
      }
    }
  })

  return (
    <>
      <CameraController yawRef={yawRef} pitchRef={pitchRef} />
      <ObjectDetection />
    </>
  )
}
