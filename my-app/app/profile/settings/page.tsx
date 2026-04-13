'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { motion } from 'framer-motion'
import { User, Lock, Mail, Camera, Save, AlertCircle, CheckCircle } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'

export default function ProfileSettingsPage() {
  const { data: session, update } = useSession()
  const [activeTab, setActiveTab] = useState('profile')
  
  // Profile form state
  const [profileData, setProfileData] = useState({
    name: session?.user?.name || '',
    email: session?.user?.email || '',
    bio: '',
    school: '',
    grade: '',
  })
  
  // Password form state
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage(null)
    
    try {
      const response = await fetch('/api/user/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profileData),
      })
      
      if (response.ok) {
        setMessage({ type: 'success', text: '个人信息更新成功！' })
        await update({ name: profileData.name })
      } else {
        setMessage({ type: 'error', text: '更新失败，请重试' })
      }
    } catch (error) {
      setMessage({ type: 'error', text: '网络错误，请重试' })
    } finally {
      setIsLoading(false)
    }
  }

  const handlePasswordUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage(null)
    
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setMessage({ type: 'error', text: '两次输入的新密码不一致' })
      setIsLoading(false)
      return
    }
    
    if (passwordData.newPassword.length < 6) {
      setMessage({ type: 'error', text: '新密码至少需要6个字符' })
      setIsLoading(false)
      return
    }
    
    try {
      const response = await fetch('/api/user/password', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentPassword: passwordData.currentPassword,
          newPassword: passwordData.newPassword,
        }),
      })
      
      if (response.ok) {
        setMessage({ type: 'success', text: '密码修改成功！' })
        setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' })
      } else {
        const data = await response.json()
        setMessage({ type: 'error', text: data.error || '密码修改失败' })
      }
    } catch (error) {
      setMessage({ type: 'error', text: '网络错误，请重试' })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-black pt-20 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold gold-gradient-text mb-2">账户设置</h1>
          <p className="text-gray-400">管理您的个人信息和账户安全</p>
        </motion.div>

        {/* Message Alert */}
        {message && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mb-6 p-4 rounded-lg flex items-center ${
              message.type === 'success' ? 'bg-green-500/10 border border-green-500/30 text-green-400' :
              'bg-red-500/10 border border-red-500/30 text-red-400'
            }`}
          >
            {message.type === 'success' ? <CheckCircle className="w-5 h-5 mr-2" /> : <AlertCircle className="w-5 h-5 mr-2" />}
            {message.text}
          </motion.div>
        )}

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="bg-gray-800 border-gray-700 mb-6">
            <TabsTrigger value="profile" className="data-[state=active]:bg-gold-500 data-[state=active]:text-black">
              <User className="w-4 h-4 mr-2" />
              个人资料
            </TabsTrigger>
            <TabsTrigger value="password" className="data-[state=active]:bg-gold-500 data-[state=active]:text-black">
              <Lock className="w-4 h-4 mr-2" />
              修改密码
            </TabsTrigger>
            <TabsTrigger value="avatar" className="data-[state=active]:bg-gold-500 data-[state=active]:text-black">
              <Camera className="w-4 h-4 mr-2" />
              头像设置
            </TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="bg-gray-900/80 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white">个人资料</CardTitle>
                  <CardDescription className="text-gray-400">
                    更新您的个人信息，这些信息将显示在您的公开资料中
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleProfileUpdate} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-gray-300">昵称</Label>
                        <Input
                          id="name"
                          value={profileData.name}
                          onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                          className="bg-gray-800 border-gray-700 text-white"
                          placeholder="输入您的昵称"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-gray-300">邮箱</Label>
                        <Input
                          id="email"
                          type="email"
                          value={profileData.email}
                          disabled
                          className="bg-gray-800 border-gray-700 text-gray-500"
                        />
                        <p className="text-xs text-gray-500">邮箱地址不可修改</p>
                      </div>
                    </div>

                    <Separator className="bg-gray-800" />

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="school" className="text-gray-300">学校</Label>
                        <Input
                          id="school"
                          value={profileData.school}
                          onChange={(e) => setProfileData({ ...profileData, school: e.target.value })}
                          className="bg-gray-800 border-gray-700 text-white"
                          placeholder="输入您的学校"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="grade" className="text-gray-300">年级</Label>
                        <Input
                          id="grade"
                          value={profileData.grade}
                          onChange={(e) => setProfileData({ ...profileData, grade: e.target.value })}
                          className="bg-gray-800 border-gray-700 text-white"
                          placeholder="例如：九年级"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="bio" className="text-gray-300">个人简介</Label>
                      <textarea
                        id="bio"
                        value={profileData.bio}
                        onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                        className="w-full h-24 px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent resize-none"
                        placeholder="介绍一下自己..."
                      />
                    </div>

                    <div className="flex justify-end">
                      <Button
                        type="submit"
                        disabled={isLoading}
                        className="bg-gold-500 hover:bg-gold-600 text-black font-semibold"
                      >
                        {isLoading ? (
                          <span className="flex items-center">
                            <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            保存中...
                          </span>
                        ) : (
                          <>
                            <Save className="w-4 h-4 mr-2" />
                            保存更改
                          </>
                        )}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Password Tab */}
          <TabsContent value="password">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="bg-gray-900/80 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white">修改密码</CardTitle>
                  <CardDescription className="text-gray-400">
                    定期更换密码可以提高账户安全性
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handlePasswordUpdate} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="currentPassword" className="text-gray-300">当前密码</Label>
                      <Input
                        id="currentPassword"
                        type="password"
                        value={passwordData.currentPassword}
                        onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                        className="bg-gray-800 border-gray-700 text-white"
                        placeholder="输入当前密码"
                        required
                      />
                    </div>

                    <Separator className="bg-gray-800" />

                    <div className="space-y-2">
                      <Label htmlFor="newPassword" className="text-gray-300">新密码</Label>
                      <Input
                        id="newPassword"
                        type="password"
                        value={passwordData.newPassword}
                        onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                        className="bg-gray-800 border-gray-700 text-white"
                        placeholder="输入新密码（至少6个字符）"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword" className="text-gray-300">确认新密码</Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        value={passwordData.confirmPassword}
                        onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                        className="bg-gray-800 border-gray-700 text-white"
                        placeholder="再次输入新密码"
                        required
                      />
                    </div>

                    <div className="p-4 bg-gray-800/50 rounded-lg">
                      <h4 className="text-sm font-medium text-gray-300 mb-2">密码要求：</h4>
                      <ul className="text-sm text-gray-400 space-y-1">
                        <li className="flex items-center">
                          <span className={`w-2 h-2 rounded-full mr-2 ${passwordData.newPassword.length >= 6 ? 'bg-green-500' : 'bg-gray-600'}`} />
                          至少6个字符
                        </li>
                        <li className="flex items-center">
                          <span className={`w-2 h-2 rounded-full mr-2 ${passwordData.newPassword === passwordData.confirmPassword && passwordData.newPassword !== '' ? 'bg-green-500' : 'bg-gray-600'}`} />
                          两次输入的密码一致
                        </li>
                      </ul>
                    </div>

                    <div className="flex justify-end">
                      <Button
                        type="submit"
                        disabled={isLoading}
                        className="bg-gold-500 hover:bg-gold-600 text-black font-semibold"
                      >
                        {isLoading ? (
                          <span className="flex items-center">
                            <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            修改中...
                          </span>
                        ) : (
                          <>
                            <Lock className="w-4 h-4 mr-2" />
                            修改密码
                          </>
                        )}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Avatar Tab */}
          <TabsContent value="avatar">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="bg-gray-900/80 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white">头像设置</CardTitle>
                  <CardDescription className="text-gray-400">
                    上传您的个人头像，让其他用户更容易认出您
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col items-center space-y-6">
                    <Avatar className="w-32 h-32 border-4 border-gold-500/30">
                      <AvatarImage src={session?.user?.image || ''} />
                      <AvatarFallback className="bg-gold-500/20 text-gold-400 text-4xl">
                        {session?.user?.name?.[0] || session?.user?.email?.[0] || 'U'}
                      </AvatarFallback>
                    </Avatar>

                    <div className="text-center">
                      <p className="text-gray-300 mb-2">支持 JPG、PNG 格式</p>
                      <p className="text-gray-500 text-sm">文件大小不超过 2MB</p>
                    </div>

                    <div className="flex space-x-4">
                      <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
                        <Camera className="w-4 h-4 mr-2" />
                        选择图片
                      </Button>
                      <Button variant="outline" className="border-red-500/50 text-red-400 hover:bg-red-500/10">
                        删除头像
                      </Button>
                    </div>

                    <div className="w-full max-w-md p-4 bg-gray-800/50 rounded-lg">
                      <h4 className="text-sm font-medium text-gray-300 mb-3">预设头像</h4>
                      <div className="flex justify-center space-x-4">
                        {['🔬', '⚛️', '🔭', '🚀', '⚡', '🔮'].map((emoji, index) => (
                          <button
                            key={index}
                            className="w-12 h-12 rounded-full bg-gray-700 hover:bg-gold-500/20 hover:border-gold-500 border-2 border-transparent transition-all text-2xl"
                          >
                            {emoji}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
