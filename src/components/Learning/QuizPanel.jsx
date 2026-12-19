import { useState, useRef } from 'react'
import { CheckCircle2, RotateCcw, Sparkles, ArrowRight, BookOpen } from 'lucide-react'
import { getQuestionForObject } from '../../data/questions'
import { useGame } from '../../context/GameContext'

/**
 * Displays one multiple-choice question at a time for the active learning object.
 * - Prevents duplicate submissions and duplicate point rewards.
 * - Correct: "Great job!", celebratory feedback, awards 10 points, marks completed.
 * - Incorrect: "Good try! Let's learn again.", shows hint WITHOUT revealing correct answer.
 */
export default function QuizPanel({ learningObject, onBackToLearn }) {
  const {
    progress,
    handleCorrectAnswer,
    closeLearningPanel,
    openCompletionScreen,
  } = useGame()

  const question = getQuestionForObject(learningObject.id)
  const alreadyCompleted = progress.completedIds.includes(learningObject.id)

  const [selectedOption, setSelectedOption] = useState(null)
  const [status, setStatus] = useState(alreadyCompleted ? 'completed' : 'idle') // 'idle' | 'correct' | 'wrong' | 'completed'
  const [awardedNow, setAwardedNow] = useState(false)
  const isSubmittingRef = useRef(false)

  if (!question) {
    return (
      <div className="quiz-card">
        <p>No question available for this object.</p>
      </div>
    )
  }

  const handleSelect = (option) => {
    if (isSubmittingRef.current) return
    if (status === 'correct' || status === 'completed') return

    isSubmittingRef.current = true
    setSelectedOption(option)

    if (option === question.correctAnswer) {
      const wasAwarded = handleCorrectAnswer(learningObject.id)
      setAwardedNow(wasAwarded)
      setStatus('correct')
    } else {
      progress.recordWrongAttempt(learningObject.id)
      setStatus('wrong')
    }

    // Brief release guard against accidental double-clicks
    setTimeout(() => {
      isSubmittingRef.current = false
    }, 200)
  }

  const handleTryAgain = () => {
    setSelectedOption(null)
    setStatus('idle')
  }

  // After completing the 5th and final object, guide child to the Celebration screen
  const isAllDoneNow = progress.completedIds.length >= progress.totalShapes

  return (
    <div className="quiz-panel">
      <div className="quiz-question-box">
        <span className="quiz-badge">Shape Quiz</span>
        <h3 className="quiz-question">{question.question}</h3>
      </div>

      <div className="quiz-options">
        {question.options.map((option) => {
          const isSelected = selectedOption === option
          const isCorrectChoice =
            (status === 'correct' || status === 'completed') &&
            option === question.correctAnswer
          const isWrongChoice = status === 'wrong' && isSelected

          let stateClass = ''
          if (isCorrectChoice) stateClass = 'option-correct'
          else if (isWrongChoice) stateClass = 'option-wrong'

          return (
            <button
              key={option}
              type="button"
              className={`quiz-option-btn ${stateClass}`}
              onClick={() => handleSelect(option)}
              disabled={status === 'correct' || status === 'completed' || status === 'wrong'}
            >
              <span>{option}</span>
              {isCorrectChoice && <CheckCircle2 size={22} />}
            </button>
          )
        })}
      </div>

      {(status === 'correct' || status === 'completed') && (
        <div className="quiz-feedback feedback-success pop-in">
          <div className="feedback-title">
            <Sparkles size={22} />
            <span>
              {status === 'correct' ? 'Great job!' : 'Already Mastered!'}
            </span>
          </div>
          <p className="feedback-text">{question.successMessage}</p>
          {awardedNow && (
            <div className="reward-chip">+10 Stars earned!</div>
          )}

          <div className="feedback-actions">
            {isAllDoneNow ? (
              <button
                type="button"
                className="btn-primary btn-celebrate"
                onClick={openCompletionScreen}
              >
                <span>See My Achievements!</span>
                <ArrowRight size={20} />
              </button>
            ) : (
              <button
                type="button"
                className="btn-primary"
                onClick={closeLearningPanel}
              >
                <span>Continue Exploring</span>
                <ArrowRight size={20} />
              </button>
            )}
          </div>
        </div>
      )}

      {status === 'wrong' && (
        <div className="quiz-feedback feedback-retry shake-in">
          <div className="feedback-title">
            <span>Good try! Let&apos;s learn again.</span>
          </div>
          <p className="feedback-text">{question.retryHint}</p>
          <div className="feedback-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={onBackToLearn}
            >
              <BookOpen size={18} />
              <span>Review Shape</span>
            </button>
            <button
              type="button"
              className="btn-primary"
              onClick={handleTryAgain}
            >
              <RotateCcw size={18} />
              <span>Try Again</span>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
