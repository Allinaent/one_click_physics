import { NextResponse } from 'next/server'
import { getAllChaptersWithGrades } from '@/lib/content'

export async function GET() {
  try {
    const grades = getAllChaptersWithGrades()
    return NextResponse.json(grades)
  } catch (error) {
    console.error('Get grades error:', error)
    return NextResponse.json(
      { error: '服务器错误' },
      { status: 500 }
    )
  }
}
