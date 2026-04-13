'use client'

import { useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, Play, Headphones, BookOpen, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Sidebar } from '@/components/sidebar'
import { SimulationViewer } from '@/components/simulation-viewer'
import { getGradeByLevel, getChapterBySlug, getTopicBySlug, physicsData } from '@/lib/physics-data'

export default function TopicPage() {
  const params = useParams()
  const level = parseInt(params.level as string)
  const chapterSlug = params.chapter as string
  const topicSlug = params.topic as string

  const grade = getGradeByLevel(level)
  const chapter = getChapterBySlug(level, chapterSlug)
  const topic = getTopicBySlug(level, chapterSlug, topicSlug)

  if (!grade || !chapter || !topic) {
    return (
      <div className="min-h-screen bg-black pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">未找到该主题</h1>
          <Link href="/grades">
            <Button>返回课程列表</Button>
          </Link>
        </div>
      </div>
    )
  }

  // Find previous and next topics
  const currentTopicIndex = chapter.topics.findIndex(t => t.slug === topicSlug)
  const prevTopic = currentTopicIndex > 0 ? chapter.topics[currentTopicIndex - 1] : null
  const nextTopic = currentTopicIndex < chapter.topics.length - 1 ? chapter.topics[currentTopicIndex + 1] : null

  // Find next chapter
  const currentChapterIndex = grade.chapters.findIndex(c => c.slug === chapterSlug)
  const nextChapter = currentChapterIndex < grade.chapters.length - 1 ? grade.chapters[currentChapterIndex + 1] : null

  return (
    <div className="min-h-screen bg-black pt-20">
      <div className="flex">
        <Sidebar
          currentGrade={level}
          currentChapter={chapterSlug}
          currentTopic={topicSlug}
        />

        <main className="flex-1 lg:ml-0">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Breadcrumb */}
            <motion.nav
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center space-x-2 text-sm text-gray-400 mb-6"
            >
              <Link href="/grades" className="hover:text-gold-400 transition-colors">
                课程
              </Link>
              <ChevronLeft className="w-4 h-4 rotate-180" />
              <Link href={`/grades/${level}`} className="hover:text-gold-400 transition-colors">
                {grade.name}
              </Link>
              <ChevronLeft className="w-4 h-4 rotate-180" />
              <span className="text-gold-400">{topic.title}</span>
            </motion.nav>

            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="px-3 py-1 rounded-full bg-gold-500/20 text-gold-400 text-sm">
                  {chapter.title}
                </div>
                <span className="text-gray-500">•</span>
                <span className="text-gray-400 text-sm">知识点 {topic.order}</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                {topic.title}
              </h1>
              <p className="text-gray-400 text-lg">{topic.description}</p>
            </motion.div>

            {/* Content Tabs */}
            <Tabs defaultValue="content" className="w-full">
              <TabsList className="bg-gray-800 border-gray-700 mb-6">
                <TabsTrigger value="content" className="data-[state=active]:bg-gold-500 data-[state=active]:text-black">
                  <BookOpen className="w-4 h-4 mr-2" />
                  课程内容
                </TabsTrigger>
                {topic.hasSimulation && (
                  <TabsTrigger value="simulation" className="data-[state=active]:bg-gold-500 data-[state=active]:text-black">
                    <Play className="w-4 h-4 mr-2" />
                    3D模拟
                  </TabsTrigger>
                )}
                {topic.hasVideo && (
                  <TabsTrigger value="video" className="data-[state=active]:bg-gold-500 data-[state=active]:text-black">
                    <Play className="w-4 h-4 mr-2" />
                    视频讲解
                  </TabsTrigger>
                )}
                {topic.hasPodcast && (
                  <TabsTrigger value="podcast" className="data-[state=active]:bg-gold-500 data-[state=active]:text-black">
                    <Headphones className="w-4 h-4 mr-2" />
                    播客
                  </TabsTrigger>
                )}
              </TabsList>

              <TabsContent value="content">
                <Card className="bg-gray-900/80 border-gray-800">
                  <CardContent className="p-8">
                    <div className="prose prose-invert max-w-none">
                      <h2 className="text-2xl font-bold text-white mb-4">学习目标</h2>
                      <ul className="space-y-2 text-gray-300 mb-8">
                        <li className="flex items-start">
                          <span className="w-2 h-2 rounded-full bg-gold-400 mt-2 mr-3 flex-shrink-0" />
                          理解{topic.title}的基本概念和物理意义
                        </li>
                        <li className="flex items-start">
                          <span className="w-2 h-2 rounded-full bg-gold-400 mt-2 mr-3 flex-shrink-0" />
                          掌握相关的计算公式和解题方法
                        </li>
                        <li className="flex items-start">
                          <span className="w-2 h-2 rounded-full bg-gold-400 mt-2 mr-3 flex-shrink-0" />
                          能够运用所学知识解决实际问题
                        </li>
                      </ul>

                      <h2 className="text-2xl font-bold text-white mb-4">核心概念</h2>
                      <div className="bg-gray-800/50 rounded-lg p-6 mb-8">
                        <p className="text-gray-300 leading-relaxed">
                          本节课我们将深入探讨{topic.title}的相关知识。通过理论讲解、3D模拟演示和实例分析，
                          帮助您全面理解这一重要的物理概念。
                        </p>
                      </div>

                      <h2 className="text-2xl font-bold text-white mb-4">详细内容</h2>
                      <div className="space-y-6 text-gray-300">
                        <p>
                          {topic.title}是物理学中的重要概念，在日常生活和科学技术中有着广泛的应用。
                          理解这一概念对于掌握后续知识至关重要。
                        </p>
                        <div className="bg-gradient-to-r from-gold-500/10 to-transparent border-l-4 border-gold-500 p-4 rounded-r-lg">
                          <p className="text-gold-200 font-medium mb-2">💡 学习提示</p>
                          <p className="text-gray-400 text-sm">
                            建议在学习过程中结合3D模拟进行观察，这将帮助您更直观地理解抽象的物理概念。
                          </p>
                        </div>
                      </div>

                      <h2 className="text-2xl font-bold text-white mb-4 mt-8">例题解析</h2>
                      <div className="bg-gray-800/50 rounded-lg p-6">
                        <p className="text-gold-400 font-medium mb-3">例题 1</p>
                        <p className="text-gray-300 mb-4">
                          请结合本节课所学知识，分析以下物理情景...
                        </p>
                        <div className="bg-gray-900 rounded-lg p-4">
                          <p className="text-gray-400 text-sm">
                            <span className="text-gold-400">解答：</span>
                            根据{topic.title}的定义和相关公式，我们可以得出...
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {topic.hasSimulation && (
                <TabsContent value="simulation">
                  <Card className="bg-gray-900/80 border-gray-800">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center">
                        <Play className="w-5 h-5 mr-2 text-gold-400" />
                        3D 互动模拟
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <SimulationViewer topic={topic} />
                    </CardContent>
                  </Card>
                </TabsContent>
              )}

              {topic.hasVideo && (
                <TabsContent value="video">
                  <Card className="bg-gray-900/80 border-gray-800">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center">
                        <Play className="w-5 h-5 mr-2 text-gold-400" />
                        视频讲解
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="aspect-video bg-gray-800 rounded-lg flex items-center justify-center">
                        <div className="text-center">
                          <div className="w-16 h-16 rounded-full bg-gold-500/20 flex items-center justify-center mx-auto mb-4 cursor-pointer hover:bg-gold-500/30 transition-colors">
                            <Play className="w-8 h-8 text-gold-400 ml-1" />
                          </div>
                          <p className="text-gray-400">点击播放视频讲解</p>
                          <p className="text-gray-500 text-sm mt-2">时长：约 15 分钟</p>
                        </div>
                      </div>
                      <div className="mt-6">
                        <h3 className="text-white font-semibold mb-2">视频简介</h3>
                        <p className="text-gray-400 text-sm">
                          本视频详细讲解了{topic.title}的核心概念，通过生动的动画和实例帮助您深入理解。
                          视频内容包括：概念引入、公式推导、例题讲解和总结回顾。
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              )}

              {topic.hasPodcast && (
                <TabsContent value="podcast">
                  <Card className="bg-gray-900/80 border-gray-800">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center">
                        <Headphones className="w-5 h-5 mr-2 text-gold-400" />
                        播客讲解
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="bg-gray-800 rounded-lg p-6">
                        <div className="flex items-center space-x-4 mb-6">
                          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                            <Headphones className="w-8 h-8 text-black" />
                          </div>
                          <div>
                            <h3 className="text-white font-semibold">{topic.title} - 深度讲解</h3>
                            <p className="text-gray-400 text-sm">时长：约 10 分钟</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-center space-x-4">
                          <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700">
                            播放播客
                          </Button>
                          <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700">
                            下载音频
                          </Button>
                        </div>
                      </div>
                      <div className="mt-6">
                        <h3 className="text-white font-semibold mb-2">播客内容</h3>
                        <p className="text-gray-400 text-sm">
                          本期播客以对话形式深入探讨{topic.title}，模拟师生互动场景，
                          解答学习中的常见疑问，帮助您更好地掌握知识点。
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              )}
            </Tabs>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-8 border-t border-gray-800">
              {prevTopic ? (
                <Link href={`/grades/${level}/${chapterSlug}/${prevTopic.slug}`}>
                  <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
                    <ChevronLeft className="w-4 h-4 mr-2" />
                    上一节：{prevTopic.title}
                  </Button>
                </Link>
              ) : (
                <div />
              )}

              {nextTopic ? (
                <Link href={`/grades/${level}/${chapterSlug}/${nextTopic.slug}`}>
                  <Button className="bg-gold-500 hover:bg-gold-600 text-black">
                    下一节：{nextTopic.title}
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              ) : nextChapter ? (
                <Link href={`/grades/${level}/${nextChapter.slug}/${nextChapter.topics[0].slug}`}>
                  <Button className="bg-gold-500 hover:bg-gold-600 text-black">
                    下一章：{nextChapter.title}
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              ) : (
                <div />
              )}
            </div>

            {/* External Resources */}
            <Card className="bg-gray-900/80 border-gray-800 mt-8">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <ExternalLink className="w-5 h-5 mr-2 text-gold-400" />
                  扩展资源
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3">
                  <a
                    href="https://www.khanacademy.org/science/physics"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 rounded-lg bg-gray-800/50 hover:bg-gold-500/10 transition-colors group"
                  >
                    <div>
                      <h4 className="text-white font-medium group-hover:text-gold-400 transition-colors">
                        Khan Academy - Physics
                      </h4>
                      <p className="text-gray-400 text-sm">可汗学院物理课程</p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-gold-400" />
                  </a>
                  <a
                    href="https://phet.colorado.edu/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 rounded-lg bg-gray-800/50 hover:bg-gold-500/10 transition-colors group"
                  >
                    <div>
                      <h4 className="text-white font-medium group-hover:text-gold-400 transition-colors">
                        PhET Interactive Simulations
                      </h4>
                      <p className="text-gray-400 text-sm">科罗拉多大学物理模拟</p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-gold-400" />
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
