import { Canvas } from '@react-three/fiber'
import { GameProvider, useGame } from './context/GameContext'
import ParkEnvironment from './components/Park/ParkEnvironment'
import PlayerController from './components/Player/PlayerController'
import LearningManager from './components/Learning/LearningManager'
import ShapeDiscoveryBook from './components/Learning/ShapeDiscoveryBook'
import WelcomeScreen from './components/UI/WelcomeScreen'
import GameHUD from './components/UI/GameHUD'
import CompletionScreen from './components/UI/CompletionScreen'

function ShapeExplorerApp() {
  const { phase } = useGame()

  return (
    <div className="app-container">
      {/* Live 3D Park Canvas (primary visual experience) */}
      <div className="park-canvas-wrapper">
        <Canvas
          shadows
          camera={{ fov: 62, near: 0.1, far: 150, position: [0, 1.65, 16.5] }}
          dpr={[1, 2]}
        >
          <ParkEnvironment />
          <PlayerController />
        </Canvas>
      </div>

      {/* Screen overlays by current game phase */}
      {phase === 'welcome' && <WelcomeScreen />}
      <GameHUD />
      <LearningManager />
      <ShapeDiscoveryBook />
      {phase === 'completed' && <CompletionScreen />}
    </div>
  )
}

export default function App() {
  return (
    <GameProvider>
      <ShapeExplorerApp />
    </GameProvider>
  )
}
