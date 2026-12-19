import { Star, Compass, CheckCircle2, BookOpen } from 'lucide-react'
import { useGame } from '../../context/GameContext'

export default function ScoreBoard() {
  const { progress, openBook, openCompletionScreen } = useGame()
  const pct = Math.round((progress.completedCount / progress.totalShapes) * 100)

  return (
    <div className="scoreboard-shell">
      <div className="scoreboard">
        <div className="score-item score-stars">
          <Star size={18} fill="#facc15" color="#ca8a04" />
          <span>
            <strong>Score:</strong> {progress.score}
          </span>
        </div>

        <div className="score-divider" />

        <div className="score-item">
          <Compass size={17} color="#0284c7" />
          <span>
            <strong>Found:</strong> {progress.discoveredCount}/{progress.totalShapes}
          </span>
        </div>

        <div className="score-divider" />

        <div className="score-item">
          <CheckCircle2 size={17} color="#16a34a" />
          <span>
            <strong>Quizzes:</strong> {progress.completedCount}/{progress.totalShapes}
          </span>
        </div>

        <div className="score-divider" />

        <div className="score-cat-pills">
          <span className="cat-pill cat-2d">
            2D: {progress.completed2DCount}/{progress.total2DShapes}
          </span>
          <span className="cat-pill cat-3d">
            3D: {progress.completed3DCount}/{progress.total3DShapes}
          </span>
        </div>

        <button
          type="button"
          className="book-hud-btn"
          onClick={openBook}
          title="Open Shape Discovery Book (B)"
        >
          <BookOpen size={16} />
          <span>Shape Book</span>
        </button>

        {progress.allCompleted && (
          <button
            type="button"
            className="summary-pill-btn"
            onClick={openCompletionScreen}
          >
            Summary
          </button>
        )}
      </div>

      {/* Sleek mini overall progress bar */}
      <div
        className="hud-progress-track"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Overall shape mastery progress"
      >
        <div className="hud-progress-fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
