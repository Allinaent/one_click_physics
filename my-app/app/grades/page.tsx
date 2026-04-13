'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { BookOpen, ChevronRight, GraduationCap } from 'lucide-react'
import { physicsData } from '@/lib/physics-data'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function GradesPage() {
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
            <span className="gold-gradient-text">物理课程体系</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            从初中到高中，系统化的物理知识体系，循序渐进地掌握物理概念
          </p>
        </motion.div>

        {/* Grade Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {physicsData.map((grade, index) => (
            <motion.div
              key={grade.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={`/grades/${grade.level}`}>
                <Card className="group bg-gray-900/80 border-gray-800 hover:border-gold-500/50 transition-all duration-300 cursor-pointer overflow-hidden h-full">
                  <CardHeader className="relative">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-gold-500/10 to-transparent rounded-bl-full" />
                    <div className="relative z-10">
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-gold-500/20 to-gold-600/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                          <GraduationCap className="w-7 h-7 text-gold-400" />
                        </div>
                        <span className="text-3xl font-bold gold-gradient-text">
                          {grade.level}
                        </span>
                      </div>
                      <CardTitle className="text-xl text-white group-hover:text-gold-400 transition-colors">
                        {grade.name}
                      </CardTitle>
                      <CardDescription className="text-gray-400 mt-2">
                        {grade.description}
                      </CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-gray-400">
                        <BookOpen className="w-4 h-4 mr-2" />
                        <span className="text-sm">{grade.chapters.length} 个章节</span>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gold-400 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Study Path */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16"
        >
          <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 border border-gold-500/20">
            <h2 className="text-2xl font-bold text-white mb-6">学习路径建议</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-gold-500/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-gold-400 font-bold">1</span>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-2">基础阶段</h3>
                  <p className="text-gray-400 text-sm">6-8年级，建立物理基本概念，培养科学思维</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-gold-500/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-gold-400 font-bold">2</span>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-2">进阶阶段</h3>
                  <p className="text-gray-400 text-sm">9-10年级，系统学习力学和电学，掌握计算方法</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-gold-500/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-gold-400 font-bold">3</span>
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-2">深化阶段</h3>
                  <p className="text-gray-400 text-sm">11-12年级，电磁学和近代物理，培养物理思维</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
