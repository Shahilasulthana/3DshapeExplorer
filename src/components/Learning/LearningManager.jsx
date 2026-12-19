import { useGame } from '../../context/GameContext'
import LearningPanel from './LearningPanel'

/**
 * Coordinates displaying the LearningPanel when an object is activated.
 * Kept completely decoupled from keyboard/mouse/VR input mechanics.
 */
export default function LearningManager() {
  const { phase, activeObject } = useGame()

  if (phase !== 'learning' || !activeObject) {
    return null
  }

  return <LearningPanel learningObject={activeObject} />
}
