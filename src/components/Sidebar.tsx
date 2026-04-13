'use client'

import Link from 'next/link'
import { useAppStore } from '@/lib/store'
import { ChevronDown, ChevronRight, BookOpen, Atom, Zap, Waves, Orbit } from 'lucide-react'
import { useState, useEffect } from 'react'

interface Chapter {
  id: number
  title: string
  slug: string
}

interface Grade {
  id: number
  name: string
  chapters: Chapter[]
}

const iconMap: Record<string, React.ReactNode> = {
  'physics-intro': <Atom className="w-5 h-5" />,
  'measurement': <Zap className="w-5 h-5" />,
  'kinematics': <Orbit className="w-5 h-5" />,
  'wave-theory': <Waves className="w-5 h-5" />,
  'default': <BookOpen className="w-5 h-5" />,
}

export default function Sidebar() {
  const { sidebarOpen, currentGrade, setCurrentGrade } = useAppStore()
  const [grades, setGrades] = useState<Grade[]>([])
  const [expandedGrades, setExpandedGrades] = useState<Set<number>>(new Set())

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await fetch('/api/content/grades')
        const data = await res.json()
        setGrades(data)
      } catch (error) {
        console.error('Failed to fetch grades:', error)
      }
    }
    fetchContent()
  }, [])

  const toggleGrade = (gradeId: number) => {
    setExpandedGrades((prev) => {
      const next = new Set(prev)
      if (next.has(gradeId)) {
        next.delete(gradeId)
      } else {
        next.add(gradeId)
      }
      return next
    })
  }

  if (!sidebarOpen) return null

  return (
    <aside className="fixed left-0 top-16 bottom-0 w-64 bg-physics-darker/95 backdrop-blur-md border-r border-gold-500/20 overflow-y-auto z-40">
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gold-400 mb-4">课程目录</h2>
        <nav className="space-y-2">
          {grades.map((grade) => (
            <div key={grade.id} className="rounded-lg overflow-hidden">
              <button
                onClick={() => toggleGrade(grade.id)}
                className={`w-full flex items-center justify-between px-4 py-3 text-left transition-all duration-300 ${
                  currentGrade === grade.id
                    ? 'bg-gold-500/20 text-gold-300'
                    : 'hover:bg-physics-gray text-white'
                }`}
              >
                <span className="font-medium">{grade.name}</span>
                {expandedGrades.has(grade.id) ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
              </button>
              
              {expandedGrades.has(grade.id) && (
                <div className="bg-physics-gray/50 py-2">
                  {grade.chapters.map((chapter) => (
                    <Link
                      key={chapter.id}
                      href={`/chapter/${chapter.slug}`}
                      className="flex items-center gap-3 px-4 py-2 text-gray-300 hover:text-gold-300 hover:bg-physics-light-gray/50 transition-colors"
                    >
                      {iconMap[chapter.slug] || iconMap['default']}
                      <span className="text-sm">{chapter.title}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>
    </aside>
  )
}
