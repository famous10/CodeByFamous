import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sphere, Text3D, Center } from '@react-three/drei'
import * as THREE from 'three'

function CodeCube({ position, rotation, color, size = 1 }) {
  const meshRef = useRef()

  useFrame((state) => {
    if (!meshRef.current) return
    meshRef.current.rotation.x = state.clock.elapsedTime * rotation[0]
    meshRef.current.rotation.y = state.clock.elapsedTime * rotation[1]
    meshRef.current.rotation.z = state.clock.elapsedTime * rotation[2]
  })

  return (
    <Float speed={2} floatIntensity={0.5}>
      <mesh ref={meshRef} position={position} scale={size}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.2}
          transparent
          opacity={0.5}
          roughness={0.3}
          metalness={0.8}
          wireframe
        />
      </mesh>
    </Float>
  )
}

function CentralSphere() {
  const meshRef = useRef()

  useFrame((state) => {
    if (!meshRef.current) return
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.15
  })

  return (
    <Float speed={1.2} floatIntensity={0.3} rotationIntensity={0.2}>
      <Sphere ref={meshRef} args={[1.5, 64, 64]} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color="#6c63ff"
          distort={0.3}
          speed={1.5}
          roughness={0.05}
          metalness={0.9}
          transparent
          opacity={0.7}
        />
      </Sphere>
    </Float>
  )
}

function OrbitRing({ radius, speed, color, tilt = 0 }) {
  const groupRef = useRef()

  useFrame((state) => {
    if (!groupRef.current) return
    groupRef.current.rotation.y = state.clock.elapsedTime * speed
  })

  const points = []
  for (let i = 0; i <= 128; i++) {
    const angle = (i / 128) * Math.PI * 2
    points.push(new THREE.Vector3(
      Math.cos(angle) * radius,
      0,
      Math.sin(angle) * radius
    ))
  }
  const geometry = new THREE.BufferGeometry().setFromPoints(points)

  return (
    <group ref={groupRef} rotation={[tilt, 0, 0]}>
      <line geometry={geometry}>
        <lineBasicMaterial color={color} transparent opacity={0.3} />
      </line>
    </group>
  )
}

export default function AboutScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 55 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={1.2} color="#6c63ff" />
      <pointLight position={[-5, -3, 3]} intensity={0.6} color="#00d4ff" />
      <pointLight position={[0, -5, -5]} intensity={0.4} color="#ff6584" />

      <CentralSphere />

      <OrbitRing radius={2.5} speed={0.4} color="#6c63ff" tilt={Math.PI / 4} />
      <OrbitRing radius={2.2} speed={-0.3} color="#00d4ff" tilt={Math.PI / 6} />
      <OrbitRing radius={2.8} speed={0.2} color="#ff6584" tilt={Math.PI / 3} />

      <CodeCube position={[2.5, 0, 0]} rotation={[0.3, 0.5, 0]} color="#6c63ff" size={0.5} />
      <CodeCube position={[-2.5, 0.5, 0]} rotation={[-0.2, 0.4, 0.1]} color="#00d4ff" size={0.4} />
      <CodeCube position={[0, 2, -1]} rotation={[0.5, -0.3, 0.2]} color="#ff6584" size={0.35} />
      <CodeCube position={[0, -2.2, -0.5]} rotation={[0.1, 0.6, -0.2]} color="#6c63ff" size={0.45} />
    </Canvas>
  )
}
