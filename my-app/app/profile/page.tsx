'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { motion } from 'framer-motion'
import { User, Mail, Calendar, BookOpen, Clock, Award, TrendingUp, Settings, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'

interface UserProgress {
  id: string
  topicId: string
  progress: number
  completed: boolean
  lastAccessedAt: string
  topic?: {
    title: string
    chapter?: {
      title: string
      grade?: {
        name: string
      }
    }
  }
}

export default function ProfilePage() {
  const { data: session } = useSession()
  const [progressData, setProgressData] = useState<UserProgress[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchProgress = async () => {
      if (!session?.user) {
        setIsLoading(false)
        return
      }

      try {
        const response = await fetch('/api/user/progress')
        if (response.ok) {
          const data = await response.json()
          setProgressData(data.progress || [])
        }
      } catch (error) {
        console.error('Failed to fetch progress:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchProgress()
  }, [session])

  const completedTopics = progressData.filter(p => p.completed).length
  const totalProgress = progressData.length > 0 
    ? Math.round(progressData.reduce((acc, p) => acc + p.progress, 0) / progressData.length)
    : 0

  // Mock data for display when no data available
  const mockUserStats = {
    totalTopics: 156,
    completedTopics: completedTopics || 0,
    totalHours: Math.round(completedTopics * 0.5) || 0,
    streak: 7,
    achievements: completedTopics > 10 ? 5 : completedTopics > 5 ? 3 : 1,
  }

  const mockRecentActivity = progressData.length > 0 
    ? progressData.slice(0, 5).map(p => ({
        topic: p.topic?.title || '未知主题',
        chapter: p.topic?.chapter?.title || '未知章节',
        grade: p.topic?.chapter?.grade?.name || '未知年级',
        date: new Date(p.lastAccessedAt).toLocaleDateString('zh-CN'),
        progress: p.progress,
      }))
    : [
        { topic: '牛顿第一定律', chapter: '运动和力', grade: '七年级', date: '今天', progress: 100 },
        { topic: '光的反射', chapter: '光现象', grade: '六年级', date: '昨天', progress: 80 },
        { topic: '压强', chapter: '压强', grade: '八年级', date: '3天前', progress: 60 },
      ]

  const achievements = [
    { name: '初学者', description: '完成第一个知识点', icon: '🌟', unlocked: completedTopics >= 1 },
    { name: '勤奋学习者', description: '连续学习7天', icon: '🔥', unlocked: mockUserStats.streak >= 7 },
    { name: '力学达人', description: '完成所有力学章节', icon: '⚙️', unlocked: completedTopics >= 20 },
    { name: '光学专家', description: '完成所有光学章节', icon: '💡', unlocked: completedTopics >= 30 },
    { name: '电学大师', description: '完成所有电学章节', icon: '⚡', unlocked: completedTopics >= 25 },
    { name: '物理学家', description: '完成100个知识点', icon: '🔬', unlocked: completedTopics >= 100 },
  ]

  return (
    <div className="min-h-screen bg-black pt-20 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Card className="bg-gray-900/80 border-gold-500/20 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-gold-500/5 to-transparent" />
            <CardContent className="relative p-8">
              <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
                <Avatar className="w-24 h-24 border-4 border-gold-500/30">
                  <AvatarImage src={session?.user?.image || ''} />
                  <AvatarFallback className="bg-gold-500/20 text-gold-400 text-2xl">
                    {session?.user?.name?.[0] || session?.user?.email?.[0] || 'U'}
                  </AvatarFallback>
                </Avatar>
                <div className="text-center md:text-left flex-1">
                  <h1 className="text-2xl font-bold text-white mb-2">
                    {session?.user?.name || '用户'}
                  </h1>
                  <p className="text-gray-400 mb-4">{session?.user?.email}</p>
                  <div className="flex flex-wrap justify-center md:justify-start gap-4">
                    <div className="flex items-center text-gray-400 text-sm">
                      <Calendar className="w-4 h-4 mr-2 text-gold-400" />
                      加入时间：2024年
                    </div>
                    <div className="flex items-center text-gray-400 text-sm">
                      <BookOpen className="w-4 h-4 mr-2 text-gold-400" />
                      已完成 {mockUserStats.completedTopics} 个知识点
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="text-center px-4 py-2 bg-gold-500/10 rounded-lg border border-gold-500/20">
                    <div className="text-2xl font-bold gold-gradient-text">{mockUserStats.streak}</div>
                    <div className="text-xs text-gray-400">连续学习天数</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          {[
            { label: '总知识点', value: mockUserStats.totalTopics, icon: BookOpen, color: 'text-blue-400' },
            { label: '已完成', value: mockUserStats.completedTopics, icon: Award, color: 'text-green-400' },
            { label: '学习时长', value: `${mockUserStats.totalHours}h`, icon: Clock, color: 'text-purple-400' },
            { label: '成就数', value: mockUserStats.achievements, icon: TrendingUp, color: 'text-gold-400' },
          ].map((stat, index) => (
            <Card key={stat.label} className="bg-gray-900/80 border-gray-800">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">{stat.label}</p>
                    <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                  </div>
                  <stat.icon className={`w-8 h-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Tabs Content */}
        <Tabs defaultValue="progress" className="w-full">
          <TabsList className="bg-gray-800 border-gray-700 mb-6">
            <TabsTrigger value="progress" className="data-[state=active]:bg-gold-500 data-[state=active]:text-black">
              学习进度
            </TabsTrigger>
            <TabsTrigger value="activity" className="data-[state=active]:bg-gold-500 data-[state=active]:text-black">
              最近活动
            </TabsTrigger>
            <TabsTrigger value="achievements" className="data-[state=active]:bg-gold-500 data-[state=active]:text-black">
              成就徽章
            </TabsTrigger>
          </TabsList>

          <TabsContent value="progress">
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-gray-900/80 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white">总体进度</CardTitle>
                  <CardDescription className="text-gray-400">
                    {isLoading ? '加载中...' : `您已完成 ${totalProgress}% 的课程内容`}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-300">六年级物理</span>
                        <span className="text-gold-400">85%</span>
                      </div>
                      <Progress value={85} className="h-2 bg-gray-700" />
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-300">七年级物理</span>
                        <span className="text-gold-400">60%</span>
                      </div>
                      <Progress value={60} className="h-2 bg-gray-700" />
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-300">八年级物理</span>
                        <span className="text-gold-400">30%</span>
                      </div>
                      <Progress value={30} className="h-2 bg-gray-700" />
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-gray-300">九年级物理</span>
                        <span className="text-gold-400">0%</span>
                      </div>
                      <Progress value={0} className="h-2 bg-gray-700" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-900/80 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white">学习统计</CardTitle>
                  <CardDescription className="text-gray-400">
                    过去30天的学习数据
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                      <div>
                        <p className="text-white font-medium">本周学习时长</p>
                        <p className="text-gray-400 text-sm">平均每天 2.5 小时</p>
                      </div>
                      <div className="text-2xl font-bold text-gold-400">17.5h</div>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                      <div>
                        <p className="text-white font-medium">完成知识点</p>
                        <p className="text-gray-400 text-sm">本周新增 {mockUserStats.completedTopics} 个</p>
                      </div>
                      <div className="text-2xl font-bold text-green-400">+{mockUserStats.completedTopics}</div>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                      <div>
                        <p className="text-white font-medium">3D模拟体验</p>
                        <p className="text-gray-400 text-sm">已完成 {Math.floor(mockUserStats.completedTopics * 0.5)} 次模拟</p>
                      </div>
                      <div className="text-2xl font-bold text-blue-400">{Math.floor(mockUserStats.completedTopics * 0.5)}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="activity">
            <Card className="bg-gray-900/80 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white">最近学习记录</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockRecentActivity.map((activity, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg hover:bg-gray-800 transition-colors"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-lg bg-gold-500/20 flex items-center justify-center">
                          <BookOpen className="w-6 h-6 text-gold-400" />
                        </div>
                        <div>
                          <h4 className="text-white font-medium">{activity.topic}</h4>
                          <p className="text-gray-400 text-sm">
                            {activity.grade} · {activity.chapter}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-gray-400 text-sm">{activity.date}</p>
                        <div className="flex items-center mt-1">
                          <div className="w-20 h-2 bg-gray-700 rounded-full mr-2">
                            <div
                              className="h-full bg-gold-500 rounded-full"
                              style={{ width: `${activity.progress}%` }}
                            />
                          </div>
                          <span className="text-gold-400 text-sm">{activity.progress}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 text-center">
                  <Link href="/grades">
                    <Button className="bg-gold-500 hover:bg-gold-600 text-black">
                      继续学习
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="achievements">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card
                    className={`bg-gray-900/80 border-gray-800 overflow-hidden ${
                      achievement.unlocked ? '' : 'opacity-50'
                    }`}
                  >
                    <CardContent className="p-6 text-center">
                      <div className="text-4xl mb-3">{achievement.icon}</div>
                      <h4 className="text-white font-medium mb-1">{achievement.name}</h4>
                      <p className="text-gray-400 text-sm">{achievement.description}</p>
                      {achievement.unlocked && (
                        <div className="mt-3 inline-flex items-center px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs">
                          已获得
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Settings Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-8 flex justify-center"
        >
          <Link href="/profile/settings">
            <Button variant="outline" className="border-gold-500/50 text-gold-400 hover:bg-gold-500/10">
              <Settings className="w-4 h-4 mr-2" />
              账户设置
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
