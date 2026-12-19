import { useState, useCallback, useMemo, useRef } from 'react'
import {
  LEARNING_OBJECTS,
  POINTS_PER_ACTIVITY,
  SHAPES_2D,
  SHAPES_3D,
  TOTAL_2D_SHAPES,
  TOTAL_3D_SHAPES,
  TOTAL_SHAPES,
} from '../data/learningObjects'

/**
 * Tracks learning progress in memory across all 16 shapes (8 2D + 8 3D):
 * - discoveredIds: shapes opened / inspected
 * - completedIds: shapes whose quiz was answered correctly
 * - correctAnswersCount: unique questions answered correctly
 * - score: 10 points awarded once per completed shape (ref-guarded for StrictMode safety)
 */
export function useLearningProgress() {
  const [discoveredIds, setDiscoveredIds] = useState([])
  const [completedIds, setCompletedIds] = useState([])
  const [score, setScore] = useState(0)
  const [attemptsByObject, setAttemptsByObject] = useState({})
  const completedRef = useRef(new Set())

  const markDiscovered = useCallback((objectId) => {
    setDiscoveredIds((prev) =>
      prev.includes(objectId) ? prev : [...prev, objectId]
    )
  }, [])

  const recordWrongAttempt = useCallback((objectId) => {
    setAttemptsByObject((prev) => ({
      ...prev,
      [objectId]: (prev[objectId] ?? 0) + 1,
    }))
  }, [])

  const markCompleted = useCallback((objectId) => {
    if (completedRef.current.has(objectId)) {
      return false
    }
    completedRef.current.add(objectId)
    setCompletedIds((prev) =>
      prev.includes(objectId) ? prev : [...prev, objectId]
    )
    setDiscoveredIds((prev) =>
      prev.includes(objectId) ? prev : [...prev, objectId]
    )
    setScore((prev) => prev + POINTS_PER_ACTIVITY)
    return true
  }, [])

  const resetProgress = useCallback(() => {
    completedRef.current.clear()
    setDiscoveredIds([])
    setCompletedIds([])
    setScore(0)
    setAttemptsByObject({})
  }, [])

  const completedObjects = useMemo(
    () => LEARNING_OBJECTS.filter((obj) => completedIds.includes(obj.id)),
    [completedIds]
  )

  const discovered2DCount = useMemo(
    () => SHAPES_2D.filter((obj) => discoveredIds.includes(obj.id)).length,
    [discoveredIds]
  )
  const completed2DCount = useMemo(
    () => SHAPES_2D.filter((obj) => completedIds.includes(obj.id)).length,
    [completedIds]
  )
  const discovered3DCount = useMemo(
    () => SHAPES_3D.filter((obj) => discoveredIds.includes(obj.id)).length,
    [discoveredIds]
  )
  const completed3DCount = useMemo(
    () => SHAPES_3D.filter((obj) => completedIds.includes(obj.id)).length,
    [completedIds]
  )

  const getShapeStatus = useCallback(
    (objectId) => {
      if (completedIds.includes(objectId)) return 'completed'
      if (discoveredIds.includes(objectId)) return 'discovered'
      return 'undiscovered'
    },
    [completedIds, discoveredIds]
  )

  const allCompleted = completedIds.length >= TOTAL_SHAPES

  return {
    score,
    discoveredIds,
    completedIds,
    discoveredCount: discoveredIds.length,
    completedCount: completedIds.length,
    correctAnswersCount: completedIds.length,
    totalShapes: TOTAL_SHAPES,
    discovered2DCount,
    completed2DCount,
    total2DShapes: TOTAL_2D_SHAPES,
    discovered3DCount,
    completed3DCount,
    total3DShapes: TOTAL_3D_SHAPES,
    completedObjects,
    allCompleted,
    attemptsByObject,
    getShapeStatus,
    markDiscovered,
    recordWrongAttempt,
    markCompleted,
    resetProgress,
  }
}
