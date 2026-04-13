'use client'

import { motion } from 'framer-motion'
import { ExternalLink, BookOpen, Video, FileText, Globe, GraduationCap } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const resources = [
  {
    category: '在线课程平台',
    icon: GraduationCap,
    items: [
      {
        title: 'Khan Academy - Physics',
        description: '可汗学院物理课程，涵盖从基础到高级的完整知识体系',
        url: 'https://www.khanacademy.org/science/physics',
        type: '免费课程',
      },
      {
        title: 'PhET Interactive Simulations',
        description: '科罗拉多大学开发的免费物理模拟实验平台',
        url: 'https://phet.colorado.edu/',
        type: '模拟实验',
      },
      {
        title: 'MIT OpenCourseWare',
        description: '麻省理工学院开放式物理课程',
        url: 'https://ocw.mit.edu/courses/physics/',
        type: '大学课程',
      },
    ],
  },
  {
    category: '学术资源',
    icon: BookOpen,
    items: [
      {
        title: 'Physics Classroom',
        description: '面向高中生的物理学习资源，包含教程和练习',
        url: 'https://www.physicsclassroom.com/',
        type: '教程',
      },
      {
        title: 'HyperPhysics',
        description: '佐治亚州立大学物理概念地图',
        url: 'http://hyperphysics.phy-astr.gsu.edu/',
        type: '知识图谱',
      },
      {
        title: 'arXiv Physics',
        description: '物理学预印本论文库',
        url: 'https://arxiv.org/archive/physics',
        type: '学术论文',
      },
    ],
  },
  {
    category: '视频资源',
    icon: Video,
    items: [
      {
        title: 'Veritasium',
        description: '深入浅出的物理科普视频',
        url: 'https://www.youtube.com/c/veritasium',
        type: '科普视频',
      },
      {
        title: '3Blue1Brown',
        description: '数学与物理的可视化解释',
        url: 'https://www.youtube.com/c/3blue1brown',
        type: '可视化',
      },
      {
        title: 'MinutePhysics',
        description: '简洁有趣的物理知识短片',
        url: 'https://www.youtube.com/c/minutephysics',
        type: '短视频',
      },
    ],
  },
  {
    category: '工具与参考',
    icon: FileText,
    items: [
      {
        title: 'Wolfram Alpha',
        description: '强大的计算知识引擎',
        url: 'https://www.wolframalpha.com/',
        type: '计算工具',
      },
      {
        title: 'Desmos Graphing Calculator',
        description: '在线图形计算器',
        url: 'https://www.desmos.com/calculator',
        type: '数学工具',
      },
      {
        title: 'NIST Physical Constants',
        description: '美国国家标准与技术研究院物理常数数据库',
        url: 'https://physics.nist.gov/cuu/Constants/',
        type: '数据参考',
      },
    ],
  },
]

export default function ResourcesPage() {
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
            <span className="gold-gradient-text">学习资源</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            精选优质物理学习资源，助力您的科学探索之旅
          </p>
        </motion.div>

        {/* Resources Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {resources.map((category, index) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="bg-gray-900/80 border-gray-800 h-full">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-xl bg-gold-500/20 flex items-center justify-center">
                      <category.icon className="w-6 h-6 text-gold-400" />
                    </div>
                    <CardTitle className="text-xl text-white">{category.category}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {category.items.map((item) => (
                      <a
                        key={item.title}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block p-4 rounded-lg bg-gray-800/50 hover:bg-gold-500/10 transition-all"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <h4 className="text-white font-medium group-hover:text-gold-400 transition-colors">
                                {item.title}
                              </h4>
                              <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-gold-400 opacity-0 group-hover:opacity-100 transition-all" />
                            </div>
                            <p className="text-gray-400 text-sm mb-2">{item.description}</p>
                            <span className="inline-block px-2 py-1 rounded bg-gray-700 text-gray-300 text-xs">
                              {item.type}
                            </span>
                          </div>
                        </div>
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-500 text-sm">
            以上资源链接均指向第三方网站，我们不对其内容负责。
            <br />
            建议在使用时遵守各平台的使用条款。
          </p>
        </motion.div>
      </div>
    </div>
  )
}
