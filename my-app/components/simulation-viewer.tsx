'use client'

import { useState, useMemo } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Grid, Line } from '@react-three/drei'
import { motion } from 'framer-motion'
import { Play, Pause, RotateCcw, Settings } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Label } from '@/components/ui/label'
import { Topic } from '@/lib/physics-data'
import * as THREE from 'three'

interface SimulationViewerProps {
  topic: Topic
}

// Pendulum Simulation Component
function PendulumSimulation({ length, mass, angle }: { length: number; mass: number; angle: number }) {
  const bobPosition: [number, number, number] = [
    Math.sin(angle) * length,
    5 - Math.cos(angle) * length,
    0
  ]

  return (
    <group>
      {/* Pivot point */}
      <mesh position={[0, 5, 0]}>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#666" />
      </mesh>
      
      {/* String */}
      <Line
        points={[[0, 5, 0], bobPosition]}
        color="#fff"
        lineWidth={2}
      />
      
      {/* Bob */}
      <mesh position={bobPosition}>
        <sphereGeometry args={[0.3 + mass * 0.1, 32, 32]} />
        <meshStandardMaterial color="#f59e0b" metalness={0.5} roughness={0.3} />
      </mesh>
      
      {/* Support structure */}
      <mesh position={[0, 5.2, 0]}>
        <boxGeometry args={[2, 0.1, 0.5]} />
        <meshStandardMaterial color="#444" />
      </mesh>
    </group>
  )
}

// Projectile Motion Simulation
function ProjectileSimulation({ velocity, angle, gravity }: { velocity: number; angle: number; gravity: number }) {
  const trajectoryPoints = useMemo(() => {
    const points: [number, number, number][] = []
    const v0x = velocity * Math.cos(angle * Math.PI / 180)
    const v0y = velocity * Math.sin(angle * Math.PI / 180)
    
    for (let t = 0; t <= 5; t += 0.1) {
      const x = v0x * t
      const y = v0y * t - 0.5 * gravity * t * t
      if (y >= 0) {
        points.push([x, y, 0])
      }
    }
    return points
  }, [velocity, angle, gravity])

  const arrowDir = useMemo(() => {
    return new THREE.Vector3(
      Math.cos(angle * Math.PI / 180),
      Math.sin(angle * Math.PI / 180),
      0
    )
  }, [angle])

  return (
    <group>
      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#1a1a2e" />
      </mesh>
      
      {/* Trajectory line */}
      <Line
        points={trajectoryPoints}
        color="#f59e0b"
        lineWidth={3}
      />
      
      {/* Projectile */}
      <mesh position={[0, 0.2, 0]}>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={0.3} />
      </mesh>
      
      {/* Velocity vector */}
      <arrowHelper
        args={[arrowDir, new THREE.Vector3(0, 0.2, 0), velocity * 0.3, 0x3b82f6]}
      />
    </group>
  )
}

// Wave Simulation
function WaveSimulation({ amplitude, wavelength }: { amplitude: number; frequency: number; wavelength: number }) {
  const wavePoints = useMemo(() => {
    const points: [number, number, number][] = []
    for (let x = -10; x <= 10; x += 0.1) {
      const y = amplitude * Math.sin((x / wavelength) * Math.PI * 2)
      points.push([x, y, 0])
    }
    return points
  }, [amplitude, wavelength])

  const particlePositions = useMemo(() => {
    const positions: { x: number; y: number }[] = []
    for (let x = -10; x <= 10; x += 0.3) {
      const y = amplitude * Math.sin((x / wavelength) * Math.PI * 2)
      positions.push({ x, y })
    }
    return positions
  }, [amplitude, wavelength])

  return (
    <group>
      {/* Wave line */}
      <Line
        points={wavePoints}
        color="#f59e0b"
        lineWidth={3}
      />
      
      {/* Particles on wave */}
      {particlePositions.map((pos, i) => (
        <mesh key={i} position={[pos.x, pos.y, 0]}>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshStandardMaterial color="#3b82f6" />
        </mesh>
      ))}
      
      {/* Axis */}
      <Line
        points={[[-10, 0, 0], [10, 0, 0]]}
        color="#666"
        lineWidth={1}
      />
    </group>
  )
}

export function SimulationViewer({ topic }: SimulationViewerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [parameters, setParameters] = useState({
    length: 3,
    mass: 1,
    angle: 30,
    velocity: 10,
    gravity: 9.8,
    amplitude: 1,
    frequency: 1,
    wavelength: 4,
  })

  // Determine simulation type based on topic
  const getSimulationType = () => {
    const title = topic.title.toLowerCase()
    if (title.includes('摆') || title.includes('pendulum')) return 'pendulum'
    if (title.includes('抛') || title.includes('projectile')) return 'projectile'
    if (title.includes('波') || title.includes('wave')) return 'wave'
    return 'pendulum' // default
  }

  const simulationType = getSimulationType()

  const renderSimulation = () => {
    switch (simulationType) {
      case 'pendulum':
        return (
          <PendulumSimulation
            length={parameters.length}
            mass={parameters.mass}
            angle={parameters.angle * Math.PI / 180}
          />
        )
      case 'projectile':
        return (
          <ProjectileSimulation
            velocity={parameters.velocity}
            angle={parameters.angle}
            gravity={parameters.gravity}
          />
        )
      case 'wave':
        return (
          <WaveSimulation
            amplitude={parameters.amplitude}
            frequency={parameters.frequency}
            wavelength={parameters.wavelength}
          />
        )
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      {/* 3D Canvas */}
      <div className="aspect-video bg-black rounded-lg overflow-hidden border border-gray-700">
        <Canvas
          camera={{ position: [0, 2, 10], fov: 50 }}
          dpr={[1, 2]}
        >
          <color attach="background" args={['#000000']} />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#f59e0b" />
          
          <Grid
            args={[20, 20]}
            cellSize={1}
            cellThickness={0.5}
            cellColor="#333"
            sectionSize={5}
            sectionThickness={1}
            sectionColor="#444"
            fadeDistance={25}
            fadeStrength={1}
            infiniteGrid
          />
          
          {renderSimulation()}
          
          <OrbitControls
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
          />
        </Canvas>
      </div>

      {/* Controls */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-800/50 rounded-lg p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-white font-semibold flex items-center">
            <Settings className="w-5 h-5 mr-2 text-gold-400" />
            参数控制
          </h3>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsPlaying(!isPlaying)}
              className="border-gold-500/50 text-gold-400 hover:bg-gold-500/10"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setParameters({
                length: 3,
                mass: 1,
                angle: 30,
                velocity: 10,
                gravity: 9.8,
                amplitude: 1,
                frequency: 1,
                wavelength: 4,
              })}
              className="border-gray-600 text-gray-400 hover:bg-gray-700"
            >
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {simulationType === 'pendulum' && (
            <>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <Label className="text-gray-300">摆长 (m)</Label>
                  <span className="text-gold-400 text-sm">{parameters.length.toFixed(1)}</span>
                </div>
                <Slider
                  value={[parameters.length]}
                  onValueChange={(value: number[]) => setParameters(prev => ({ ...prev, length: value[0] }))}
                  min={1}
                  max={5}
                  step={0.1}
                  className="w-full"
                />
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <Label className="text-gray-300">质量 (kg)</Label>
                  <span className="text-gold-400 text-sm">{parameters.mass.toFixed(1)}</span>
                </div>
                <Slider
                  value={[parameters.mass]}
                  onValueChange={(value: number[]) => setParameters(prev => ({ ...prev, mass: value[0] }))}
                  min={0.5}
                  max={3}
                  step={0.1}
                  className="w-full"
                />
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <Label className="text-gray-300">初始角度 (°)</Label>
                  <span className="text-gold-400 text-sm">{parameters.angle.toFixed(0)}</span>
                </div>
                <Slider
                  value={[parameters.angle]}
                  onValueChange={(value: number[]) => setParameters(prev => ({ ...prev, angle: value[0] }))}
                  min={5}
                  max={60}
                  step={1}
                  className="w-full"
                />
              </div>
            </>
          )}

          {simulationType === 'projectile' && (
            <>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <Label className="text-gray-300">初速度 (m/s)</Label>
                  <span className="text-gold-400 text-sm">{parameters.velocity.toFixed(1)}</span>
                </div>
                <Slider
                  value={[parameters.velocity]}
                  onValueChange={(value: number[]) => setParameters(prev => ({ ...prev, velocity: value[0] }))}
                  min={5}
                  max={20}
                  step={0.5}
                  className="w-full"
                />
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <Label className="text-gray-300">抛射角度 (°)</Label>
                  <span className="text-gold-400 text-sm">{parameters.angle.toFixed(0)}</span>
                </div>
                <Slider
                  value={[parameters.angle]}
                  onValueChange={(value: number[]) => setParameters(prev => ({ ...prev, angle: value[0] }))}
                  min={10}
                  max={80}
                  step={1}
                  className="w-full"
                />
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <Label className="text-gray-300">重力加速度 (m/s²)</Label>
                  <span className="text-gold-400 text-sm">{parameters.gravity.toFixed(1)}</span>
                </div>
                <Slider
                  value={[parameters.gravity]}
                  onValueChange={(value: number[]) => setParameters(prev => ({ ...prev, gravity: value[0] }))}
                  min={1}
                  max={20}
                  step={0.1}
                  className="w-full"
                />
              </div>
            </>
          )}

          {simulationType === 'wave' && (
            <>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <Label className="text-gray-300">振幅 (m)</Label>
                  <span className="text-gold-400 text-sm">{parameters.amplitude.toFixed(1)}</span>
                </div>
                <Slider
                  value={[parameters.amplitude]}
                  onValueChange={(value: number[]) => setParameters(prev => ({ ...prev, amplitude: value[0] }))}
                  min={0.1}
                  max={2}
                  step={0.1}
                  className="w-full"
                />
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <Label className="text-gray-300">波长 (m)</Label>
                  <span className="text-gold-400 text-sm">{parameters.wavelength.toFixed(1)}</span>
                </div>
                <Slider
                  value={[parameters.wavelength]}
                  onValueChange={(value: number[]) => setParameters(prev => ({ ...prev, wavelength: value[0] }))}
                  min={1}
                  max={8}
                  step={0.5}
                  className="w-full"
                />
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <Label className="text-gray-300">频率 (Hz)</Label>
                  <span className="text-gold-400 text-sm">{parameters.frequency.toFixed(1)}</span>
                </div>
                <Slider
                  value={[parameters.frequency]}
                  onValueChange={(value: number[]) => setParameters(prev => ({ ...prev, frequency: value[0] }))}
                  min={0.5}
                  max={3}
                  step={0.1}
                  className="w-full"
                />
              </div>
            </>
          )}
        </div>

        {/* Description */}
        <div className="mt-6 p-4 bg-gray-900 rounded-lg">
          <h4 className="text-gold-400 font-medium mb-2">模拟说明</h4>
          <p className="text-gray-400 text-sm">
            使用鼠标左键旋转视角，右键平移，滚轮缩放。调整上方参数可以实时观察物理量的变化。
            这个模拟展示了{topic.title}的基本原理，帮助您直观理解相关概念。
          </p>
        </div>
      </motion.div>
    </div>
  )
}
