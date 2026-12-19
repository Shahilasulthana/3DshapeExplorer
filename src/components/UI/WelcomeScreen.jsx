import { Play, Compass, MousePointerClick, Keyboard } from 'lucide-react'
import { useGame } from '../../context/GameContext'

export default function WelcomeScreen() {
  const { startExploring } = useGame()

  return (
    <div className="welcome-overlay">
      <div className="welcome-card pop-in">
        <div className="welcome-badges">
          <span className="floating-shape-pill pill-1">Park Entrance</span>
          <span className="floating-shape-pill pill-2">Nature Garden</span>
          <span className="floating-shape-pill pill-3">Playground</span>
          <span className="floating-shape-pill pill-4">Garden Shelter</span>
        </div>

        <h1 className="welcome-title">Shape Explorer</h1>
        <p className="welcome-subtitle">
          Explore 4 park zones, discover all 16 shapes, and fill your Shape Book!
        </p>

        <div className="welcome-intro-box">
          <p>
            Walk around our sunny virtual park and find <strong>8 flat 2D shapes</strong> and <strong>8 solid 3D shapes</strong> hiding on real-world objects. Look closely at each highlighted part, learn its properties, and earn stars!
          </p>
        </div>

        <button
          type="button"
          className="btn-start"
          onClick={startExploring}
        >
          <Play size={24} fill="currentColor" />
          <span>Start Exploring</span>
        </button>

        <div className="welcome-instructions">
          <div className="welcome-instr-item">
            <Keyboard size={18} />
            <span><strong>W A S D</strong> to walk</span>
          </div>
          <div className="welcome-instr-item">
            <MousePointerClick size={18} />
            <span><strong>Mouse</strong> to look around</span>
          </div>
          <div className="welcome-instr-item">
            <Compass size={18} />
            <span><strong>E</strong> explore • <strong>B</strong> Shape Book</span>
          </div>
        </div>
      </div>
    </div>
  )
}
