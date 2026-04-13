'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, BookOpen, Atom, Zap, Waves, Orbit, Thermometer, Magnet } from 'lucide-react'
import PhysicsAnimation from '@/components/PhysicsAnimation'

interface Chapter {
  id: number
  title: string
  slug: string
  description: string | null
}

interface Grade {
  id: number
  name: string
  description: string | null
  chapters: Chapter[]
}

const gradeIcons: Record<string, React.ReactNode> = {
  '六': <Atom className="w-6 h-6" />,
  '七': <Zap className="w-6 h-6" />,
  '八': <Magnet className="w-6 h-6" />,
  '九': <Waves className="w-6 h-6" />,
  '十': <Orbit className="w-6 h-6" />,
  '十一': <Thermometer className="w-6 h-6" />,
  '十二': <Atom className="w-6 h-6" />,
}

const animationTypes: ('atom' | 'wave' | 'pendulum' | 'orbit')[] = ['atom', 'wave', 'pendulum', 'orbit']

export default function GradePage() {
  const params = useParams()
  const gradeId = parseInt(params.id as string)
  
  const [grade, setGrade] = useState<Grade | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchGrade = async () => {
      try {
        const res = await fetch('/api/content/grades')
        if (res.ok) {
          const grades = await res.json()
          const foundGrade = grades.find((g: Grade) => g.id === gradeId)
          setGrade(foundGrade || null)
        }
      } catch (error) {
        console.error('Failed to fetch grade:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchGrade()
  }, [gradeId])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-gold-400 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!grade) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold text-white mb-4">年级不存在</h1>
        <Link href="/" className="btn-primary">
          返回首页
        </Link>
      </div>
    )
  }

  const firstChar = grade.name.charAt(0)
  const icon = gradeIcons[firstChar] || <BookOpen className="w-6 h-6" />

  return (
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8"
      >
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="p-2 rounded-lg hover:bg-physics-gray transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-gold-400" />
          </Link>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-gold flex items-center justify-center">
              {icon}
            </div>
            <div>
              <h1 className="text-3xl font-display font-bold text-gradient-gold">
                {grade.name}
              </h1>
              {grade.description && (
                <p className="text-gray-400 mt-1">{grade.description}</p>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="card-physics rounded-xl overflow-hidden h-[350px]">
              <PhysicsAnimation type={animationTypes[gradeId % 4]} />
            </div>
          </div>

          <div className="card-physics rounded-xl p-6">
            <h3 className="text-lg font-semibold text-gold-400 mb-4">学习进度</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-400">已完成章节</span>
                  <span className="text-gold-400">0 / {grade.chapters.length}</span>
                </div>
                <div className="w-full h-2 bg-physics-gray rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-gold rounded-full" style={{ width: '0%' }} />
                </div>
              </div>
              <div className="pt-4 border-t border-gold-500/20">
                <p className="text-gray-400 text-sm">
                  登录后可追踪您的学习进度
                </p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-white mb-6 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-gold-400" />
            章节列表
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {grade.chapters.map((chapter, index) => (
              <motion.div
                key={chapter.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  href={`/chapter/${chapter.slug}`}
                  className="block card-physics rounded-xl p-5 hover-lift"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-gold-500/20 flex items-center justify-center text-gold-400 font-bold">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white mb-1">
                        {chapter.title}
                      </h3>
                      {chapter.description && (
                        <p className="text-gray-400 text-sm line-clamp-2">
                          {chapter.description}
                        </p>
                      )}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
