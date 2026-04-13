import { NextRequest, NextResponse } from 'next/server'
import { deleteSession } from '@/lib/auth'
import { verifyToken, clearAuthCookie } from '@/lib/session'

export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get('auth_token')?.value
    
    if (token) {
      const payload = await verifyToken(token)
      if (payload) {
        deleteSession(payload.sessionId)
      }
    }

    const response = NextResponse.json({ message: '已退出登录' })
    response.cookies.delete('auth_token')
    
    return response
  } catch (error) {
    console.error('Logout error:', error)
    return NextResponse.json(
      { error: '服务器错误' },
      { status: 500 }
    )
  }
}
