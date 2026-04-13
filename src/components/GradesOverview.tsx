'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Atom, Zap, Waves, Orbit, Thermometer, Magnet } from 'lucide-react'
import { useState, useEffect } from 'react'

interface Grade {
  id: number
  name: string
  description: string | null
  chapters: Array<{ id: number; title: string; slug: string }>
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

export default function GradesOverview() {
  const [grades, setGrades] = useState<Grade[]>([])

  useEffect(() => {
    const fetchGrades = async () => {
      try {
        const res = await fetch('/api/content/grades')
        const data = await res.json()
        setGrades(data)
      } catch (error) {
        console.error('Failed to fetch grades:', error)
      }
    }
    fetchGrades()
  }, [])

  return (
    <section id="grades" className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-gradient-gold">
            课程体系
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            从基础到进阶，系统覆盖中学物理全部内容
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {grades.map((grade, index) => {
            const firstChar = grade.name.charAt(0)
            const icon = gradeIcons[firstChar] || <Atom className="w-6 h-6" />
            
            return (
              <motion.div
                key={grade.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="card-physics rounded-xl overflow-hidden hover-lift group"
              >
                <div className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-gradient-gold flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    {icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {grade.name}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4">
                    {grade.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-gold-400 text-sm">
                      {grade.chapters.length} 章节
                    </span>
                    <Link
                      href={`/grade/${grade.id}`}
                      className="flex items-center gap-1 text-gold-400 hover:text-gold-300 transition-colors"
                    >
                      查看详情
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
