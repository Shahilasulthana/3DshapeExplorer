import { Sparkles, Play, RotateCcw, MousePointer2, CheckCircle2, MapPin } from 'lucide-react'
import { useGame } from '../../context/GameContext'
import ScoreBoard from './ScoreBoard'
import Instructions from './Instructions'

const ZONE_SUBTITLES = {
  entrance: 'Welcome! Discover Squares, Rectangles, Octagons & Cuboids.',
  garden: 'Explore Circles, Ovals, Hexagons & Cylinders among the flowers!',
  playground: 'Time to play! Find Spheres, Cones, Cubes & Hemispheres.',
  shelter: 'Step inside for Triangles, Pentagons, Prisms & Pyramids!',
  plaza: 'Follow any path around the fountain to explore all 4 zones!',
}

export default function GameHUD() {
  const {
    phase,
    hoveredObject,
    interactWithObject,
    resumeGame,
    restartGame,
    isPointerLocked,
    recentRewardToast,
    currentZone,
    progress,
  } = useGame()

  if (phase === 'welcome' || phase === 'completed') {
    return null
  }

  const isTargetCompleted =
    hoveredObject && progress.completedIds.includes(hoveredObject.id)

  return (
    <div className="game-hud" aria-live="polite">
      {/* Top Scoreboard */}
      <div className="hud-top">
        <ScoreBoard />
      </div>

      {/* Current Exploration Zone Badge */}
      {phase === 'playing' && currentZone && (
        <div
          className="zone-indicator"
          style={{ borderColor: currentZone.color }}
        >
          <MapPin size={15} color={currentZone.color} />
          <span>
            {currentZone.emoji} <strong>{currentZone.name}</strong>
          </span>
        </div>
      )}

      {/* Floating Welcome Banner on entering a new zone (pure CSS keyframes!) */}
      {phase === 'playing' && currentZone && (
        <div
          key={currentZone.id}
          className="zone-welcome-banner"
          style={{ '--zone-color': currentZone.color }}
        >
          <span className="zone-banner-emoji">{currentZone.emoji}</span>
          <div className="zone-banner-text">
            <strong>{currentZone.name}</strong>
            <small>{ZONE_SUBTITLES[currentZone.id] ?? ''}</small>
          </div>
        </div>
      )}

      {/* Reward Toast */}
      {recentRewardToast && (
        <div className="reward-toast pop-in">
          <Sparkles size={18} />
          <span>{recentRewardToast}</span>
        </div>
      )}

      {/* Center Reticle (shown while walking in park) */}
      {phase === 'playing' && (
        <div
          className={`crosshair ${hoveredObject ? 'crosshair-active' : ''}`}
          aria-hidden="true"
        >
          <span className="crosshair-dot" />
        </div>
      )}

      {/* Interaction Prompt showing Shape Name + Press E instruction */}
      {phase === 'playing' && hoveredObject && (
        <div className="interact-prompt pop-in">
          <button
            type="button"
            className="interact-prompt-btn"
            onClick={() => interactWithObject(hoveredObject.id)}
          >
            <span className="interact-key">E</span>
            <span className="interact-text">
              <strong>
                {hoveredObject.badgeEmoji} {hoveredObject.shapeName}{' '}
                <span className="prompt-dim">({hoveredObject.dimension})</span>
              </strong>
              <small>
                Press E to explore • {hoveredObject.name}
                {isTargetCompleted && (
                  <span className="mini-done-tag">
                    <CheckCircle2 size={12} /> Learned
                  </span>
                )}
              </small>
            </span>
          </button>
        </div>
      )}

      {/* Gentle mouse look tip */}
      {phase === 'playing' && !isPointerLocked && !hoveredObject && (
        <div className="look-tip">
          <MousePointer2 size={14} />
          <span>Drag mouse to look • Double-click park for full mouse look</span>
        </div>
      )}

      {/* Bottom Controls Guide */}
      {phase === 'playing' && (
        <div className="hud-bottom-left">
          <Instructions />
        </div>
      )}

      {/* Pause Overlay (ESC) */}
      {phase === 'paused' && (
        <div className="pause-overlay">
          <div className="pause-card pop-in">
            <h2>Game Paused</h2>
            <p>Take a quick breather! Ready to find more shapes in the park?</p>
            <div className="pause-actions">
              <button type="button" className="btn-primary" onClick={resumeGame}>
                <Play size={18} fill="currentColor" />
                <span>Resume Exploring</span>
              </button>
              <button type="button" className="btn-secondary" onClick={restartGame}>
                <RotateCcw size={18} />
                <span>Restart Park</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
