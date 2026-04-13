'use client'

import { useState } from "react"
import { Chapter, Topic, Formula } from "@prisma/client"
import { motion, AnimatePresence } from "framer-motion"
import MainLayout from "@/components/MainLayout"
import dynamic from "next/dynamic"

const RotatingFormula = dynamic(() => import("@/components/RotatingFormula"), { ssr: false })

type ChapterWithTopics = Chapter & {
  topics: (Topic & { formulas: Formula[] })[]
}

type SimpleChapter = {
  id: string
  title: string
  gradeLevel: number
}

export default function ChapterClient({
  chapter,
  allChapters,
}: {
  chapter: ChapterWithTopics | null
  allChapters: SimpleChapter[]
}) {
  const [activeTopic, setActiveTopic] = useState(0)
  const [activeTab, setActiveTab] = useState<"content" | "video" | "podcast">("content")

  if (!chapter) {
    return (
      <MainLayout chapters={allChapters}>
        <div className="flex items-center justify-center min-h-96">
          <p className="text-gray-400">章节未找到</p>
        </div>
      </MainLayout>
    )
  }

  const currentTopic = chapter.topics[activeTopic]

  return (
    <MainLayout chapters={allChapters}>
      <div className="p-4 md:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-2">
            <span className="px-3 py-1 rounded-full text-sm font-medium bg-gold-500/20 text-gold-400">
              {chapter.gradeLevel}年级 · {chapter.category}
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold gold-gradient mb-2">
            {chapter.title}
          </h1>
          <p className="text-gray-400">{chapter.description}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="glass-effect rounded-xl p-4 sticky top-24">
              <h3 className="font-semibold text-gold-400 mb-4">本章主题</h3>
              <div className="space-y-2">
                {chapter.topics.map((topic, index) => (
                  <button
                    key={topic.id}
                    onClick={() => setActiveTopic(index)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                      activeTopic === index
                        ? "bg-gold-500/20 text-gold-400 border-l-4 border-gold-500"
                        : "text-gray-400 hover:bg-gray-800/50 hover:text-gray-300"
                    }`}
                  >
                    <span className="text-sm">{topic.title}</span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-3"
          >
            <div className="glass-effect rounded-xl overflow-hidden mb-6">
              <div className="flex border-b border-gray-800">
                {[
                  { id: "content", label: "📚 学习内容", },
                  { id: "video", label: "🎬 动画视频", },
                  { id: "podcast", label: "🎧 知识播客", },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex-1 py-4 text-center font-medium transition-all ${
                      activeTab === tab.id
                        ? "text-gold-400 border-b-2 border-gold-500 bg-gold-500/10"
                        : "text-gray-400 hover:text-gray-300"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="p-6">
                <AnimatePresence mode="wait">
                  {activeTab === "content" && (
                    <motion.div
                      key="content"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      <h2 className="text-2xl font-bold text-white mb-4">
                        {currentTopic.title}
                      </h2>

                      <div className="w-full h-48 mb-6 rounded-xl overflow-hidden bg-gradient-to-br from-gold-500/10 to-gold-600/10 flex items-center justify-center">
                        <RotatingFormula formula={currentTopic.formulas[0]?.expression || "F = ma"} />
                      </div>

                      <p className="text-gray-300 leading-relaxed mb-6 text-lg">
                        {currentTopic.content}
                      </p>

                      {currentTopic.formulas.length > 0 && (
                        <div className="mt-8">
                          <h3 className="text-xl font-semibold gold-gradient mb-4">
                            📐 核心公式
                          </h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {currentTopic.formulas.map((formula) => (
                              <motion.div
                                key={formula.id}
                                whileHover={{ scale: 1.03, y: -5 }}
                                className="p-6 rounded-xl bg-gradient-to-br from-gold-500/10 to-gold-600/10 border border-gold-500/20"
                              >
                                <div className="text-2xl font-mono font-bold text-gold-400 text-center mb-2">
                                  {formula.expression}
                                </div>
                                <div className="text-center text-white font-medium mb-1">
                                  {formula.name}
                                </div>
                                <div className="text-center text-gray-400 text-sm">
                                  {formula.description}
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="mt-8 p-6 rounded-xl bg-physics-gray-light/50 border border-gold-500/10">
                        <div className="flex items-start gap-4">
                          <div className="text-4xl">👨‍🏫</div>
                          <div>
                            <h4 className="font-semibold text-gold-400 mb-2">老师说</h4>
                            <p className="text-gray-300 text-sm leading-relaxed">
                              理解这个概念非常重要，它是后续学习的基础。建议同学们多做练习题，结合生活中的实际例子来加深理解。有任何问题随时在讨论区提问！
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "video" && (
                    <motion.div
                      key="video"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.3 }}
                      className="text-center py-12"
                    >
                      <div className="w-full aspect-video rounded-xl bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center mb-6">
                        <div className="text-center">
                          <motion.div
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-gold-500 to-gold-600 flex items-center justify-center cursor-pointer shadow-lg shadow-gold-500/30 mb-4"
                          >
                            <svg className="w-10 h-10 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </motion.div>
                          <p className="text-gray-400">点击播放模拟师生对话动画</p>
                        </div>
                      </div>
                      <p className="text-gray-400">
                        🎬 动画视频正在制作中，包含生动的师生对话和演示实验
                      </p>
                    </motion.div>
                  )}

                  {activeTab === "podcast" && (
                    <motion.div
                      key="podcast"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.3 }}
                      className="text-center py-12"
                    >
                      <div className="w-full max-w-md mx-auto p-8 rounded-xl bg-gradient-to-br from-gray-800 to-gray-900 mb-6">
                        <div className="flex items-center justify-center gap-3 mb-6">
                          {[...Array(5)].map((_, i) => (
                            <motion.div
                              key={i}
                              animate={{
                                height: [20, 40 + Math.random() * 30, 20],
                              }}
                              transition={{
                                duration: 1,
                                delay: i * 0.15,
                                repeat: Infinity,
                              }}
                              className="w-2 bg-gradient-to-t from-gold-500 to-gold-300 rounded-full"
                              style={{ height: 30 }}
                            />
                          ))}
                        </div>
                        <p className="text-gold-400 font-medium mb-4">
                          播放: {currentTopic.title} 知识点讲解
                        </p>
                        <div className="flex items-center justify-center gap-4">
                          <button className="p-3 rounded-full hover:bg-gray-700 transition-colors">
                            <svg className="w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
                            </svg>
                          </button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className="p-4 rounded-full bg-gradient-to-br from-gold-500 to-gold-600 shadow-lg shadow-gold-500/30"
                          >
                            <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </motion.button>
                          <button className="p-3 rounded-full hover:bg-gray-700 transition-colors">
                            <svg className="w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                              <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
                            </svg>
                          </button>
                        </div>
                      </div>
                      <p className="text-gray-400">
                        🎧 专业音频讲解，随时随地磨耳朵学物理
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="flex justify-between">
              <button
                onClick={() => setActiveTopic(Math.max(0, activeTopic - 1))}
                disabled={activeTopic === 0}
                className="flex items-center gap-2 px-6 py-3 rounded-lg glass-effect text-gray-300 hover:text-gold-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                上一主题
              </button>
              <button
                onClick={() => setActiveTopic(Math.min(chapter.topics.length - 1, activeTopic + 1))}
                disabled={activeTopic === chapter.topics.length - 1}
                className="flex items-center gap-2 px-6 py-3 rounded-lg glass-effect text-gray-300 hover:text-gold-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                下一主题
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </MainLayout>
  )
}
