'use client'

import { useState } from "react"
import { User } from "@prisma/client"
import { motion } from "framer-motion"
import MainLayout from "@/components/MainLayout"

type SimpleChapter = {
  id: string
  title: string
  gradeLevel: number
}

export default function ProfileClient({
  user,
  allChapters,
}: {
  user: User | null
  allChapters: SimpleChapter[]
}) {
  const [name, setName] = useState(user?.name || "")
  const [grade, setGrade] = useState(user?.grade || "10")
  const [email] = useState(user?.email || "")
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <MainLayout chapters={allChapters}>
      <div className="p-4 md:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold gold-gradient">个人中心</h1>
          <p className="text-gray-400 mt-2">管理您的账户信息和学习偏好</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="glass-effect rounded-xl p-6 text-center sticky top-24">
              <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-4xl font-bold text-white mb-4 shadow-lg shadow-gold-500/30">
                {user?.name?.charAt(0) || "U"}
              </div>
              <h2 className="text-xl font-bold text-white mb-1">{user?.name}</h2>
              <p className="text-gray-400 text-sm mb-4">{user?.email}</p>

              <div className="space-y-3 pt-4 border-t border-gray-800">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">当前年级</span>
                  <span className="text-gold-400 font-medium">{user?.grade}年级</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">注册时间</span>
                  <span className="text-white">
                    {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('zh-CN') : '-'}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">学习进度</span>
                  <span className="text-gold-400 font-medium">开始学习吧！</span>
                </div>
              </div>

              <div className="mt-6 p-4 rounded-xl bg-gradient-to-br from-gold-500/10 to-gold-600/10 border border-gold-500/20">
                <div className="text-3xl mb-2">🏆</div>
                <p className="text-gold-400 font-medium">物理探索者</p>
                <p className="text-gray-400 text-xs mt-1">继续学习解锁更多成就</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="glass-effect rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <span className="text-gold-400">⚙️</span> 基本信息
              </h3>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    姓名
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 bg-physics-gray-light border border-gray-700 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    邮箱地址（不可修改）
                  </label>
                  <input
                    type="email"
                    value={email}
                    disabled
                    className="w-full px-4 py-3 bg-physics-gray-light/50 border border-gray-700 rounded-lg text-gray-500 cursor-not-allowed"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    学习年级
                  </label>
                  <select
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    className="w-full px-4 py-3 bg-physics-gray-light border border-gray-700 rounded-lg focus:ring-2 focus:ring-gold-500 focus:border-transparent outline-none transition-all text-white"
                  >
                    {[6, 7, 8, 9, 10, 11, 12].map((g) => (
                      <option key={g} value={String(g)}>{g}年级</option>
                    ))}
                  </select>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSave}
                  disabled={saving}
                  className="w-full py-3 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-white font-semibold rounded-lg transition-all duration-300 disabled:opacity-50 shadow-lg shadow-gold-500/25"
                >
                  {saving ? "保存中..." : saved ? "✓ 已保存" : "保存更改"}
                </motion.button>
              </div>
            </div>

            <div className="glass-effect rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <span className="text-gold-400">🔒</span> 安全设置
              </h3>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-lg bg-physics-gray-light/50 hover:bg-physics-gray-light transition-colors">
                  <div>
                    <p className="font-medium text-white">修改密码</p>
                    <p className="text-gray-400 text-sm">定期更新密码保护账户安全</p>
                  </div>
                  <button className="px-4 py-2 rounded-lg border border-gold-500 text-gold-400 hover:bg-gold-500 hover:text-white transition-all">
                    修改
                  </button>
                </div>

                <div className="flex items-center justify-between p-4 rounded-lg bg-physics-gray-light/50">
                  <div>
                    <p className="font-medium text-white">会话状态</p>
                    <p className="text-gray-400 text-sm">登录状态将保持30天</p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs bg-green-500/20 text-green-400">
                    已登录
                  </span>
                </div>
              </div>
            </div>

            <div className="glass-effect rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                <span className="text-gold-400">📊</span> 学习数据概览
              </h3>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: "已学章节", value: "0", icon: "📚" },
                  { label: "完成主题", value: "0", icon: "✅" },
                  { label: "学习天数", value: "1", icon: "📅" },
                  { label: "获得成就", value: "1", icon: "🏆" },
                ].map((stat) => (
                  <motion.div
                    key={stat.label}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="p-4 rounded-xl bg-gradient-to-br from-gold-500/10 to-gold-600/10 border border-gold-500/20 text-center"
                  >
                    <div className="text-2xl mb-2">{stat.icon}</div>
                    <div className="text-2xl font-bold gold-gradient">{stat.value}</div>
                    <div className="text-gray-400 text-xs mt-1">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </MainLayout>
  )
}
