'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Stars, Sphere, MeshDistortMaterial } from '@react-three/drei'
import { useRef, useMemo } from 'react'
import * as THREE from 'three'

function AtomModel() {
  const groupRef = useRef<THREE.Group>(null)
  const electron1Ref = useRef<THREE.Mesh>(null)
  const electron2Ref = useRef<THREE.Mesh>(null)
  const electron3Ref = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.1
    }
    if (electron1Ref.current) {
      const time = state.clock.elapsedTime
      electron1Ref.current.position.x = Math.cos(time) * 3
      electron1Ref.current.position.z = Math.sin(time) * 3
    }
    if (electron2Ref.current) {
      const time = state.clock.elapsedTime + 2
      electron2Ref.current.position.x = Math.cos(time) * 3
      electron2Ref.current.position.y = Math.sin(time) * 3
    }
    if (electron3Ref.current) {
      const time = state.clock.elapsedTime + 4
      electron3Ref.current.position.y = Math.cos(time) * 3
      electron3Ref.current.position.z = Math.sin(time) * 3
    }
  })

  return (
    <group ref={groupRef}>
      {/* Nucleus */}
      <Sphere args={[0.8, 32, 32]}>
        <MeshDistortMaterial
          color="#f59e0b"
          emissive="#b45309"
          emissiveIntensity={0.5}
          distort={0.3}
          speed={2}
          roughness={0.2}
        />
      </Sphere>

      {/* Electron orbits */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3, 0.02, 16, 100]} />
        <meshBasicMaterial color="#fbbf24" transparent opacity={0.3} />
      </mesh>
      <mesh rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[3, 0.02, 16, 100]} />
        <meshBasicMaterial color="#fbbf24" transparent opacity={0.3} />
      </mesh>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[3, 0.02, 16, 100]} />
        <meshBasicMaterial color="#fbbf24" transparent opacity={0.3} />
      </mesh>

      {/* Electrons */}
      <Sphere ref={electron1Ref} args={[0.2, 16, 16]}>
        <meshStandardMaterial
          color="#60a5fa"
          emissive="#3b82f6"
          emissiveIntensity={0.8}
        />
      </Sphere>
      <Sphere ref={electron2Ref} args={[0.2, 16, 16]}>
        <meshStandardMaterial
          color="#60a5fa"
          emissive="#3b82f6"
          emissiveIntensity={0.8}
        />
      </Sphere>
      <Sphere ref={electron3Ref} args={[0.2, 16, 16]}>
        <meshStandardMaterial
          color="#60a5fa"
          emissive="#3b82f6"
          emissiveIntensity={0.8}
        />
      </Sphere>
    </group>
  )
}

function FloatingParticles() {
  const particlesRef = useRef<THREE.Points>(null)

  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(200 * 3)
    const colors = new Float32Array(200 * 3)
    for (let i = 0; i < 200; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20
      
      // Gold color variation
      colors[i * 3] = 0.96 + Math.random() * 0.04
      colors[i * 3 + 1] = 0.75 + Math.random() * 0.1
      colors[i * 3 + 2] = 0.14 + Math.random() * 0.1
    }
    return [positions, colors]
  }, [])

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    return geo
  }, [positions, colors])

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.02
      particlesRef.current.rotation.x = state.clock.elapsedTime * 0.01
    }
  })

  return (
    <points ref={particlesRef} geometry={geometry}>
      <pointsMaterial
        size={0.08}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
      />
    </points>
  )
}

function WaveEffect() {
  const waveRef = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (waveRef.current) {
      const positions = waveRef.current.geometry.attributes.position.array as Float32Array
      for (let i = 0; i < positions.length; i += 3) {
        const x = positions[i]
        const y = positions[i + 1]
        positions[i + 2] = Math.sin(x * 0.5 + state.clock.elapsedTime) * 0.5 +
                           Math.cos(y * 0.5 + state.clock.elapsedTime * 0.8) * 0.3
      }
      waveRef.current.geometry.attributes.position.needsUpdate = true
    }
  })

  return (
    <mesh ref={waveRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -5, 0]}>
      <planeGeometry args={[20, 20, 50, 50]} />
      <meshStandardMaterial
        color="#1e3a5f"
        wireframe
        transparent
        opacity={0.3}
      />
    </mesh>
  )
}

export function PhysicsScene() {
  return (
    <div className="absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={['#000000']} />
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#f59e0b" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#3b82f6" />
        <spotLight
          position={[0, 10, 0]}
          angle={Math.PI / 6}
          penumbra={1}
          intensity={0.8}
          color="#fbbf24"
        />

        <Stars
          radius={100}
          depth={50}
          count={5000}
          factor={4}
          saturation={0}
          fade
          speed={1}
        />

        <AtomModel />
        <FloatingParticles />
        <WaveEffect />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
      </Canvas>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black pointer-events-none" />
    </div>
  )
}
