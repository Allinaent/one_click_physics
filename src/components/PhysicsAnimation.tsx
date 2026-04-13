'use client'

import { useRef, useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Float, Sphere, Line, Trail } from '@react-three/drei'
import * as THREE from 'three'

interface PhysicsAnimationProps {
  type: 'atom' | 'wave' | 'pendulum' | 'orbit' | 'electric' | 'spring' | 'magnetic' | 'projectile'
}

function AtomModel() {
  const groupRef = useRef<THREE.Group>(null)
  
  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.005
    }
  })

  return (
    <group ref={groupRef}>
      <Sphere args={[0.5, 32, 32]}>
        <meshStandardMaterial color="#d4af37" emissive="#d4af37" emissiveIntensity={0.5} />
      </Sphere>
      
      {[0, 1, 2].map((i) => (
        <group key={i} rotation={[0, (i * Math.PI * 2) / 3, 0]}>
          <mesh rotation={[Math.PI / 3, 0, 0]}>
            <torusGeometry args={[1.5, 0.02, 16, 100]} />
            <meshStandardMaterial color="#f5d76e" emissive="#f5d76e" emissiveIntensity={0.3} />
          </mesh>
          <Electron angle={(i * Math.PI * 2) / 3} />
        </group>
      ))}
    </group>
  )
}

function Electron({ angle }: { angle: number }) {
  const ref = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.elapsedTime * 2 + angle
      ref.current.position.x = Math.cos(t) * 1.5
      ref.current.position.y = Math.sin(t) * 0.75
      ref.current.position.z = Math.sin(t) * 1.3
    }
  })

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.1, 16, 16]} />
      <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1} />
    </mesh>
  )
}

function WaveModel() {
  const meshRef = useRef<THREE.Mesh>(null)
  const [positions, setPositions] = useState<Float32Array | null>(null)

  useEffect(() => {
    const geometry = new THREE.PlaneGeometry(4, 4, 50, 50)
    setPositions(geometry.attributes.position.array as Float32Array)
  }, [])

  useFrame((state) => {
    if (positions && meshRef.current) {
      const time = state.clock.elapsedTime
      const posArray = positions
      
      for (let i = 0; i < posArray.length; i += 3) {
        const x = posArray[i]
        const y = posArray[i + 1]
        posArray[i + 2] = Math.sin(x * 2 + time) * 0.3 + Math.sin(y * 2 + time) * 0.3
      }
      
      meshRef.current.geometry.attributes.position.needsUpdate = true
    }
  })

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 3, 0, 0]}>
      <planeGeometry args={[4, 4, 50, 50]} />
      <meshStandardMaterial
        color="#d4af37"
        wireframe
        emissive="#d4af37"
        emissiveIntensity={0.3}
      />
    </mesh>
  )
}

function OrbitModel() {
  const groupRef = useRef<THREE.Group>(null)
  
  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.01
    }
  })

  return (
    <group ref={groupRef}>
      <Sphere args={[0.8, 32, 32]}>
        <meshStandardMaterial color="#d4af37" emissive="#d4af37" emissiveIntensity={0.5} />
      </Sphere>
      
      {[1, 1.5, 2].map((radius, i) => (
        <group key={i}>
          <mesh rotation={[Math.PI / 4, i * 0.5, 0]}>
            <torusGeometry args={[radius, 0.01, 16, 100]} />
            <meshStandardMaterial color="#f5d76e" transparent opacity={0.5} />
          </mesh>
          <OrbitingPlanet radius={radius} speed={1 / (i + 1)} offset={i * Math.PI / 3} />
        </group>
      ))}
    </group>
  )
}

function OrbitingPlanet({ radius, speed, offset }: { radius: number; speed: number; offset: number }) {
  const ref = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.elapsedTime * speed + offset
      ref.current.position.x = Math.cos(t) * radius
      ref.current.position.z = Math.sin(t) * radius
    }
  })

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.15, 16, 16]} />
      <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.5} />
    </mesh>
  )
}

function PendulumModel() {
  const pivotRef = useRef<THREE.Group>(null)
  
  useFrame((state) => {
    if (pivotRef.current) {
      pivotRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 2) * 0.5
    }
  })

  return (
    <group>
      <mesh position={[0, 1, 0]}>
        <boxGeometry args={[2, 0.05, 0.05]} />
        <meshStandardMaterial color="#666666" />
      </mesh>
      
      <group ref={pivotRef} position={[0, 1, 0]}>
        <mesh position={[0, -1.5, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 1.5, 16]} />
          <meshStandardMaterial color="#d4af37" />
        </mesh>
        <Sphere args={[0.2, 32, 32]} position={[0, -1.5, 0]}>
          <meshStandardMaterial color="#d4af37" emissive="#d4af37" emissiveIntensity={0.5} />
        </Sphere>
      </group>
    </group>
  )
}

function ElectricFieldModel() {
  const groupRef = useRef<THREE.Group>(null)
  const [fieldLines, setFieldLines] = useState<THREE.Vector3[][]>([])
  
  useEffect(() => {
    const lines: THREE.Vector3[][] = []
    const numLines = 12
    
    for (let i = 0; i < numLines; i++) {
      const angle = (i / numLines) * Math.PI * 2
      const points: THREE.Vector3[] = []
      
      for (let r = 0.3; r < 2; r += 0.1) {
        points.push(new THREE.Vector3(
          Math.cos(angle) * r,
          Math.sin(angle) * r,
          0
        ))
      }
      lines.push(points)
    }
    setFieldLines(lines)
  }, [])

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3
    }
  })

  return (
    <group ref={groupRef}>
      <Sphere args={[0.3, 32, 32]}>
        <meshStandardMaterial color="#ff4444" emissive="#ff4444" emissiveIntensity={0.8} />
      </Sphere>
      
      {fieldLines.map((points, i) => (
        <Line
          key={i}
          points={points}
          color="#f5d76e"
          lineWidth={1}
          transparent
          opacity={0.6}
        />
      ))}
      
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <ArrowModel 
          key={i} 
          angle={(i / 8) * Math.PI * 2} 
          radius={1.2 + Math.sin(i) * 0.3}
        />
      ))}
    </group>
  )
}

function ArrowModel({ angle, radius }: { angle: number; radius: number }) {
  const ref = useRef<THREE.Group>(null)
  
  useFrame((state) => {
    if (ref.current) {
      const pulse = Math.sin(state.clock.elapsedTime * 3 + angle) * 0.1
      ref.current.position.x = Math.cos(angle) * (radius + pulse)
      ref.current.position.y = Math.sin(angle) * (radius + pulse)
      ref.current.rotation.z = angle
    }
  })

  return (
    <group ref={ref}>
      <mesh>
        <coneGeometry args={[0.08, 0.2, 8]} />
        <meshStandardMaterial color="#f5d76e" emissive="#f5d76e" emissiveIntensity={0.5} />
      </mesh>
    </group>
  )
}

function SpringModel() {
  const groupRef = useRef<THREE.Group>(null)
  const springRef = useRef<THREE.Mesh>(null)
  const ballRef = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    const displacement = Math.sin(state.clock.elapsedTime * 3) * 0.8
    
    if (ballRef.current) {
      ballRef.current.position.y = -1.5 - displacement
    }
  })

  return (
    <group ref={groupRef}>
      <mesh position={[0, 1.5, 0]}>
        <boxGeometry args={[1, 0.1, 0.5]} />
        <meshStandardMaterial color="#666666" />
      </mesh>
      
      <mesh position={[0, 1.4, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.2, 16]} />
        <meshStandardMaterial color="#d4af37" />
      </mesh>
      
      <SpringCoil />
      
      <mesh ref={ballRef} position={[0, -1.5, 0]}>
        <sphereGeometry args={[0.25, 32, 32]} />
        <meshStandardMaterial color="#d4af37" emissive="#d4af37" emissiveIntensity={0.5} />
      </mesh>
    </group>
  )
}

function SpringCoil() {
  const points = []
  const coils = 8
  const height = 2.5
  const radius = 0.3
  
  for (let i = 0; i <= coils * 20; i++) {
    const t = i / (coils * 20)
    const angle = t * coils * Math.PI * 2
    points.push(new THREE.Vector3(
      Math.cos(angle) * radius,
      1.3 - t * height,
      Math.sin(angle) * radius
    ))
  }

  return (
    <Line
      points={points}
      color="#d4af37"
      lineWidth={2}
    />
  )
}

function MagneticFieldModel() {
  const groupRef = useRef<THREE.Group>(null)
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.005
    }
  })

  return (
    <group ref={groupRef}>
      <mesh position={[-0.5, 0, 0]}>
        <boxGeometry args={[0.8, 1.5, 0.8]} />
        <meshStandardMaterial color="#ff4444" emissive="#ff4444" emissiveIntensity={0.3} />
      </mesh>
      <mesh position={[0.5, 0, 0]}>
        <boxGeometry args={[0.8, 1.5, 0.8]} />
        <meshStandardMaterial color="#4444ff" emissive="#4444ff" emissiveIntensity={0.3} />
      </mesh>
      
      <MagneticFieldLines />
      
      <mesh position={[-0.5, 0.85, 0]}>
        <boxGeometry args={[0.6, 0.1, 0.6]} />
        <meshStandardMaterial color="#666666" />
      </mesh>
      <mesh position={[0.5, 0.85, 0]}>
        <boxGeometry args={[0.6, 0.1, 0.6]} />
        <meshStandardMaterial color="#666666" />
      </mesh>
    </group>
  )
}

function MagneticFieldLines() {
  const lines: THREE.Vector3[][] = []
  
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2
    const points: THREE.Vector3[] = []
    
    for (let t = 0; t <= 1; t += 0.05) {
      const x = (t - 0.5) * 4
      const y = Math.sin(t * Math.PI) * 1.5 * Math.cos(angle)
      const z = Math.sin(t * Math.PI) * 1.5 * Math.sin(angle)
      points.push(new THREE.Vector3(x, y, z))
    }
    lines.push(points)
  }

  return (
    <>
      {lines.map((points, i) => (
        <Line
          key={i}
          points={points}
          color="#f5d76e"
          lineWidth={1}
          transparent
          opacity={0.5}
        />
      ))}
    </>
  )
}

function ProjectileModel() {
  const ballRef = useRef<THREE.Mesh>(null)
  const trailRef = useRef<THREE.Vector3[]>([])
  const [trailPoints, setTrailPoints] = useState<THREE.Vector3[]>([])
  
  useFrame((state) => {
    const t = (state.clock.elapsedTime % 3)
    const v0 = 3
    const angle = Math.PI / 4
    const g = 2
    
    const x = v0 * Math.cos(angle) * t - 2
    const y = v0 * Math.sin(angle) * t - 0.5 * g * t * t
    
    if (ballRef.current) {
      ballRef.current.position.x = x
      ballRef.current.position.y = y
      
      trailRef.current.push(new THREE.Vector3(x, y, 0))
      if (trailRef.current.length > 50) {
        trailRef.current.shift()
      }
      setTrailPoints([...trailRef.current])
    }
  })

  return (
    <group>
      <mesh position={[-2, -0.5, 0]} rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[0.8, 0.1, 0.3]} />
        <meshStandardMaterial color="#666666" />
      </mesh>
      
      <mesh position={[0, -0.6, 0]}>
        <boxGeometry args={[6, 0.1, 0.5]} />
        <meshStandardMaterial color="#333333" />
      </mesh>
      
      <mesh ref={ballRef} position={[-2, 0, 0]}>
        <sphereGeometry args={[0.15, 32, 32]} />
        <meshStandardMaterial color="#d4af37" emissive="#d4af37" emissiveIntensity={0.5} />
      </mesh>
      
      {trailPoints.length > 1 && (
        <Line
          points={trailPoints}
          color="#f5d76e"
          lineWidth={2}
          transparent
          opacity={0.6}
        />
      )}
    </group>
  )
}

export default function PhysicsAnimation({ type }: PhysicsAnimationProps) {
  const models: Record<string, React.FC> = {
    atom: AtomModel,
    wave: WaveModel,
    orbit: OrbitModel,
    pendulum: PendulumModel,
    electric: ElectricFieldModel,
    spring: SpringModel,
    magnetic: MagneticFieldModel,
    projectile: ProjectileModel,
  }
  
  const Model = models[type] || AtomModel

  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#d4af37" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ffffff" />
      
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <Model />
      </Float>
      
      <OrbitControls enableZoom={false} enablePan={false} />
    </Canvas>
  )
}
