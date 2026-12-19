import { X, ArrowRight, ArrowLeft, CheckCircle2, HelpCircle, BookOpen } from 'lucide-react'
import { useGame } from '../../context/GameContext'
import ShapeDisplay from './ShapeDisplay'
import QuizPanel from './QuizPanel'

/**
 * Child-friendly learning overlay docked to the right so the 3D park stays visible.
 * Displays shape name, category (2D/3D), zone, definition, sides/edges/faces/vertices,
 * real-world examples, interactive visual shape, and quiz challenge.
 */
export default function LearningPanel({ learningObject }) {
  const { panelStep, setPanelStep, closeLearningPanel, openBook, progress } = useGame()
  const isCompleted = progress.completedIds.includes(learningObject.id)
  const props = learningObject.properties || {}

  return (
    <aside
      className="learning-panel"
      role="dialog"
      aria-label={`Learn about ${learningObject.shapeName}`}
    >
      <div className="learning-panel-header">
        <div className="learning-header-left">
          <span className="learning-emoji" aria-hidden="true">
            {learningObject.badgeEmoji}
          </span>
          <div>
            <div className="learning-object-tag">
              {learningObject.zoneName} • <strong>{learningObject.name}</strong>
            </div>
            <h2 className="learning-shape-title">{learningObject.shapeName}</h2>
          </div>
        </div>
        <button
          type="button"
          className="icon-close-btn"
          onClick={closeLearningPanel}
          aria-label="Close panel and return to park"
        >
          <X size={22} />
        </button>
      </div>

      <div className="learning-status-row">
        <span
          className={`dimension-badge ${
            learningObject.dimension === '2D' ? 'dim-2d' : 'dim-3d'
          }`}
        >
          {learningObject.dimensionLabel}
        </span>
        {isCompleted && (
          <span className="completed-pill">
            <CheckCircle2 size={15} /> Completed
          </span>
        )}
        <button type="button" className="mini-book-link" onClick={openBook}>
          <BookOpen size={14} /> Shape Book
        </button>
      </div>

      {panelStep === 'learn' ? (
        <div className="learning-body">
          <ShapeDisplay
            concept={learningObject.concept}
            color={learningObject.color}
            dimensionLabel={
              learningObject.dimension === '2D' ? '2D Flat Shape' : '3D Solid Shape'
            }
          />

          <p className="learning-explanation">{learningObject.explanation}</p>

          {/* Shape Properties Grid (Sides / Faces / Edges / Vertices) */}
          <div className="shape-props-grid">
            {props.sides && (
              <div className="prop-card">
                <span className="prop-label">Sides</span>
                <strong className="prop-value">{props.sides}</strong>
              </div>
            )}
            {props.faces && (
              <div className="prop-card">
                <span className="prop-label">Faces</span>
                <strong className="prop-value">{props.faces}</strong>
              </div>
            )}
            {props.edges && (
              <div className="prop-card">
                <span className="prop-label">Edges</span>
                <strong className="prop-value">{props.edges}</strong>
              </div>
            )}
            {props.vertices && (
              <div className="prop-card">
                <span className="prop-label">Vertices</span>
                <strong className="prop-value">{props.vertices}</strong>
              </div>
            )}
          </div>

          {/* Real-world Examples */}
          {learningObject.examples?.length > 0 && (
            <div className="examples-box">
              <span className="examples-title">Real-world examples:</span>
              <div className="examples-chips">
                {learningObject.examples.map((ex) => (
                  <span key={ex} className="example-chip">
                    {ex}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="learning-tip-box">
            <strong>2D vs 3D Tip:</strong> {learningObject.dimensionTip}
          </div>

          <div className="learning-funfact">
            <span aria-hidden="true">💡</span> {learningObject.funFact}
          </div>

          <div className="learning-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={closeLearningPanel}
            >
              <ArrowLeft size={18} />
              <span>Park</span>
            </button>
            <button
              type="button"
              className="btn-primary"
              onClick={() => setPanelStep('quiz')}
            >
              <HelpCircle size={18} />
              <span>{isCompleted ? 'View Quiz' : 'Answer Question!'}</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      ) : (
        <div className="learning-body">
          <QuizPanel
            key={learningObject.id}
            learningObject={learningObject}
            onBackToLearn={() => setPanelStep('learn')}
          />

          <div className="learning-secondary-footer">
            <button
              type="button"
              className="text-link-btn"
              onClick={() => setPanelStep('learn')}
            >
              <ArrowLeft size={16} /> Back to shape info
            </button>
            <button
              type="button"
              className="text-link-btn"
              onClick={closeLearningPanel}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </aside>
  )
}
