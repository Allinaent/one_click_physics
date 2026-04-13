'use client'

import { useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, Sphere, Torus, Box, Float } from "@react-three/drei"
import * as THREE from "three"

function Atom() {
  const nucleusRef = useRef<THREE.Mesh>(null)
  const electron1Ref = useRef<THREE.Group>(null)
  const electron2Ref = useRef<THREE.Group>(null)
  const electron3Ref = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (nucleusRef.current) {
      nucleusRef.current.rotation.y += 0.01
    }
    if (electron1Ref.current) {
      electron1Ref.current.rotation.y += 0.03
      electron1Ref.current.rotation.x = 0.3
    }
    if (electron2Ref.current) {
      electron2Ref.current.rotation.y -= 0.02
      electron2Ref.current.rotation.x = -0.5
    }
    if (electron3Ref.current) {
      electron3Ref.current.rotation.z += 0.025
      electron3Ref.current.rotation.z = 0.8
    }
  })

  return (
    <group>
      <mesh ref={nucleusRef}>
        <Sphere args={[0.5, 32, 32]} />
        <meshStandardMaterial color="#D4AF37" emissive="#D4AF37" emissiveIntensity={0.5} />
      </mesh>

      <group ref={electron1Ref}>
        <Torus args={[2, 0.02, 16, 100]}>
          <meshStandardMaterial color="#D4AF37" transparent opacity={0.3} />
        </Torus>
        <mesh position={[2, 0, 0]}>
          <Sphere args={[0.15, 16, 16]} />
          <meshStandardMaterial color="#F4E4BC" emissive="#F4E4BC" emissiveIntensity={1} />
        </mesh>
      </group>

      <group ref={electron2Ref}>
        <Torus args={[2.8, 0.02, 16, 100]}>
          <meshStandardMaterial color="#D4AF37" transparent opacity={0.3} />
        </Torus>
        <mesh position={[2.8, 0, 0]}>
          <Sphere args={[0.12, 16, 16]} />
          <meshStandardMaterial color="#F4E4BC" emissive="#F4E4BC" emissiveIntensity={1} />
        </mesh>
      </group>

      <group ref={electron3Ref}>
        <Torus args={[3.5, 0.02, 16, 100]}>
          <meshStandardMaterial color="#D4AF37" transparent opacity={0.3} />
        </Torus>
        <mesh position={[3.5, 0, 0]}>
          <Sphere args={[0.1, 16, 16]} />
          <meshStandardMaterial color="#F4E4BC" emissive="#F4E4BC" emissiveIntensity={1} />
        </mesh>
      </group>
    </group>
  )
}

function FloatingCubes() {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <Box args={[0.3, 0.3, 0.3]} position={[-3, 2, -1]}>
        <meshStandardMaterial color="#D4AF37" wireframe />
      </Box>
      <Box args={[0.2, 0.2, 0.2]} position={[3, -1.5, 1]}>
        <meshStandardMaterial color="#F4E4BC" wireframe />
      </Box>
    </Float>
  )
}

export default function PhysicsScene() {
  return (
    <div className="w-full h-80 rounded-2xl overflow-hidden">
      <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#D4AF37" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#F4E4BC" />
        <Atom />
        <FloatingCubes />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  )
}
