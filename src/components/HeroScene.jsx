import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sphere, MeshDistortMaterial, Float, Stars, Trail } from '@react-three/drei'
import * as THREE from 'three'

function FloatingOrb({ position, color, scale = 1, speed = 1, distort = 0.4 }) {
  const meshRef = useRef()

  useFrame((state) => {
    if (!meshRef.current) return
    meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * speed * 0.4) * 0.3
    meshRef.current.rotation.y += 0.003 * speed
  })

  return (
    <Float speed={speed * 1.5} rotationIntensity={0.5} floatIntensity={0.8}>
      <Sphere ref={meshRef} args={[1, 64, 64]} position={position} scale={scale}>
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={distort}
          speed={2}
          roughness={0.1}
          metalness={0.8}
          transparent
          opacity={0.85}
          envMapIntensity={1}
        />
      </Sphere>
    </Float>
  )
}

function ParticleField() {
  const pointsRef = useRef()
  const count = 1800

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 0] = (Math.random() - 0.5) * 30
      pos[i * 3 + 1] = (Math.random() - 0.5) * 30
      pos[i * 3 + 2] = (Math.random() - 0.5) * 30
    }
    return pos
  }, [])

  useFrame((state) => {
    if (!pointsRef.current) return
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.04
    pointsRef.current.rotation.x = state.clock.elapsedTime * 0.015
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        color="#6c63ff"
        transparent
        opacity={0.55}
        sizeAttenuation
      />
    </points>
  )
}

function RingObject() {
  const ringRef = useRef()

  useFrame((state) => {
    if (!ringRef.current) return
    ringRef.current.rotation.x = state.clock.elapsedTime * 0.25
    ringRef.current.rotation.y = state.clock.elapsedTime * 0.18
  })

  return (
    <Float speed={1.5} floatIntensity={0.5}>
      <mesh ref={ringRef} position={[2.5, 0.5, -1]}>
        <torusGeometry args={[1.4, 0.06, 16, 80]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={0.4}
          transparent
          opacity={0.7}
          roughness={0.2}
          metalness={0.9}
        />
      </mesh>
    </Float>
  )
}

function IcosahedronObject() {
  const meshRef = useRef()

  useFrame((state) => {
    if (!meshRef.current) return
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.3
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.4
    meshRef.current.rotation.z = state.clock.elapsedTime * 0.2
  })

  return (
    <Float speed={2} floatIntensity={1.2} rotationIntensity={0.6}>
      <mesh ref={meshRef} position={[-2.8, 1.2, -0.5]} scale={0.7}>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial
          color="#ff6584"
          emissive="#ff6584"
          emissiveIntensity={0.25}
          wireframe
          transparent
          opacity={0.7}
        />
      </mesh>
    </Float>
  )
}

function BoxObject() {
  const meshRef = useRef()

  useFrame((state) => {
    if (!meshRef.current) return
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.5
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.3
  })

  return (
    <Float speed={1.8} floatIntensity={0.9}>
      <mesh ref={meshRef} position={[3.5, -1.5, 0.5]} scale={0.55}>
        <boxGeometry args={[1.5, 1.5, 1.5]} />
        <meshStandardMaterial
          color="#6c63ff"
          emissive="#6c63ff"
          emissiveIntensity={0.3}
          wireframe
          transparent
          opacity={0.65}
        />
      </mesh>
    </Float>
  )
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 60 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
    >
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={1} color="#6c63ff" />
      <pointLight position={[-5, -5, -5]} intensity={0.6} color="#00d4ff" />
      <pointLight position={[0, 5, 0]} intensity={0.4} color="#ff6584" />

      <Stars radius={80} depth={50} count={3000} factor={3} saturation={0} fade speed={1} />

      <FloatingOrb position={[0, 0, 0]} color="#6c63ff" scale={1.8} speed={1} distort={0.5} />
      <FloatingOrb position={[-3.5, -1, -2]} color="#00d4ff" scale={0.7} speed={1.5} distort={0.3} />
      <FloatingOrb position={[3, 1.5, -3]} color="#ff6584" scale={0.5} speed={0.8} distort={0.6} />

      <RingObject />
      <IcosahedronObject />
      <BoxObject />
      <ParticleField />
    </Canvas>
  )
}
