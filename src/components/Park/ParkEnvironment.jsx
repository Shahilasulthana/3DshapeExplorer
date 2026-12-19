import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import Ground from './Ground'
import Trees from './Trees'
import Bench from './Bench'
import Flowers from './Flowers'
import Ball from './Ball'
import TrafficCone from './TrafficCone'
import ZoneShapes from './ZoneShapes'
import ZoneArchways from './ZoneArchways'
import ParkDecor from './ParkDecor'
import Playground, { SkyDecor } from './Playground'

/**
 * Lightweight gradient sky dome transitioning from a crisp sunny blue zenith
 * to a warm sunlit pastel horizon.
 */
function GradientSkyDome() {
  const skyMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        topColor: { value: new THREE.Color('#38a8f5') },
        midColor: { value: new THREE.Color('#9be0ff') },
        bottomColor: { value: new THREE.Color('#fff5db') },
      },
      vertexShader: `
        varying vec3 vWorldPosition;
        void main() {
          vec4 worldPosition = modelMatrix * vec4(position, 1.0);
          vWorldPosition = worldPosition.xyz;
          gl_Position = projectionMatrix * viewMatrix * worldPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 topColor;
        uniform vec3 midColor;
        uniform vec3 bottomColor;
        varying vec3 vWorldPosition;
        void main() {
          float h = normalize(vWorldPosition).y;
          vec3 col = mix(bottomColor, midColor, smoothstep(-0.08, 0.25, h));
          col = mix(col, topColor, smoothstep(0.22, 0.85, h));
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    })
  }, [])

  useEffect(() => () => skyMaterial.dispose(), [skyMaterial])

  return (
    <mesh>
      <sphereGeometry args={[95, 24, 16]} />
      <primitive object={skyMaterial} attach="material" />
    </mesh>
  )
}

/**
 * Assembles the colourful 3D adventure park with gradient sky, warm sunlight,
 * animated decorations, 4 themed zone archways, and all 16 learning objects.
 */
export default function ParkEnvironment() {
  return (
    <>
      <color attach="background" args={['#8bd4fb']} />
      <fog attach="fog" args={['#dcf2ff', 38, 88]} />
      <GradientSkyDome />

      {/* Balanced cheerful lighting setup */}
      <hemisphereLight args={['#e0f6ff', '#6ec45e', 1.05]} />
      <ambientLight intensity={0.26} />
      <directionalLight
        position={[18, 28, 16]}
        intensity={1.65}
        color="#fff6d6"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={1}
        shadow-camera-far={86}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={30}
        shadow-camera-bottom={-30}
        shadow-bias={-0.0004}
      />

      <SkyDecor />
      <Ground />
      <ZoneArchways />
      <ParkDecor />
      <Trees />
      <Bench />
      <Flowers />
      <Ball />
      <TrafficCone />
      <ZoneShapes />
      <Playground />
    </>
  )
}
