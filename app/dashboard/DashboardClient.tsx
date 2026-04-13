'use client'

import { Chapter } from "@prisma/client"
import { motion } from "framer-motion"
import Link from "next/link"
import MainLayout from "@/components/MainLayout"
import dynamic from "next/dynamic"

const PhysicsSceneNoSSR = dynamic(() => import("@/components/PhysicsScene"), {
  ssr: false,
})

type ChapterWithCount = Chapter & {
  _count: { topics: number }
}

export default function DashboardClient({ chapters }: { chapters: ChapterWithCount[] }) {
  const stats = [
    { label: "可用章节", value: chapters.length, icon: "📚", color: "from-gold-400 to-gold-600" },
    { label: "学习主题", value: chapters.reduce((acc, c) => acc + c._count.topics, 0), icon: "🎯", color: "from-gold-500 to-amber-600" },
    { label: "包含年级", value: "6-12", icon: "🎓", color: "from-amber-400 to-yellow-600" },
    { label: "核心公式", value: "15+", icon: "📐", color: "from-yellow-400 to-gold-500" },
  ]

  return (
    <MainLayout chapters={chapters}>
      <div className="p-4 md:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            欢迎来到 <span className="gold-gradient">一键物理</span>
          </h1>
          <p className="text-gray-400">探索物理学的奇妙世界，开启沉浸式学习之旅</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-effect rounded-2xl overflow-hidden"
          >
            <PhysicsSceneNoSSR />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass-effect rounded-2xl p-6 flex flex-col justify-center"
          >
            <h2 className="text-2xl font-bold gold-gradient mb-4">原子的奥秘</h2>
            <p className="text-gray-300 mb-4 leading-relaxed">
              观察3D原子模型，理解原子核与电子的运动规律。拖动鼠标可以旋转视角，探索微观世界的奥秘。
            </p>
            <div className="space-y-3">
              {[
                { text: "原子核由质子和中子组成", color: "bg-gold-500" },
                { text: "电子围绕原子核高速运动", color: "bg-gold-400" },
                { text: "不同能级对应不同轨道", color: "bg-amber-400" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${item.color}`} />
                  <span className="text-gray-300 text-sm">{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              whileHover={{ scale: 1.05, y: -5 }}
              className="card-hover glass-effect rounded-xl p-4 text-center"
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className={`text-2xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                {stat.value}
              </div>
              <div className="text-gray-400 text-sm mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h2 className="text-2xl font-bold mb-6">
            <span className="gold-gradient">快速开始学习</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {chapters.slice(0, 6).map((chapter, i) => (
              <Link key={chapter.id} href={`/chapter/${chapter.id}`}>
                <motion.div
                  whileHover={{ scale: 1.03, y: -8 }}
                  transition={{ delay: i * 0.05 }}
                  className="card-hover glass-effect rounded-xl p-6 h-full"
                >
                  <div className="flex items-start justify-between mb-4">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-gold-500/20 text-gold-400">
                      {chapter.gradeLevel}年级
                    </span>
                    <span className="text-gray-500 text-sm">{chapter._count.topics}个主题</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{chapter.title}</h3>
                  <p className="text-gray-400 text-sm line-clamp-2">{chapter.description}</p>
                  <div className="mt-4 flex items-center text-gold-400 text-sm font-medium">
                    开始学习
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </MainLayout>
  )
}
