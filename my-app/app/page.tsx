'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Atom, Sparkles, BookOpen, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PhysicsScene } from '@/components/physics-scene'

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* 3D Background */}
        <div className="absolute inset-0 z-0">
          <PhysicsScene />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center space-x-2 mb-6">
              <Sparkles className="w-6 h-6 text-gold-400" />
              <span className="text-gold-400 text-lg font-medium">探索物理学的奥秘</span>
              <Sparkles className="w-6 h-6 text-gold-400" />
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6"
          >
            <span className="gold-gradient-text">一键物理</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-400 mb-8 max-w-3xl mx-auto"
          >
            通过沉浸式 3D 动画和互动体验，让物理学变得生动有趣
            <br />
            从基础概念到高等物理，开启您的科学探索之旅
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/grades">
              <Button
                size="lg"
                className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-black font-bold text-lg px-8 py-6 group"
              >
                开始学习
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/simulations">
              <Button
                size="lg"
                variant="outline"
                className="border-gold-500/50 text-gold-400 hover:bg-gold-500/10 text-lg px-8 py-6"
              >
                <Play className="mr-2 w-5 h-5" />
                体验3D模拟
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-gold-500/50 rounded-full flex justify-center pt-2"
          >
            <motion.div
              animate={{ opacity: [1, 0, 1], y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-gold-400 rounded-full"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gold-gradient-text">为什么选择一键物理？</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              我们结合了最先进的3D技术和专业的物理教学内容，为您打造独一无二的学习体验
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="group"
              >
                <div className="relative p-8 rounded-2xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gold-500/20 hover:border-gold-500/50 transition-all duration-300 hover:transform hover:-translate-y-2">
                  <div className="absolute inset-0 bg-gradient-to-br from-gold-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative z-10">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-gold-500/20 to-gold-600/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <feature.icon className="w-7 h-7 text-gold-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Grade Levels Section */}
      <section className="py-24 px-4 bg-black">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gold-gradient-text">覆盖全学段</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              从初中到高中，系统化的物理知识体系，循序渐进地掌握物理概念
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {gradeLevels.map((grade, index) => (
              <motion.div
                key={grade.level}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <Link href={`/grades/${grade.level}`}>
                  <div className="relative p-6 rounded-xl bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 hover:border-gold-500/50 transition-all duration-300 text-center overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-gold-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative z-10">
                      <div className="text-4xl font-bold gold-gradient-text mb-2">
                        {grade.level}
                      </div>
                      <div className="text-gray-400 text-sm">{grade.name}</div>
                      <div className="mt-4 text-xs text-gold-400/70">
                        {grade.chapters} 个章节
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              准备好开始您的
              <span className="gold-gradient-text">物理之旅</span>
              了吗？
            </h2>
            <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
              立即注册，免费体验所有基础课程和3D模拟。加入数千名正在探索物理世界的学生！
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-black font-bold text-lg px-10 py-6"
                >
                  免费注册
                </Button>
              </Link>
              <Link href="/grades">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-gray-600 text-gray-300 hover:bg-gray-800 text-lg px-10 py-6"
                >
                  浏览课程
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

const features = [
  {
    icon: Atom,
    title: '3D互动模拟',
    description: '通过先进的WebGL技术，在浏览器中体验逼真的物理现象模拟，从原子结构到宇宙运行，让抽象概念可视化。',
  },
  {
    icon: BookOpen,
    title: '系统化课程',
    description: '涵盖6-12年级的完整物理课程体系，由浅入深，循序渐进，配合丰富的例题和习题巩固知识。',
  },
  {
    icon: Play,
    title: '多媒体学习',
    description: '每个章节都配有精心制作的动画视频和播客讲解，模拟真实课堂体验，随时随地学习。',
  },
]

const gradeLevels = [
  { level: '6', name: '六年级', chapters: 8 },
  { level: '7', name: '七年级', chapters: 10 },
  { level: '8', name: '八年级', chapters: 12 },
  { level: '9', name: '九年级', chapters: 14 },
  { level: '10', name: '高一', chapters: 12 },
  { level: '11', name: '高二', chapters: 14 },
  { level: '12', name: '高三', chapters: 16 },
  { level: 'AP', name: '大学物理', chapters: 20 },
]
