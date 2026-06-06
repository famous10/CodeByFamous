import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

function SkillOrb({ position, color, label }) {
  const meshRef = useRef()
  const glowRef = useRef()

  useFrame((state) => {
    if (!meshRef.current) return
    meshRef.current.rotation.y += 0.01
    const pulse = Math.sin(state.clock.elapsedTime * 2 + position[0]) * 0.05 + 1
    meshRef.current.scale.setScalar(pulse)
  })

  return (
    <Float speed={2} floatIntensity={0.6} rotationIntensity={0.3}>
      <group position={position}>
        {/* Glow sphere */}
        <mesh ref={glowRef} scale={1.4}>
          <sphereGeometry args={[0.3, 16, 16]} />
          <meshBasicMaterial color={color} transparent opacity={0.06} />
        </mesh>
        {/* Core */}
        <mesh ref={meshRef}>
          <sphereGeometry args={[0.28, 32, 32]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.5}
            roughness={0.1}
            metalness={0.8}
          />
        </mesh>
      </group>
    </Float>
  )
}

function ConnectingLines({ positions }) {
  const lineRef = useRef()

  const geometry = useMemo(() => {
    const pts = []
    positions.forEach((p, i) => {
      if (i < positions.length - 1) {
        pts.push(new THREE.Vector3(...p))
        pts.push(new THREE.Vector3(...positions[i + 1]))
      }
    })
    return new THREE.BufferGeometry().setFromPoints(pts)
  }, [positions])

  useFrame((state) => {
    if (!lineRef.current) return
    lineRef.current.material.opacity = 0.1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.05
  })

  return (
    <lineSegments ref={lineRef} geometry={geometry}>
      <lineBasicMaterial color="#6c63ff" transparent opacity={0.12} />
    </lineSegments>
  )
}

function RotatingGrid() {
  const groupRef = useRef()

  useFrame((state) => {
    if (!groupRef.current) return
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.08
    groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.15
  })

  const skillPositions = [
    [0, 0, 0],
    [2.2, 0.8, -0.5],
    [-2.2, 0.8, -0.5],
    [1.3, -1.8, 0.5],
    [-1.3, -1.8, 0.5],
    [0, 2.2, -0.5],
    [2.5, -0.5, 0.8],
    [-2.5, -0.5, 0.8],
    [0, -2.5, -0.3],
  ]

  const colors = [
    '#6c63ff', '#00d4ff', '#ff6584',
    '#fbbf24', '#34d399', '#f472b6',
    '#60a5fa', '#a78bfa', '#fb923c'
  ]

  return (
    <group ref={groupRef}>
      {skillPositions.map((pos, i) => (
        <SkillOrb key={i} position={pos} color={colors[i]} />
      ))}
      <ConnectingLines positions={skillPositions} />
    </group>
  )
}

export default function SkillsScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 55 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#6c63ff" />
      <pointLight position={[-5, -5, -5]} intensity={0.5} color="#00d4ff" />

      <RotatingGrid />
    </Canvas>
  )
}
