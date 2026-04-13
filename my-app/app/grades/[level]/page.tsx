'use client'

import { useParams, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, BookOpen, ChevronRight, Play, Headphones, FlaskConical } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { physicsData, getGradeByLevel } from '@/lib/physics-data'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

export default function GradePage() {
  const params = useParams()
  const router = useRouter()
  const level = parseInt(params.level as string)
  const grade = getGradeByLevel(level)

  if (!grade) {
    return (
      <div className="min-h-screen bg-black pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">未找到该年级</h1>
          <Button onClick={() => router.push('/grades')}>
            返回课程列表
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link href="/grades">
            <Button variant="ghost" className="text-gray-400 hover:text-gold-400">
              <ArrowLeft className="w-4 h-4 mr-2" />
              返回课程列表
            </Button>
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-gold-500 to-gold-600 flex items-center justify-center">
              <span className="text-2xl font-bold text-black">{grade.level}</span>
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white">{grade.name}</h1>
              <p className="text-gray-400">{grade.description}</p>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <Tabs defaultValue="chapters" className="w-full">
          <TabsList className="bg-gray-800 border-gray-700">
            <TabsTrigger value="chapters" className="data-[state=active]:bg-gold-500 data-[state=active]:text-black">
              章节内容
            </TabsTrigger>
            <TabsTrigger value="overview" className="data-[state=active]:bg-gold-500 data-[state=active]:text-black">
              课程概览
            </TabsTrigger>
          </TabsList>

          <TabsContent value="chapters" className="mt-6">
            <div className="grid gap-4">
              {grade.chapters.map((chapter, index) => (
                <motion.div
                  key={chapter.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="bg-gray-900/80 border-gray-800 hover:border-gold-500/30 transition-all">
                    <Accordion type="single" collapsible>
                      <AccordionItem value={chapter.id} className="border-gray-800">
                        <AccordionTrigger className="hover:no-underline px-6">
                          <div className="flex items-center justify-between w-full pr-4">
                            <div className="flex items-center space-x-4">
                              <div className="w-10 h-10 rounded-lg bg-gold-500/20 flex items-center justify-center">
                                <span className="text-gold-400 font-bold">{chapter.order}</span>
                              </div>
                              <div className="text-left">
                                <h3 className="text-lg font-semibold text-white group-hover:text-gold-400 transition-colors">
                                  {chapter.title}
                                </h3>
                                <p className="text-sm text-gray-400">{chapter.description}</p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2 text-gray-400">
                              <span className="text-sm">{chapter.topics.length} 个知识点</span>
                            </div>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-6">
                          <div className="grid gap-3 pt-4">
                            {chapter.topics.map((topic) => (
                              <Link
                                key={topic.id}
                                href={`/grades/${level}/${chapter.slug}/${topic.slug}`}
                              >
                                <div className="flex items-center justify-between p-4 rounded-lg bg-gray-800/50 hover:bg-gold-500/10 hover:border-gold-500/30 border border-transparent transition-all group">
                                  <div className="flex items-center space-x-4">
                                    <div className="w-8 h-8 rounded-lg bg-gray-700 flex items-center justify-center group-hover:bg-gold-500/20 transition-colors">
                                      <span className="text-gray-400 group-hover:text-gold-400 text-sm font-medium">
                                        {topic.order}
                                      </span>
                                    </div>
                                    <div>
                                      <h4 className="text-white font-medium group-hover:text-gold-400 transition-colors">
                                        {topic.title}
                                      </h4>
                                      <p className="text-xs text-gray-500">{topic.description}</p>
                                    </div>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    {topic.hasSimulation && (
                                      <div className="w-7 h-7 rounded bg-blue-500/20 flex items-center justify-center" title="3D模拟">
                                        <FlaskConical className="w-4 h-4 text-blue-400" />
                                      </div>
                                    )}
                                    {topic.hasVideo && (
                                      <div className="w-7 h-7 rounded bg-red-500/20 flex items-center justify-center" title="视频讲解">
                                        <Play className="w-4 h-4 text-red-400" />
                                      </div>
                                    )}
                                    {topic.hasPodcast && (
                                      <div className="w-7 h-7 rounded bg-purple-500/20 flex items-center justify-center" title="播客">
                                        <Headphones className="w-4 h-4 text-purple-400" />
                                      </div>
                                    )}
                                    <ChevronRight className="w-5 h-5 text-gray-500 group-hover:text-gold-400 group-hover:translate-x-1 transition-all" />
                                  </div>
                                </div>
                              </Link>
                            ))}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="overview" className="mt-6">
            <Card className="bg-gray-900/80 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white">{grade.name} 物理课程概览</CardTitle>
                <CardDescription className="text-gray-400">
                  本年级包含 {grade.chapters.length} 个章节，共 {grade.chapters.reduce((acc, ch) => acc + ch.topics.length, 0)} 个知识点
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {grade.chapters.map((chapter) => (
                    <div key={chapter.id} className="space-y-3">
                      <h3 className="text-lg font-semibold text-gold-400 flex items-center">
                        <BookOpen className="w-5 h-5 mr-2" />
                        {chapter.title}
                      </h3>
                      <p className="text-gray-400 text-sm ml-7">{chapter.description}</p>
                      <div className="flex flex-wrap gap-2 ml-7">
                        {chapter.topics.map((topic) => (
                          <span
                            key={topic.id}
                            className="px-3 py-1 rounded-full bg-gray-800 text-gray-300 text-sm"
                          >
                            {topic.title}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
