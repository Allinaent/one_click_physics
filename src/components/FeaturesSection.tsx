'use client'

import { motion } from 'framer-motion'
import { Atom, Zap, Waves, Orbit, BookOpen, Video } from 'lucide-react'

const features = [
  {
    icon: Atom,
    title: '3D互动动画',
    description: '通过Three.js渲染的精美3D动画，直观展示物理概念',
  },
  {
    icon: BookOpen,
    title: '系统化课程',
    description: '覆盖6-12年级的完整物理课程体系，循序渐进',
  },
  {
    icon: Video,
    title: '视频讲解',
    description: '模拟师生对话的视频内容，生动讲解每个知识点',
  },
  {
    icon: Waves,
    title: '互动模拟',
    description: '可交互的物理模拟实验，加深理解',
  },
  {
    icon: Orbit,
    title: '进度追踪',
    description: '记录学习进度，个性化学习路径',
  },
  {
    icon: Zap,
    title: '即时反馈',
    description: '实时测验和练习，巩固所学知识',
  },
]

export default function FeaturesSection() {
  return (
    <section id="features" className="py-20 bg-physics-gray/30">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-gradient-gold">
            平台特色
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            我们融合先进技术与教育理念，打造沉浸式学习体验
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="card-physics rounded-xl p-6 hover-lift"
            >
              <div className="w-14 h-14 rounded-lg bg-gradient-gold flex items-center justify-center mb-4">
                <feature.icon className="w-7 h-7 text-physics-dark" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-400">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
