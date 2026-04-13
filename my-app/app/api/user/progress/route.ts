import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.email) {
      return NextResponse.json({ progress: [] })
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      include: {
        progress: true,
      },
    })

    return NextResponse.json({
      progress: user?.progress || [],
    })
  } catch (error) {
    console.error('Get progress error:', error)
    return NextResponse.json(
      { error: '获取进度失败' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.email) {
      return NextResponse.json(
        { error: '请先登录' },
        { status: 401 }
      )
    }

    const data = await request.json()
    const { topicId, progress, completed } = data

    if (!topicId) {
      return NextResponse.json(
        { error: '缺少主题ID' },
        { status: 400 }
      )
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    })

    if (!user) {
      return NextResponse.json(
        { error: '用户不存在' },
        { status: 404 }
      )
    }

    // Update or create progress
    const userProgress = await prisma.userProgress.upsert({
      where: {
        userId_topicId: {
          userId: user.id,
          topicId,
        },
      },
      update: {
        progress: progress || 0,
        completed: completed || false,
        lastAccessed: new Date(),
      },
      create: {
        userId: user.id,
        topicId,
        progress: progress || 0,
        completed: completed || false,
        lastAccessed: new Date(),
      },
    })

    return NextResponse.json({
      success: true,
      progress: userProgress,
    })
  } catch (error) {
    console.error('Save progress error:', error)
    return NextResponse.json(
      { error: '保存进度失败' },
      { status: 500 }
    )
  }
}
