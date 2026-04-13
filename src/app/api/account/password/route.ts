import { NextRequest, NextResponse } from 'next/server'
import { getCurrentUser } from '@/lib/session'
import { updatePassword } from '@/lib/auth'

export async function PUT(request: NextRequest) {
  try {
    const user = await getCurrentUser()
    
    if (!user) {
      return NextResponse.json(
        { error: '未授权' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { currentPassword, newPassword } = body

    if (!currentPassword || !newPassword) {
      return NextResponse.json(
        { error: '当前密码和新密码都是必填的' },
        { status: 400 }
      )
    }

    const success = await updatePassword(user.id, currentPassword, newPassword)
    
    if (!success) {
      return NextResponse.json(
        { error: '当前密码错误' },
        { status: 400 }
      )
    }

    return NextResponse.json({ message: '密码已修改' })
  } catch (error) {
    console.error('Update password error:', error)
    return NextResponse.json(
      { error: '服务器错误' },
      { status: 500 }
    )
  }
}
