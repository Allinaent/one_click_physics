'use client'

import { useState, useMemo } from 'react'
import { useParams } from 'next/navigation'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Grid, Line } from '@react-three/drei'
import { motion } from 'framer-motion'
import { Play, Pause, RotateCcw, Settings, ArrowLeft, Info } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import * as THREE from 'three'

// 模拟数据定义
const simulationData: Record<string, {
  title: string
  description: string
  theory: string
  formula: string
  difficulty: string
}> = {
  pendulum: {
    title: '单摆运动',
    description: '探索单摆的周期与摆长、重力加速度的关系',
    theory: '单摆是一种理想化的物理模型，由一根不可伸长的轻绳和一个小球组成。当摆角很小时（小于5°），单摆的运动可以近似看作简谐运动。',
    formula: 'T = 2π√(L/g)',
    difficulty: '入门',
  },
  projectile: {
    title: '抛体运动',
    description: '模拟抛体运动轨迹，理解速度分解和射程计算',
    theory: '抛体运动是指物体在重力作用下沿抛物线轨迹运动。可以将速度分解为水平分量和垂直分量分别分析。',
    formula: 'x = v₀cos(θ)t, y = v₀sin(θ)t - ½gt²',
    difficulty: '入门',
  },
  wave: {
    title: '机械波',
    description: '观察波的传播、干涉和衍射现象',
    theory: '机械波是振动在介质中的传播。波速等于波长乘以频率。波的传播伴随着能量的传递。',
    formula: 'v = λf',
    difficulty: '中级',
  },
  atom: {
    title: '原子结构',
    description: '探索原子核式结构和电子轨道运动',
    theory: '原子由原子核和核外电子组成。电子在特定的轨道上绕核运动，每个轨道对应特定的能级。',
    formula: 'E = -13.6/n² eV',
    difficulty: '中级',
  },
  magnetic: {
    title: '磁场分布',
    description: '可视化磁场线和磁感线分布',
    theory: '磁场是磁体周围存在的一种特殊物质。磁感线从N极出发，回到S极，形成闭合曲线。',
    formula: 'F = qvBsin(θ)',
    difficulty: '高级',
  },
  circuit: {
    title: '电路模拟',
    description: '搭建电路并观察电流、电压变化',
    theory: '欧姆定律描述了电压、电流和电阻之间的关系。串联电路中电流相同，并联电路中电压相同。',
    formula: 'V = IR, P = IV',
    difficulty: '中级',
  },
}

// 单摆模拟组件
function PendulumSimulation({ length, mass, angle }: { length: number; mass: number; angle: number }) {
  const bobPosition: [number, number, number] = [
    Math.sin(angle) * length,
    5 - Math.cos(angle) * length,
    0
  ]

  return (
    <group>
      <mesh position={[0, 5, 0]}>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#666" />
      </mesh>
      <Line points={[[0, 5, 0], bobPosition]} color="#fff" lineWidth={2} />
      <mesh position={bobPosition}>
        <sphereGeometry args={[0.3 + mass * 0.1, 32, 32]} />
        <meshStandardMaterial color="#f59e0b" metalness={0.5} roughness={0.3} />
      </mesh>
      <mesh position={[0, 5.2, 0]}>
        <boxGeometry args={[2, 0.1, 0.5]} />
        <meshStandardMaterial color="#444" />
      </mesh>
    </group>
  )
}

// 抛体运动模拟
function ProjectileSimulation({ velocity, angle, gravity }: { velocity: number; angle: number; gravity: number }) {
  const trajectoryPoints = useMemo(() => {
    const points: [number, number, number][] = []
    const v0x = velocity * Math.cos(angle * Math.PI / 180)
    const v0y = velocity * Math.sin(angle * Math.PI / 180)
    
    for (let t = 0; t <= 5; t += 0.1) {
      const x = v0x * t
      const y = v0y * t - 0.5 * gravity * t * t
      if (y >= 0) points.push([x, y, 0])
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
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#1a1a2e" />
      </mesh>
      <Line points={trajectoryPoints} color="#f59e0b" lineWidth={3} />
      <mesh position={[0, 0.2, 0]}>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={0.3} />
      </mesh>
      <arrowHelper args={[arrowDir, new THREE.Vector3(0, 0.2, 0), velocity * 0.3, 0x3b82f6]} />
    </group>
  )
}

// 机械波模拟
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
      <Line points={wavePoints} color="#f59e0b" lineWidth={3} />
      {particlePositions.map((pos, i) => (
        <mesh key={i} position={[pos.x, pos.y, 0]}>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshStandardMaterial color="#3b82f6" />
        </mesh>
      ))}
      <Line points={[[-10, 0, 0], [10, 0, 0]]} color="#666" lineWidth={1} />
    </group>
  )
}

// 原子结构模拟
function AtomSimulation({ electrons, orbitRadius }: { electrons: number; orbitRadius: number }) {
  const electronPositions = useMemo(() => {
    const positions: { x: number; y: number; z: number }[] = []
    for (let i = 0; i < electrons; i++) {
      const angle = (i / electrons) * Math.PI * 2
      positions.push({
        x: Math.cos(angle) * orbitRadius,
        y: Math.sin(angle) * orbitRadius,
        z: 0
      })
    }
    return positions
  }, [electrons, orbitRadius])

  return (
    <group>
      {/* 原子核 */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={0.5} />
      </mesh>
      
      {/* 电子轨道 */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[orbitRadius, 0.02, 16, 100]} />
        <meshBasicMaterial color="#666" transparent opacity={0.5} />
      </mesh>
      
      {/* 电子 */}
      {electronPositions.map((pos, i) => (
        <mesh key={i} position={[pos.x, pos.y, pos.z]}>
          <sphereGeometry args={[0.15, 16, 16]} />
          <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={0.5} />
        </mesh>
      ))}
    </group>
  )
}

// 磁场模拟
function MagneticSimulation({ strength, poles }: { strength: number; poles: number }) {
  const fieldLines = useMemo(() => {
    const lines: [number, number, number][][] = []
    const numLines = 8
    
    for (let i = 0; i < numLines; i++) {
      const angle = (i / numLines) * Math.PI * 2
      const points: [number, number, number][] = []
      
      for (let r = 1; r <= 5; r += 0.2) {
        points.push([
          Math.cos(angle) * r,
          Math.sin(angle) * r,
          0
        ])
      }
      lines.push(points)
    }
    return lines
  }, [poles])

  return (
    <group>
      {/* 磁体 */}
      <mesh position={[-2, 0, 0]}>
        <boxGeometry args={[1, 0.5, 0.5]} />
        <meshStandardMaterial color="#ef4444" />
      </mesh>
      <mesh position={[2, 0, 0]}>
        <boxGeometry args={[1, 0.5, 0.5]} />
        <meshStandardMaterial color="#3b82f6" />
      </mesh>
      
      {/* 磁场线 */}
      {fieldLines.map((line, i) => (
        <Line key={i} points={line} color="#10b981" lineWidth={2} transparent opacity={0.6} />
      ))}
    </group>
  )
}

// 电路模拟
function CircuitSimulation({ voltage, resistance }: { voltage: number; resistance: number }) {
  const current = voltage / resistance
  
  return (
    <group>
      {/* 电池 */}
      <mesh position={[-3, 0, 0]}>
        <boxGeometry args={[1, 0.8, 0.5]} />
        <meshStandardMaterial color="#22c55e" />
      </mesh>
      
      {/* 电阻 */}
      <mesh position={[3, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.3, 0.3, 1, 16]} />
        <meshStandardMaterial color="#f59e0b" />
      </mesh>
      
      {/* 导线 */}
      <Line points={[[-2.5, 0, 0], [2.5, 0, 0]]} color="#666" lineWidth={3} />
      <Line points={[[-3, 0.5, 0], [-3, 2, 0], [3, 2, 0], [3, 0.5, 0]]} color="#666" lineWidth={3} />
      
      {/* 电流指示 */}
      <mesh position={[0, 1.5, 0]}>
        <sphereGeometry args={[0.1 + current * 0.05, 16, 16]} />
        <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={0.5} />
      </mesh>
    </group>
  )
}

export default function SimulationDetailPage() {
  const params = useParams()
  const simulationId = params.id as string
  const simulation = simulationData[simulationId]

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
    electrons: 3,
    orbitRadius: 3,
    strength: 5,
    poles: 2,
    voltage: 9,
    resistance: 10,
  })

  if (!simulation) {
    return (
      <div className="min-h-screen bg-black pt-20 pb-12 flex items-center justify-center">
        <Card className="bg-gray-900/80 border-gray-800">
          <CardContent className="p-8 text-center">
            <h1 className="text-2xl font-bold text-white mb-4">模拟未找到</h1>
            <p className="text-gray-400 mb-6">该模拟场景不存在或正在开发中</p>
            <Link href="/simulations">
              <Button className="bg-gold-500 hover:bg-gold-600 text-black">
                <ArrowLeft className="w-4 h-4 mr-2" />
                返回模拟列表
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  const renderSimulation = () => {
    switch (simulationId) {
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
      case 'atom':
        return (
          <AtomSimulation
            electrons={parameters.electrons}
            orbitRadius={parameters.orbitRadius}
          />
        )
      case 'magnetic':
        return (
          <MagneticSimulation
            strength={parameters.strength}
            poles={parameters.poles}
          />
        )
      case 'circuit':
        return (
          <CircuitSimulation
            voltage={parameters.voltage}
            resistance={parameters.resistance}
          />
        )
      default:
        return null
    }
  }

  const renderControls = () => {
    switch (simulationId) {
      case 'pendulum':
        return (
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
              />
            </div>
          </>
        )
      case 'projectile':
        return (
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
              />
            </div>
          </>
        )
      case 'wave':
        return (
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
              />
            </div>
          </>
        )
      case 'atom':
        return (
          <>
            <div className="space-y-3">
              <div className="flex justify-between">
                <Label className="text-gray-300">电子数量</Label>
                <span className="text-gold-400 text-sm">{parameters.electrons}</span>
              </div>
              <Slider
                value={[parameters.electrons]}
                onValueChange={(value: number[]) => setParameters(prev => ({ ...prev, electrons: value[0] }))}
                min={1}
                max={8}
                step={1}
              />
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <Label className="text-gray-300">轨道半径</Label>
                <span className="text-gold-400 text-sm">{parameters.orbitRadius.toFixed(1)}</span>
              </div>
              <Slider
                value={[parameters.orbitRadius]}
                onValueChange={(value: number[]) => setParameters(prev => ({ ...prev, orbitRadius: value[0] }))}
                min={2}
                max={5}
                step={0.1}
              />
            </div>
          </>
        )
      case 'magnetic':
        return (
          <>
            <div className="space-y-3">
              <div className="flex justify-between">
                <Label className="text-gray-300">磁场强度</Label>
                <span className="text-gold-400 text-sm">{parameters.strength}</span>
              </div>
              <Slider
                value={[parameters.strength]}
                onValueChange={(value: number[]) => setParameters(prev => ({ ...prev, strength: value[0] }))}
                min={1}
                max={10}
                step={1}
              />
            </div>
          </>
        )
      case 'circuit':
        return (
          <>
            <div className="space-y-3">
              <div className="flex justify-between">
                <Label className="text-gray-300">电压 (V)</Label>
                <span className="text-gold-400 text-sm">{parameters.voltage}</span>
              </div>
              <Slider
                value={[parameters.voltage]}
                onValueChange={(value: number[]) => setParameters(prev => ({ ...prev, voltage: value[0] }))}
                min={1}
                max={24}
                step={1}
              />
            </div>
            <div className="space-y-3">
              <div className="flex justify-between">
                <Label className="text-gray-300">电阻 (Ω)</Label>
                <span className="text-gold-400 text-sm">{parameters.resistance}</span>
              </div>
              <Slider
                value={[parameters.resistance]}
                onValueChange={(value: number[]) => setParameters(prev => ({ ...prev, resistance: value[0] }))}
                min={1}
                max={50}
                step={1}
              />
            </div>
            <div className="p-3 bg-gray-900 rounded-lg">
              <p className="text-gray-300 text-sm">
                电流: <span className="text-gold-400 font-bold">{(parameters.voltage / parameters.resistance).toFixed(2)} A</span>
              </p>
              <p className="text-gray-300 text-sm">
                功率: <span className="text-gold-400 font-bold">{(parameters.voltage * parameters.voltage / parameters.resistance).toFixed(2)} W</span>
              </p>
            </div>
          </>
        )
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-black pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <Link href="/simulations" className="inline-flex items-center text-gray-400 hover:text-gold-400 mb-4 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            返回模拟列表
          </Link>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold gold-gradient-text mb-2">
                {simulation.title}
              </h1>
              <p className="text-gray-400">{simulation.description}</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-sm ${
              simulation.difficulty === '入门' ? 'bg-green-500/20 text-green-400' :
              simulation.difficulty === '中级' ? 'bg-yellow-500/20 text-yellow-400' :
              'bg-red-500/20 text-red-400'
            }`}>
              {simulation.difficulty}
            </span>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* 3D Canvas */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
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
                
                <OrbitControls enablePan enableZoom enableRotate />
              </Canvas>
            </div>
          </motion.div>

          {/* Controls */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="bg-gray-900/80 border-gray-800 h-full">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Settings className="w-5 h-5 mr-2 text-gold-400" />
                  参数控制
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="border-gold-500/50 text-gold-400 hover:bg-gold-500/10"
                    >
                      {isPlaying ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                      {isPlaying ? '暂停' : '播放'}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setParameters({
                        length: 3, mass: 1, angle: 30,
                        velocity: 10, gravity: 9.8,
                        amplitude: 1, frequency: 1, wavelength: 4,
                        electrons: 3, orbitRadius: 3,
                        strength: 5, poles: 2,
                        voltage: 9, resistance: 10,
                      })}
                      className="border-gray-600 text-gray-400 hover:bg-gray-700"
                    >
                      <RotateCcw className="w-4 h-4 mr-2" />
                      重置
                    </Button>
                  </div>
                  
                  {renderControls()}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Theory Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8"
        >
          <Tabs defaultValue="theory" className="w-full">
            <TabsList className="bg-gray-800 border-gray-700">
              <TabsTrigger value="theory" className="data-[state=active]:bg-gold-500 data-[state=active]:text-black">
                <Info className="w-4 h-4 mr-2" />
                理论说明
              </TabsTrigger>
              <TabsTrigger value="formula" className="data-[state=active]:bg-gold-500 data-[state=active]:text-black">
                公式
              </TabsTrigger>
              <TabsTrigger value="guide" className="data-[state=active]:bg-gold-500 data-[state=active]:text-black">
                操作指南
              </TabsTrigger>
            </TabsList>

            <TabsContent value="theory">
              <Card className="bg-gray-900/80 border-gray-800">
                <CardContent className="p-6">
                  <p className="text-gray-300 leading-relaxed">{simulation.theory}</p>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="formula">
              <Card className="bg-gray-900/80 border-gray-800">
                <CardContent className="p-6">
                  <div className="bg-gray-800 rounded-lg p-4 text-center">
                    <code className="text-gold-400 text-xl">{simulation.formula}</code>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="guide">
              <Card className="bg-gray-900/80 border-gray-800">
                <CardContent className="p-6">
                  <ul className="space-y-2 text-gray-300">
                    <li className="flex items-start">
                      <span className="text-gold-400 mr-2">•</span>
                      使用鼠标左键拖动可以旋转视角
                    </li>
                    <li className="flex items-start">
                      <span className="text-gold-400 mr-2">•</span>
                      使用鼠标右键拖动可以平移视角
                    </li>
                    <li className="flex items-start">
                      <span className="text-gold-400 mr-2">•</span>
                      使用鼠标滚轮可以缩放视角
                    </li>
                    <li className="flex items-start">
                      <span className="text-gold-400 mr-2">•</span>
                      调整右侧参数可以实时观察物理量的变化
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  )
}
