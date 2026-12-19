import { useEffect, useMemo } from 'react'
import * as THREE from 'three'

/**
 * Lush mowed meadow grass CanvasTexture with clover highlights (zero external assets).
 */
function createGrassTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#5eb84c'
  ctx.fillRect(0, 0, 256, 256)

  // Soft sunlit lawn stripes
  ctx.fillStyle = 'rgba(255,255,255,0.07)'
  ctx.fillRect(0, 0, 128, 256)

  // Blade tufts & subtle wildflower specks
  for (let i = 0; i < 820; i++) {
    const x = Math.random() * 256
    const y = Math.random() * 256
    const w = 1 + Math.random() * 2.2
    const h = 2 + Math.random() * 4.5
    ctx.fillStyle =
      Math.random() > 0.45
        ? 'rgba(38, 128, 42, 0.28)'
        : 'rgba(154, 232, 102, 0.26)'
    ctx.fillRect(x, y, w, h)
  }

  for (let i = 0; i < 24; i++) {
    const x = Math.random() * 256
    const y = Math.random() * 256
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.45)' : 'rgba(254,240,138,0.42)'
    ctx.beginPath()
    ctx.arc(x, y, 1.5, 0, Math.PI * 2)
    ctx.fill()
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(18, 18)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

/**
 * Patterned warm cobblestone paver texture for attractive park walkways.
 */
function createPaverPathTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')

  // Warm sand mortar base
  ctx.fillStyle = '#d9be8d'
  ctx.fillRect(0, 0, 256, 256)

  const rows = 4
  const cols = 4
  const tileW = 256 / cols
  const tileH = 256 / rows
  const shades = ['#f6e7c6', '#eed7ae', '#f3dfb9', '#ead0a1']

  for (let r = 0; r < rows; r++) {
    const offset = r % 2 === 0 ? 0 : tileW / 2
    for (let c = -1; c <= cols; c++) {
      const x = c * tileW + offset + 3
      const y = r * tileH + 3
      ctx.fillStyle = shades[(r * 3 + c + 8) % shades.length]
      ctx.beginPath()
      ctx.roundRect(x, y, tileW - 6, tileH - 6, 8)
      ctx.fill()
    }
  }

  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(2, 14)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

export default function Ground() {
  const grassTex = useMemo(() => createGrassTexture(), [])
  const pathNS = useMemo(() => createPaverPathTexture(), [])
  const pathEW = useMemo(() => {
    const tex = createPaverPathTexture()
    tex.repeat.set(16, 2)
    return tex
  }, [])

  useEffect(() => {
    return () => {
      grassTex.dispose()
      pathNS.dispose()
      pathEW.dispose()
    }
  }, [grassTex, pathNS, pathEW])

  const steppingStones = [
    [-1.1, 0.03, 15.2],
    [1.0, 0.03, 13.0],
    [-0.9, 0.03, 10.6],
    [0.8, 0.03, 8.2],
    [-0.7, 0.03, -5.8],
    [0.8, 0.03, -8.4],
    [-10.2, 0.03, 0.8],
    [-13.2, 0.03, -0.7],
    [10.2, 0.03, 0.8],
    [13.2, 0.03, -0.7],
  ]

  return (
    <group>
      {/* Main green meadow grass plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[105, 105]} />
        <meshStandardMaterial map={grassTex} roughness={0.95} />
      </mesh>

      {/* North-South patterned cobblestone walking path */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 3.0]} receiveShadow>
        <planeGeometry args={[3.8, 32]} />
        <meshStandardMaterial map={pathNS} roughness={0.9} />
      </mesh>
      {/* Crisp low stone border curbing along N-S path */}
      {[-1.98, 1.98].map((x, idx) => (
        <mesh key={idx} position={[x, 0.035, 3.0]} receiveShadow>
          <boxGeometry args={[0.2, 0.07, 32]} />
          <meshStandardMaterial color="#e2d9c5" roughness={0.88} />
        </mesh>
      ))}

      {/* East-West patterned cobblestone walking path */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.014, 0]} receiveShadow>
        <planeGeometry args={[38, 3.4]} />
        <meshStandardMaterial map={pathEW} roughness={0.9} />
      </mesh>
      {/* Crisp low stone border curbing along E-W path */}
      {[-1.78, 1.78].map((z, idx) => (
        <mesh key={idx} position={[0, 0.035, z]} receiveShadow>
          <boxGeometry args={[38, 0.07, 0.2]} />
          <meshStandardMaterial color="#e2d9c5" roughness={0.88} />
        </mesh>
      ))}

      {/* Central Sunny Plaza Mosaic Circle surrounding the Fountain */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.022, 0]} receiveShadow>
        <circleGeometry args={[4.75, 48]} />
        <meshStandardMaterial color="#f5e3b8" roughness={0.86} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.026, 0]} receiveShadow>
        <ringGeometry args={[3.3, 3.62, 48]} />
        <meshStandardMaterial color="#e09f3e" roughness={0.85} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.028, 0]} receiveShadow>
        <ringGeometry args={[2.1, 2.38, 48]} />
        <meshStandardMaterial color="#38bdf8" roughness={0.82} />
      </mesh>

      {/* Zone Ground Accent 1: Park Entrance welcome mat */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.018, 12.2]} receiveShadow>
        <planeGeometry args={[6.8, 10.5]} />
        <meshStandardMaterial color="#dbeeff" roughness={0.92} />
      </mesh>

      {/* Zone Ground Accent 2: Nature Garden lawn bed */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-14.2, 0.012, 0]} receiveShadow>
        <planeGeometry args={[10.8, 11.4]} />
        <meshStandardMaterial color="#7fd164" roughness={0.95} />
      </mesh>

      {/* Zone Ground Accent 3: Playground soft safety pad */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.2, 0.018, -14.8]} receiveShadow>
        <planeGeometry args={[14.2, 11.2]} />
        <meshStandardMaterial color="#96d7ec" roughness={0.9} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0.2, 0.022, -14.8]} receiveShadow>
        <ringGeometry args={[4.7, 5.1, 48]} />
        <meshStandardMaterial color="#facc15" roughness={0.85} />
      </mesh>

      {/* Zone Ground Accent 4: Garden Shelter warm stone patio */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[16.2, 0.018, 0]} receiveShadow>
        <planeGeometry args={[7.4, 11.6]} />
        <meshStandardMaterial color="#ece1ce" roughness={0.88} />
      </mesh>

      {/* Stepping stones along paths */}
      {steppingStones.map((pos, idx) => (
        <mesh
          key={idx}
          position={pos}
          rotation={[-Math.PI / 2, 0, idx * 0.6]}
          receiveShadow
        >
          <circleGeometry args={[0.38, 12]} />
          <meshStandardMaterial color="#d8cbb2" roughness={0.95} />
        </mesh>
      ))}
    </group>
  )
}
