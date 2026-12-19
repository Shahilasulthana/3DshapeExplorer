import { Keyboard, ChevronDown, ChevronUp } from 'lucide-react'
import { useGame } from '../../context/GameContext'

export default function Instructions() {
  const { showInstructions, setShowInstructions } = useGame()

  return (
    <div className="instructions-widget">
      <button
        type="button"
        className="instructions-toggle"
        onClick={() => setShowInstructions((prev) => !prev)}
      >
        <Keyboard size={16} />
        <span>Controls</span>
        {showInstructions ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
      </button>

      {showInstructions && (
        <ul className="instructions-list">
          <li>
            <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd>
            <span>Walk around</span>
          </li>
          <li>
            <kbd>Mouse</kbd>
            <span>Drag or double-click to look</span>
          </li>
          <li>
            <kbd>E</kbd>
            <span>Explore highlighted shape</span>
          </li>
          <li>
            <kbd>B</kbd>
            <span>Open Shape Discovery Book</span>
          </li>
          <li>
            <kbd>ESC</kbd>
            <span>Pause / close panel</span>
          </li>
        </ul>
      )}
    </div>
  )
}
