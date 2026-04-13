'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, ChevronDown, BookOpen, Menu, X } from 'lucide-react'
import { physicsData, Grade, Chapter } from '@/lib/physics-data'
import { cn } from '@/lib/utils'

interface SidebarProps {
  currentGrade?: number
  currentChapter?: string
  currentTopic?: string
}

export function Sidebar({ currentGrade, currentChapter, currentTopic }: SidebarProps) {
  const [expandedGrades, setExpandedGrades] = useState<number[]>(
    currentGrade ? [currentGrade] : []
  )
  const [expandedChapters, setExpandedChapters] = useState<string[]>(
    currentChapter ? [currentChapter] : []
  )
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const toggleGrade = (level: number) => {
    setExpandedGrades(prev =>
      prev.includes(level)
        ? prev.filter(g => g !== level)
        : [...prev, level]
    )
  }

  const toggleChapter = (slug: string) => {
    setExpandedChapters(prev =>
      prev.includes(slug)
        ? prev.filter(c => c !== slug)
        : [...prev, slug]
    )
  }

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="lg:hidden fixed top-24 left-4 z-50 w-10 h-10 rounded-lg bg-gray-800 border border-gold-500/30 flex items-center justify-center text-gold-400"
      >
        {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Sidebar */}
      <AnimatePresence>
        {(mobileMenuOpen || true) && (
          <motion.aside
            initial={{ x: -300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -300, opacity: 0 }}
            className={cn(
              "fixed lg:sticky top-20 left-0 z-40 w-72 h-[calc(100vh-5rem)] bg-gray-900/95 backdrop-blur-xl border-r border-gold-500/20 overflow-y-auto",
              !mobileMenuOpen && "hidden lg:block"
            )}
          >
            <div className="p-4">
              <h2 className="text-lg font-bold text-white mb-4 flex items-center">
                <BookOpen className="w-5 h-5 mr-2 text-gold-400" />
                课程目录
              </h2>

              <nav className="space-y-2">
                {physicsData.map((grade) => (
                  <div key={grade.id}>
                    <button
                      onClick={() => toggleGrade(grade.level)}
                      className={cn(
                        "w-full flex items-center justify-between p-3 rounded-lg transition-all",
                        currentGrade === grade.level
                          ? "bg-gold-500/20 text-gold-400"
                          : "hover:bg-gray-800 text-gray-300"
                      )}
                    >
                      <div className="flex items-center space-x-3">
                        <span className="w-8 h-8 rounded-lg bg-gray-700 flex items-center justify-center text-sm font-bold">
                          {grade.level}
                        </span>
                        <span className="font-medium">{grade.name}</span>
                      </div>
                      {expandedGrades.includes(grade.level) ? (
                        <ChevronDown className="w-4 h-4" />
                      ) : (
                        <ChevronRight className="w-4 h-4" />
                      )}
                    </button>

                    <AnimatePresence>
                      {expandedGrades.includes(grade.level) && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="ml-4 mt-2 space-y-1 border-l-2 border-gray-700 pl-4">
                            {grade.chapters.map((chapter) => (
                              <div key={chapter.id}>
                                <button
                                  onClick={() => toggleChapter(chapter.slug)}
                                  className={cn(
                                    "w-full flex items-center justify-between p-2 rounded-lg text-sm transition-all",
                                    currentChapter === chapter.slug
                                      ? "text-gold-400"
                                      : "text-gray-400 hover:text-gray-200"
                                  )}
                                >
                                  <span className="truncate">{chapter.title}</span>
                                  {expandedChapters.includes(chapter.slug) ? (
                                    <ChevronDown className="w-3 h-3 flex-shrink-0" />
                                  ) : (
                                    <ChevronRight className="w-3 h-3 flex-shrink-0" />
                                  )}
                                </button>

                                <AnimatePresence>
                                  {expandedChapters.includes(chapter.slug) && (
                                    <motion.div
                                      initial={{ height: 0, opacity: 0 }}
                                      animate={{ height: 'auto', opacity: 1 }}
                                      exit={{ height: 0, opacity: 0 }}
                                      className="overflow-hidden"
                                    >
                                      <div className="space-y-1 mt-1">
                                        {chapter.topics.map((topic) => (
                                          <Link
                                            key={topic.id}
                                            href={`/grades/${grade.level}/${chapter.slug}/${topic.slug}`}
                                            className={cn(
                                              "block p-2 rounded-lg text-sm transition-all",
                                              currentTopic === topic.slug
                                                ? "bg-gold-500/10 text-gold-400"
                                                : "text-gray-500 hover:text-gray-300 hover:bg-gray-800/50"
                                            )}
                                          >
                                            <span className="truncate">{topic.title}</span>
                                          </Link>
                                        ))}
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </nav>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/50 z-30"
        />
      )}
    </>
  )
}
