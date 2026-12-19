import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

function createRegularPolygon(sides, radius = 1.25, rotationOffset = 0) {
  const shape = new THREE.Shape()
  for (let i = 0; i < sides; i++) {
    const angle = (i / sides) * Math.PI * 2 + rotationOffset
    const x = Math.cos(angle) * radius
    const y = Math.sin(angle) * radius
    if (i === 0) shape.moveTo(x, y)
    else shape.lineTo(x, y)
  }
  shape.closePath()
  return new THREE.ShapeGeometry(shape)
}

function createExtrudedTriPrism(width = 2.0, height = 1.5, depth = 2.1) {
  const shape = new THREE.Shape()
  shape.moveTo(-width / 2, -height / 2)
  shape.lineTo(width / 2, -height / 2)
  shape.lineTo(0, height / 2)
  shape.closePath()
  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false })
  geo.translate(0, 0, -depth / 2)
  geo.computeVertexNormals()
  return geo
}

function FlatPolygon2D({ sides, radius, offset, color, edgeColor = '#1e293b' }) {
  const geo = useMemo(() => createRegularPolygon(sides, radius, offset), [sides, radius, offset])
  const edgesGeo = useMemo(() => new THREE.EdgesGeometry(geo), [geo])

  useEffect(() => {
    return () => {
      geo.dispose()
      edgesGeo.dispose()
    }
  }, [geo, edgesGeo])

  return (
    <group>
      <mesh>
        <primitive object={geo} attach="geometry" />
        <meshStandardMaterial color={color} roughness={0.35} side={THREE.DoubleSide} />
      </mesh>
      <lineSegments>
        <primitive object={edgesGeo} attach="geometry" />
        <lineBasicMaterial color={edgeColor} />
      </lineSegments>
    </group>
  )
}

function ShapeMesh({ concept, color }) {
  const ref = useRef(null)
  const triPrismGeo = useMemo(
    () => (concept === 'triangular_prism' ? createExtrudedTriPrism(1.9, 1.45, 2.0) : null),
    [concept]
  )
  const triPrismEdges = useMemo(
    () => (triPrismGeo ? new THREE.EdgesGeometry(triPrismGeo) : null),
    [triPrismGeo]
  )

  useEffect(() => {
    return () => {
      triPrismGeo?.dispose()
      triPrismEdges?.dispose()
    }
  }, [triPrismGeo, triPrismEdges])

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.65
    }
  })

  switch (concept) {
    /* ===== 8 TRUE FLAT 2D SHAPES ===== */
    case 'circle':
      return (
        <group ref={ref}>
          <mesh>
            <circleGeometry args={[1.28, 48]} />
            <meshStandardMaterial color={color || '#facc15'} roughness={0.35} side={THREE.DoubleSide} />
          </mesh>
          <mesh>
            <torusGeometry args={[1.28, 0.04, 10, 48]} />
            <meshStandardMaterial color="#f97316" roughness={0.3} />
          </mesh>
        </group>
      )

    case 'oval':
      return (
        <group ref={ref} scale={[0.78, 1.15, 1]}>
          <mesh>
            <circleGeometry args={[1.18, 48]} />
            <meshStandardMaterial color={color || '#ec4899'} roughness={0.35} side={THREE.DoubleSide} />
          </mesh>
          <mesh>
            <torusGeometry args={[1.18, 0.04, 10, 48]} />
            <meshStandardMaterial color="#be185d" roughness={0.3} />
          </mesh>
        </group>
      )

    case 'square':
      return (
        <group ref={ref}>
          <FlatPolygon2D sides={4} radius={1.45} offset={Math.PI / 4} color={color || '#3b82f6'} edgeColor="#1d4ed8" />
        </group>
      )

    case 'rectangle':
      return (
        <group ref={ref}>
          <mesh>
            <planeGeometry args={[2.55, 1.28]} />
            <meshStandardMaterial color={color || '#e69138'} roughness={0.35} side={THREE.DoubleSide} />
          </mesh>
          {[
            [-1.275, 0.64, 0],
            [1.275, 0.64, 0],
            [-1.275, -0.64, 0],
            [1.275, -0.64, 0],
          ].map((pos, i) => (
            <mesh key={i} position={pos}>
              <sphereGeometry args={[0.08, 12, 10]} />
              <meshStandardMaterial color="#00d4b8" />
            </mesh>
          ))}
        </group>
      )

    case 'triangle':
      return (
        <group ref={ref} position={[0, -0.2, 0]}>
          <FlatPolygon2D sides={3} radius={1.42} offset={Math.PI / 2} color={color || '#10b981'} edgeColor="#047857" />
        </group>
      )

    case 'pentagon':
      return (
        <group ref={ref} position={[0, -0.05, 0]}>
          <FlatPolygon2D sides={5} radius={1.32} offset={Math.PI / 2} color={color || '#6366f1'} edgeColor="#3730a3" />
        </group>
      )

    case 'hexagon':
      return (
        <group ref={ref}>
          <FlatPolygon2D sides={6} radius={1.32} offset={0} color={color || '#fbbf24'} edgeColor="#b45309" />
        </group>
      )

    case 'octagon':
      return (
        <group ref={ref}>
          <FlatPolygon2D sides={8} radius={1.32} offset={Math.PI / 8} color={color || '#ef4444'} edgeColor="#991b1b" />
        </group>
      )

    /* ===== 8 TRUE SOLID 3D SHAPES ===== */
    case 'sphere':
      return (
        <group ref={ref}>
          <mesh castShadow>
            <sphereGeometry args={[1.2, 36, 28]} />
            <meshStandardMaterial color={color || '#ff595e'} roughness={0.28} metalness={0.12} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.21, 0.032, 10, 40]} />
            <meshStandardMaterial color="#fde047" />
          </mesh>
        </group>
      )

    case 'cylinder':
      return (
        <group ref={ref}>
          <mesh castShadow>
            <cylinderGeometry args={[0.92, 0.92, 2.0, 36]} />
            <meshStandardMaterial color={color || '#a1622e'} roughness={0.35} metalness={0.08} />
          </mesh>
          <mesh position={[0, 1.0, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.92, 0.04, 12, 36]} />
            <meshStandardMaterial color="#fde047" />
          </mesh>
          <mesh position={[0, -1.0, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.92, 0.04, 12, 36]} />
            <meshStandardMaterial color="#fde047" />
          </mesh>
        </group>
      )

    case 'cone':
      return (
        <group ref={ref}>
          <mesh castShadow>
            <coneGeometry args={[1.08, 2.2, 36]} />
            <meshStandardMaterial color={color || '#ff7b00'} roughness={0.35} metalness={0.08} />
          </mesh>
          <mesh position={[0, -1.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.08, 0.04, 12, 36]} />
            <meshStandardMaterial color="#fde047" />
          </mesh>
          <mesh position={[0, 1.11, 0]}>
            <sphereGeometry args={[0.085, 12, 12]} />
            <meshStandardMaterial color="#00d4b8" />
          </mesh>
        </group>
      )

    case 'cube':
      return (
        <group ref={ref} rotation={[0.32, 0.5, 0]}>
          <mesh castShadow>
            <boxGeometry args={[1.65, 1.65, 1.65]} />
            <meshStandardMaterial color={color || '#8b5cf6'} roughness={0.32} metalness={0.08} />
          </mesh>
        </group>
      )

    case 'cuboid':
      return (
        <group ref={ref} rotation={[0.28, 0.45, 0]}>
          <mesh castShadow>
            <boxGeometry args={[2.35, 1.15, 1.05]} />
            <meshStandardMaterial color={color || '#06b6d4'} roughness={0.32} metalness={0.08} />
          </mesh>
        </group>
      )

    case 'triangular_prism':
      return (
        <group ref={ref} rotation={[0.22, 0.5, 0]}>
          {triPrismGeo && (
            <>
              <mesh castShadow>
                <primitive object={triPrismGeo} attach="geometry" />
                <meshStandardMaterial color={color || '#f97316'} roughness={0.35} />
              </mesh>
              {triPrismEdges && (
                <lineSegments>
                  <primitive object={triPrismEdges} attach="geometry" />
                  <lineBasicMaterial color="#9a3412" />
                </lineSegments>
              )}
            </>
          )}
        </group>
      )

    case 'pyramid':
      return (
        <group ref={ref} rotation={[0, Math.PI / 4, 0]}>
          <mesh castShadow>
            <coneGeometry args={[1.25, 2.0, 4]} />
            <meshStandardMaterial color={color || '#eab308'} roughness={0.32} metalness={0.18} />
          </mesh>
          <mesh position={[0, 1.02, 0]}>
            <sphereGeometry args={[0.08, 12, 12]} />
            <meshStandardMaterial color="#00d4b8" />
          </mesh>
        </group>
      )

    case 'hemisphere':
      return (
        <group ref={ref} position={[0, -0.35, 0]} rotation={[0.25, 0, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[1.25, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color={color || '#14b8a6'} roughness={0.32} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <circleGeometry args={[1.25, 36]} />
            <meshStandardMaterial color="#0f766e" roughness={0.45} side={THREE.DoubleSide} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.25, 0.04, 10, 36]} />
            <meshStandardMaterial color="#fde047" />
          </mesh>
        </group>
      )

    default:
      return null
  }
}

/**
 * Interactive 2D/3D shape inspector embedded inside the Learning Panel.
 * Kids can drag to spin every shape and clearly see flat 2D shapes vs solid 3D shapes.
 */
export default function ShapeDisplay({ concept, color, dimensionLabel }) {
  return (
    <div className="shape-display-wrapper">
      <div className="shape-display-canvas">
        <Canvas camera={{ position: [0, 0.5, 4.45], fov: 42 }} dpr={[1, 1.5]}>
          <color attach="background" args={['#eef8ff']} />
          <ambientLight intensity={0.68} />
          <directionalLight position={[4, 5, 5]} intensity={1.15} color="#fff9e6" />
          <directionalLight position={[-4, -2, -3]} intensity={0.48} color="#bfdbfe" />
          <ShapeMesh concept={concept} color={color} />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            minPolarAngle={0.18}
            maxPolarAngle={Math.PI - 0.18}
          />
        </Canvas>
      </div>
      <div className="shape-display-hint">
        <span>Drag to spin &amp; inspect!</span>
        <span className="shape-dim-pill">{dimensionLabel}</span>
      </div>
    </div>
  )
}
