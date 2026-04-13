'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft, BookOpen, Video, Headphones, ExternalLink } from 'lucide-react'
import PhysicsAnimation from '@/components/PhysicsAnimation'

interface Topic {
  id: number
  title: string
  slug: string
  content: string | null
  video_url: string | null
  podcast_url: string | null
}

interface Chapter {
  id: number
  title: string
  slug: string
  description: string | null
}

const animationMap: Record<string, 'atom' | 'wave' | 'pendulum' | 'orbit' | 'electric' | 'spring' | 'magnetic' | 'projectile'> = {
  'physics-intro': 'atom',
  'measurement': 'spring',
  'states-of-matter': 'atom',
  'kinematics': 'projectile',
  'force-concept': 'spring',
  'newton-laws': 'pendulum',
  'thermodynamics-intro': 'atom',
  'electricity-basics': 'electric',
  'circuit-analysis': 'electric',
  'optics-basics': 'wave',
  'lenses-imaging': 'wave',
  'energy-work': 'spring',
  'electromagnetic-induction': 'magnetic',
  'wave-theory': 'wave',
  'atomic-physics-intro': 'atom',
  'kinematics-advanced': 'projectile',
  'dynamics': 'pendulum',
  'energy-momentum': 'spring',
  'simple-harmonic-motion': 'spring',
  'electromagnetism': 'magnetic',
  'thermodynamics-laws': 'atom',
  'optics-advanced': 'wave',
  'relativity-basics': 'orbit',
  'quantum-mechanics-intro': 'atom',
  'nuclear-physics': 'atom',
  'astrophysics': 'orbit',
  'applied-physics': 'spring',
  'default': 'atom',
}

export default function ChapterPage() {
  const params = useParams()
  const slug = params.slug as string
  
  const [chapter, setChapter] = useState<Chapter | null>(null)
  const [topics, setTopics] = useState<Topic[]>([])
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchChapter = async () => {
      try {
        const res = await fetch(`/api/content/chapter/${slug}`)
        if (res.ok) {
          const data = await res.json()
          setChapter(data.chapter)
          setTopics(data.topics)
          if (data.topics.length > 0) {
            setSelectedTopic(data.topics[0])
          }
        }
      } catch (error) {
        console.error('Failed to fetch chapter:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchChapter()
  }, [slug])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-gold-400 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!chapter) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold text-white mb-4">章节不存在</h1>
        <Link href="/" className="btn-primary">
          返回首页
        </Link>
      </div>
    )
  }

  const animationType = animationMap[slug] || animationMap['default']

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
          <div>
            <h1 className="text-3xl font-display font-bold text-gradient-gold">
              {chapter.title}
            </h1>
            {chapter.description && (
              <p className="text-gray-400 mt-1">{chapter.description}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="card-physics rounded-xl overflow-hidden">
              <div className="h-[400px] relative">
                <PhysicsAnimation type={animationType} />
              </div>
            </div>

            {selectedTopic && (
              <div className="card-physics rounded-xl p-6">
                <h2 className="text-2xl font-semibold text-white mb-4">
                  {selectedTopic.title}
                </h2>
                
                {selectedTopic.content && (
                  <div className="prose prose-invert max-w-none mb-6">
                    <div className="text-gray-300 leading-relaxed whitespace-pre-line">
                      {selectedTopic.content}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-4">
                  {selectedTopic.video_url && (
                    <a
                      href={selectedTopic.video_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary flex items-center gap-2"
                    >
                      <Video className="w-5 h-5" />
                      观看视频
                    </a>
                  )}
                  {selectedTopic.podcast_url && (
                    <a
                      href={selectedTopic.podcast_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary flex items-center gap-2"
                    >
                      <Headphones className="w-5 h-5" />
                      收听播客
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="card-physics rounded-xl p-4">
              <h3 className="text-lg font-semibold text-gold-400 mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                本章主题
              </h3>
              <nav className="space-y-2">
                {topics.map((topic) => (
                  <button
                    key={topic.id}
                    onClick={() => setSelectedTopic(topic)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                      selectedTopic?.id === topic.id
                        ? 'bg-gold-500/20 text-gold-300'
                        : 'hover:bg-physics-gray text-gray-300'
                    }`}
                  >
                    {topic.title}
                  </button>
                ))}
              </nav>
            </div>

            <div className="card-physics rounded-xl p-4">
              <h3 className="text-lg font-semibold text-gold-400 mb-4">
                学习资源
              </h3>
              <div className="space-y-3">
                <a
                  href="https://www.khanacademy.org/science/physics"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-300 hover:text-gold-300 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Khan Academy 物理
                </a>
                <a
                  href="https://phet.colorado.edu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-300 hover:text-gold-300 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  PhET 互动模拟
                </a>
                <a
                  href="https://www.physicsclassroom.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gray-300 hover:text-gold-300 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Physics Classroom
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
