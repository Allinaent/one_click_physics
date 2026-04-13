'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { FlaskConical, Play, ArrowRight, Atom, Waves, CircleDot, Magnet } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const simulations = [
  {
    id: 'pendulum',
    title: '单摆运动',
    description: '探索单摆的周期与摆长、重力加速度的关系',
    icon: CircleDot,
    color: 'from-blue-500 to-blue-600',
    difficulty: '入门',
    topics: ['周期', '摆长', '重力'],
  },
  {
    id: 'projectile',
    title: '抛体运动',
    description: '模拟抛体运动轨迹，理解速度分解和射程计算',
    icon: Play,
    color: 'from-red-500 to-red-600',
    difficulty: '入门',
    topics: ['初速度', '抛射角', '重力'],
  },
  {
    id: 'wave',
    title: '机械波',
    description: '观察波的传播、干涉和衍射现象',
    icon: Waves,
    color: 'from-green-500 to-green-600',
    difficulty: '中级',
    topics: ['波长', '频率', '振幅'],
  },
  {
    id: 'atom',
    title: '原子结构',
    description: '探索原子核式结构和电子轨道运动',
    icon: Atom,
    color: 'from-purple-500 to-purple-600',
    difficulty: '中级',
    topics: ['电子', '质子', '中子'],
  },
  {
    id: 'magnetic',
    title: '磁场分布',
    description: '可视化磁场线和磁感线分布',
    icon: Magnet,
    color: 'from-gold-500 to-gold-600',
    difficulty: '高级',
    topics: ['磁感线', '磁场强度', '磁极'],
  },
  {
    id: 'circuit',
    title: '电路模拟',
    description: '搭建电路并观察电流、电压变化',
    icon: FlaskConical,
    color: 'from-cyan-500 to-cyan-600',
    difficulty: '中级',
    topics: ['电流', '电压', '电阻'],
  },
]

export default function SimulationsPage() {
  return (
    <div className="min-h-screen bg-black pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gold-gradient-text">3D 物理模拟</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            通过交互式3D模拟，直观理解物理概念。调整参数，观察现象，探索物理规律。
          </p>
        </motion.div>

        {/* Simulations Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {simulations.map((sim, index) => (
            <motion.div
              key={sim.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="group bg-gray-900/80 border-gray-800 hover:border-gold-500/30 transition-all duration-300 h-full overflow-hidden">
                <CardHeader className="relative">
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${sim.color} opacity-10 rounded-bl-full`} />
                  <div className="relative z-10">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${sim.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                      <sim.icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex items-center justify-between mb-2">
                      <CardTitle className="text-xl text-white group-hover:text-gold-400 transition-colors">
                        {sim.title}
                      </CardTitle>
                      <span className={`px-2 py-1 rounded text-xs ${
                        sim.difficulty === '入门' ? 'bg-green-500/20 text-green-400' :
                        sim.difficulty === '中级' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-red-500/20 text-red-400'
                      }`}>
                        {sim.difficulty}
                      </span>
                    </div>
                    <CardDescription className="text-gray-400">
                      {sim.description}
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {sim.topics.map((topic) => (
                      <span
                        key={topic}
                        className="px-2 py-1 rounded-full bg-gray-800 text-gray-400 text-xs"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                  <Link href={`/simulations/${sim.id}`}>
                    <Button className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-black font-semibold group">
                      开始模拟
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* How to use */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16"
        >
          <Card className="bg-gradient-to-r from-gray-900 to-gray-800 border-gold-500/20">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-white mb-6">如何使用3D模拟</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full bg-gold-500/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-gold-400 font-bold">1</span>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-2">选择模拟</h3>
                    <p className="text-gray-400 text-sm">从上方列表中选择您想要探索的物理现象</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full bg-gold-500/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-gold-400 font-bold">2</span>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-2">调整参数</h3>
                    <p className="text-gray-400 text-sm">使用控制面板调整物理参数，观察变化</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full bg-gold-500/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-gold-400 font-bold">3</span>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-2">探索学习</h3>
                    <p className="text-gray-400 text-sm">旋转、缩放视角，深入理解物理原理</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
