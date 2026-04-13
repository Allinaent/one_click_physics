'use client'

import { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
interface SimpleChapter {
  id: string
  title: string
  gradeLevel: number
}

interface SidebarProps {
  chapters: SimpleChapter[]
  isOpen: boolean
  onClose: () => void
}

export default function Sidebar({ chapters, isOpen, onClose }: SidebarProps) {
  const [expandedGrades, setExpandedGrades] = useState<number[]>([6, 7, 8, 9, 10, 11, 12])

  const toggleGrade = (grade: number) => {
    setExpandedGrades(prev =>
      prev.includes(grade) ? prev.filter(g => g !== grade) : [...prev, grade]
    )
  }

  const chaptersByGrade = chapters.reduce((acc, chapter) => {
    if (!acc[chapter.gradeLevel]) {
      acc[chapter.gradeLevel] = []
    }
    acc[chapter.gradeLevel].push(chapter)
    return acc
  }, {} as Record<number, SimpleChapter[]>)

  const sidebarContent = (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-gray-800">
        <h2 className="text-lg font-semibold gold-gradient">物理学习目录</h2>
        <p className="text-sm text-gray-400 mt-1">6-12年级完整体系</p>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide p-2">
        {Object.entries(chaptersByGrade)
          .sort(([a], [b]) => Number(a) - Number(b))
          .map(([grade, gradeChapters]) => (
            <div key={grade} className="mb-2">
              <button
                onClick={() => toggleGrade(Number(grade))}
                className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-800/50 transition-colors text-left"
              >
                <span className="font-medium text-gold-400">{grade}年级</span>
                <motion.svg
                  animate={{ rotate: expandedGrades.includes(Number(grade)) ? 180 : 0 }}
                  className="w-4 h-4 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </motion.svg>
              </button>

              <AnimatePresence>
                {expandedGrades.includes(Number(grade)) && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    {gradeChapters.map((chapter) => (
                      <Link
                        key={chapter.id}
                        href={`/chapter/${chapter.id}`}
                        onClick={() => setTimeout(onClose, 100)}
                        className="sidebar-item flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:text-gold-400 ml-2"
                      >
                        <div className="w-2 h-2 rounded-full bg-gold-500/50" />
                        <span className="text-sm">{chapter.title}</span>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
      </div>

      <div className="p-4 border-t border-gray-800">
        <div className="p-3 bg-gradient-to-r from-gold-500/10 to-gold-600/10 rounded-lg border border-gold-500/20">
          <p className="text-sm text-gold-300 font-medium">💡 学习小贴士</p>
          <p className="text-xs text-gray-400 mt-1">每天学习30分钟，效果更佳！</p>
        </div>
      </div>
    </div>
  )

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: "spring", damping: 25 }}
            className="fixed inset-y-0 left-0 z-50 w-72 glass-effect border-r border-gray-800 lg:hidden"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-lg hover:bg-gray-800 transition-colors"
            >
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            {sidebarContent}
          </motion.aside>
        )}
      </AnimatePresence>

      <aside className="hidden lg:flex w-72 glass-effect border-r border-gray-800">
        {sidebarContent}
      </aside>
    </>
  )
}
