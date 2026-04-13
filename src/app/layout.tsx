import type { Metadata } from 'next'
import './globals.css'
import ClientLayout from '@/components/ClientLayout'

export const metadata: Metadata = {
  title: '一键物理 - 沉浸式物理学习平台',
  description: '探索物理学的奇妙世界，通过3D动画和互动体验学习物理',
  keywords: '物理, 学习, 教育, 3D动画, 互动, 中学物理',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  )
}
