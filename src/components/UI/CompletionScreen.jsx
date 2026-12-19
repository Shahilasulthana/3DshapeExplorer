import { Trophy, Star, CheckCircle2, Compass, RotateCcw } from 'lucide-react'
import { SHAPES_2D, SHAPES_3D } from '../../data/learningObjects'
import { useGame } from '../../context/GameContext'

export default function CompletionScreen() {
  const { progress, restartGame, continueExploringAfterComplete } = useGame()

  return (
    <div className="completion-overlay">
      <div className="confetti-layer" aria-hidden="true">
        {Array.from({ length: 18 }).map((_, idx) => (
          <span
            key={idx}
            className="confetti-piece"
            style={{
              left: `${(idx * 5.7 + 4) % 96}%`,
              animationDelay: `${(idx % 6) * 0.35}s`,
              backgroundColor: [
                '#ff595e',
                '#ffca3a',
                '#8ac926',
                '#1982c4',
                '#a78bfa',
                '#fb923c',
              ][idx % 6],
            }}
          />
        ))}
      </div>

      <div className="completion-card completion-card-wide pop-in">
        <div className="trophy-badge">
          <Trophy size={42} color="#b45309" />
        </div>

        <h1 className="completion-title">
          Fantastic! You are now a Shape Explorer!
        </h1>
        <p className="completion-subtitle">
          You discovered all 16 shapes across all 4 park zones and aced every quiz!
        </p>

        <div className="completion-stats">
          <div className="stat-box stat-yellow">
            <Star size={24} fill="#facc15" color="#ca8a04" />
            <strong>{progress.score}</strong>
            <span>Total Score</span>
          </div>
          <div className="stat-box stat-blue">
            <Compass size={24} color="#0284c7" />
            <strong>
              {progress.discoveredCount}/{progress.totalShapes}
            </strong>
            <span>Shapes Discovered</span>
          </div>
          <div className="stat-box stat-green">
            <CheckCircle2 size={24} color="#16a34a" />
            <strong>
              {progress.correctAnswersCount}/{progress.totalShapes}
            </strong>
            <span>Quizzes Completed</span>
          </div>
        </div>

        <div className="discovered-list-box">
          <h3>2D Flat Shapes ({progress.completed2DCount}/{progress.total2DShapes})</h3>
          <ul className="discovered-list">
            {SHAPES_2D.map((obj) => (
              <li key={obj.id} className="discovered-chip">
                <span>{obj.badgeEmoji}</span>
                <strong>{obj.shapeName}</strong>
              </li>
            ))}
          </ul>
          <h3 style={{ marginTop: 12 }}>3D Solid Shapes ({progress.completed3DCount}/{progress.total3DShapes})</h3>
          <ul className="discovered-list">
            {SHAPES_3D.map((obj) => (
              <li key={obj.id} className="discovered-chip">
                <span>{obj.badgeEmoji}</span>
                <strong>{obj.shapeName}</strong>
              </li>
            ))}
          </ul>
        </div>

        <div className="completion-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={continueExploringAfterComplete}
          >
            <Compass size={19} />
            <span>Explore the Park</span>
          </button>
          <button
            type="button"
            className="btn-primary btn-celebrate"
            onClick={restartGame}
          >
            <RotateCcw size={19} />
            <span>Play Again</span>
          </button>
        </div>
      </div>
    </div>
  )
}
