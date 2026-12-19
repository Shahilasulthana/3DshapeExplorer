import { X, BookOpen, CheckCircle2, Lock, Sparkles } from 'lucide-react'
import { SHAPES_2D, SHAPES_3D } from '../../data/learningObjects'
import { useGame } from '../../context/GameContext'

function ShapeBookCard({ item, status, onOpen }) {
  const isUndiscovered = status === 'undiscovered'
  const isCompleted = status === 'completed'

  return (
    <button
      type="button"
      className={`book-card book-status-${status}`}
      onClick={() => !isUndiscovered && onOpen(item.id)}
      disabled={isUndiscovered}
      title={
        isUndiscovered
          ? `Find in ${item.zoneName}!`
          : `Click to review ${item.shapeName}`
      }
    >
      <div className="book-card-top">
        <span className="book-card-emoji" aria-hidden="true">
          {isUndiscovered ? '❓' : item.badgeEmoji}
        </span>
        {isCompleted ? (
          <CheckCircle2 size={18} className="book-icon-done" />
        ) : status === 'discovered' ? (
          <Sparkles size={17} className="book-icon-found" />
        ) : (
          <Lock size={16} className="book-icon-lock" />
        )}
      </div>

      <strong className="book-card-name">
        {isUndiscovered ? '???' : item.shapeName}
      </strong>

      <span className="book-card-meta">
        {isCompleted
          ? 'Completed ✓'
          : status === 'discovered'
            ? 'Discovered — Quiz!'
            : `Hint: ${item.zoneName}`}
      </span>
    </button>
  )
}

/**
 * Shape Discovery Book listing all 16 shapes separated into 2D (8) and 3D (8).
 * Automatically reflects undiscovered, discovered, and completed states.
 */
export default function ShapeDiscoveryBook() {
  const { phase, closeBook, interactWithObject, progress } = useGame()

  if (phase !== 'book') {
    return null
  }

  return (
    <div className="book-overlay" role="dialog" aria-label="Shape Discovery Book">
      <div className="book-modal pop-in">
        <div className="book-header">
          <div className="book-header-title">
            <BookOpen size={28} color="#0284c7" />
            <div>
              <h2>Shape Discovery Book</h2>
              <p>
                Discovered: <strong>{progress.discoveredCount}/{progress.totalShapes}</strong> •
                Completed: <strong>{progress.completedCount}/{progress.totalShapes}</strong>
              </p>
            </div>
          </div>
          <button
            type="button"
            className="icon-close-btn"
            onClick={closeBook}
            aria-label="Close Shape Discovery Book"
          >
            <X size={22} />
          </button>
        </div>

        <div className="book-legend">
          <span className="legend-pill legend-undiscovered">Undiscovered</span>
          <span className="legend-pill legend-discovered">Discovered</span>
          <span className="legend-pill legend-completed">Completed</span>
        </div>

        <div className="book-sections">
          {/* 2D Shapes Section */}
          <section className="book-section">
            <div className="book-section-header">
              <h3>2D Flat Shapes</h3>
              <span className="book-progress-pill pill-2d">
                {progress.completed2DCount}/{progress.total2DShapes} mastered •{' '}
                {progress.discovered2DCount}/{progress.total2DShapes} found
              </span>
            </div>
            <div className="book-grid">
              {SHAPES_2D.map((item) => (
                <ShapeBookCard
                  key={item.id}
                  item={item}
                  status={progress.getShapeStatus(item.id)}
                  onOpen={interactWithObject}
                />
              ))}
            </div>
          </section>

          {/* 3D Shapes Section */}
          <section className="book-section">
            <div className="book-section-header">
              <h3>3D Solid Shapes</h3>
              <span className="book-progress-pill pill-3d">
                {progress.completed3DCount}/{progress.total3DShapes} mastered •{' '}
                {progress.discovered3DCount}/{progress.total3DShapes} found
              </span>
            </div>
            <div className="book-grid">
              {SHAPES_3D.map((item) => (
                <ShapeBookCard
                  key={item.id}
                  item={item}
                  status={progress.getShapeStatus(item.id)}
                  onOpen={interactWithObject}
                />
              ))}
            </div>
          </section>
        </div>

        <div className="book-footer">
          <button type="button" className="btn-primary" onClick={closeBook}>
            Back to Exploring
          </button>
        </div>
      </div>
    </div>
  )
}
