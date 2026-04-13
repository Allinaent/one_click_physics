'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, BookOpen, Zap } from 'lucide-react'
import { useAppStore } from '@/lib/store'

export default function HeroSection() {
  const { isAuthenticated } = useAppStore()

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial from-physics-gray/50 via-physics-dark to-physics-darker" />
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-2 mb-6">
            <Sparkles className="w-6 h-6 text-gold-400" />
            <span className="text-gold-400 font-medium">探索物理的奇妙世界</span>
            <Sparkles className="w-6 h-6 text-gold-400" />
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6">
            <span className="text-white">一键</span>
            <span className="text-gradient-gold">物理</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
            通过沉浸式3D动画和互动体验，让物理学习变得生动有趣
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href={isAuthenticated ? "/#grades" : "/register"} 
              className="btn-primary flex items-center gap-2 text-lg"
            >
              {isAuthenticated ? "开始学习" : "立即开始"}
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="#features" className="btn-secondary flex items-center gap-2 text-lg">
              <BookOpen className="w-5 h-5" />
              了解更多
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto"
        >
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-gold-400">7</div>
            <div className="text-gray-400 mt-1">年级课程</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-gold-400">100+</div>
            <div className="text-gray-400 mt-1">互动章节</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-gold-400">3D</div>
            <div className="text-gray-400 mt-1">动画演示</div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <Zap className="w-8 h-8 text-gold-400" />
      </div>
    </section>
  )
}
