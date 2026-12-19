/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useCallback, useRef } from 'react'
import { LEARNING_OBJECTS_BY_ID } from '../data/learningObjects'
import { useLearningProgress } from '../hooks/useLearningProgress'

const GameContext = createContext(null)

/**
 * Game phases:
 * - 'welcome': landing screen before entering the park
 * - 'playing': actively exploring the 3D park
 * - 'paused': pause overlay shown
 * - 'learning': learning panel or quiz panel open for an object
 * - 'book': Shape Discovery Book open
 * - 'completed': all 16 learning objects completed
 */
export function GameProvider({ children }) {
  const [phase, setPhase] = useState('welcome')
  const [hoveredObjectId, setHoveredObjectId] = useState(null)
  const [activeObjectId, setActiveObjectId] = useState(null)
  const [panelStep, setPanelStep] = useState('learn') // 'learn' | 'quiz'
  const [isPointerLocked, setIsPointerLocked] = useState(false)
  const [showInstructions, setShowInstructions] = useState(true)
  const [playerResetToken, setPlayerResetToken] = useState(0)
  const [recentRewardToast, setRecentRewardToast] = useState(null)
  const [currentZone, setCurrentZone] = useState({
    id: 'entrance',
    name: 'Park Entrance',
    emoji: '🚪',
    color: '#0ea5e9',
  })

  const progress = useLearningProgress()
  const toastTimerRef = useRef(null)

  const releasePointerLock = () => {
    if (document.pointerLockElement) {
      document.exitPointerLock?.()
    }
  }

  const triggerRewardToast = useCallback((message) => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current)
    }
    setRecentRewardToast(message)
    toastTimerRef.current = setTimeout(() => {
      setRecentRewardToast(null)
    }, 2600)
  }, [])

  const startExploring = useCallback(() => {
    setActiveObjectId(null)
    setHoveredObjectId(null)
    setPanelStep('learn')
    setPhase('playing')
  }, [])

  const restartGame = useCallback(() => {
    progress.resetProgress()
    setActiveObjectId(null)
    setHoveredObjectId(null)
    setPanelStep('learn')
    setRecentRewardToast(null)
    setPlayerResetToken((n) => n + 1)
    setPhase('playing')
  }, [progress])

  const continueExploringAfterComplete = useCallback(() => {
    setActiveObjectId(null)
    setHoveredObjectId(null)
    setPanelStep('learn')
    setPhase('playing')
  }, [])

  /**
   * Input-agnostic interaction entry point.
   * Works for keyboard ('E'), mouse click, future VR gaze dwell, or VR controller trigger.
   */
  const interactWithObject = useCallback(
    (objectId) => {
      if (!objectId || !LEARNING_OBJECTS_BY_ID[objectId]) return false
      if (phase !== 'playing' && phase !== 'paused' && phase !== 'book') return false

      releasePointerLock()
      progress.markDiscovered(objectId)
      setActiveObjectId(objectId)
      setPanelStep('learn')
      setHoveredObjectId(null)
      setPhase('learning')
      return true
    },
    [phase, progress]
  )

  const openBook = useCallback(() => {
    releasePointerLock()
    setHoveredObjectId(null)
    setPhase('book')
  }, [])

  const closeBook = useCallback(() => {
    setPhase('playing')
  }, [])

  const toggleBook = useCallback(() => {
    setPhase((prev) => {
      if (prev === 'book') return 'playing'
      if (prev === 'playing' || prev === 'paused' || prev === 'learning') {
        releasePointerLock()
        setHoveredObjectId(null)
        return 'book'
      }
      return prev
    })
  }, [])

  const closeLearningPanel = useCallback(() => {
    setActiveObjectId(null)
    setPanelStep('learn')
    setPhase('playing')
  }, [])

  const openCompletionScreen = useCallback(() => {
    releasePointerLock()
    setActiveObjectId(null)
    setHoveredObjectId(null)
    setPhase('completed')
  }, [])

  const pauseGame = useCallback(() => {
    setPhase((prev) => (prev === 'playing' ? 'paused' : prev))
  }, [])

  const resumeGame = useCallback(() => {
    setPhase((prev) => (prev === 'paused' ? 'playing' : prev))
  }, [])

  const handleCorrectAnswer = useCallback(
    (objectId) => {
      const obj = LEARNING_OBJECTS_BY_ID[objectId]
      const awarded = progress.markCompleted(objectId)
      if (awarded && obj) {
        triggerRewardToast(`+10 Stars! ${obj.shapeName} mastered!`)
      }
      return awarded
    },
    [progress, triggerRewardToast]
  )

  const value = {
    phase,
    setPhase,
    hoveredObjectId,
    setHoveredObjectId,
    hoveredObject: hoveredObjectId ? LEARNING_OBJECTS_BY_ID[hoveredObjectId] : null,
    activeObjectId,
    activeObject: activeObjectId ? LEARNING_OBJECTS_BY_ID[activeObjectId] : null,
    panelStep,
    setPanelStep,
    isPointerLocked,
    setIsPointerLocked,
    showInstructions,
    setShowInstructions,
    playerResetToken,
    recentRewardToast,
    currentZone,
    setCurrentZone,
    startExploring,
    restartGame,
    continueExploringAfterComplete,
    interactWithObject,
    openBook,
    closeBook,
    toggleBook,
    closeLearningPanel,
    openCompletionScreen,
    pauseGame,
    resumeGame,
    handleCorrectAnswer,
    progress,
  }

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}

export function useGame() {
  const ctx = useContext(GameContext)
  if (!ctx) {
    throw new Error('useGame must be used inside a GameProvider')
  }
  return ctx
}
