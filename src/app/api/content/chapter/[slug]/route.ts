import { NextRequest, NextResponse } from 'next/server'
import { getChapterBySlug, getTopicsByChapter } from '@/lib/content'

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const chapter = getChapterBySlug(params.slug)
    
    if (!chapter) {
      return NextResponse.json(
        { error: '章节不存在' },
        { status: 404 }
      )
    }

    const topics = getTopicsByChapter(chapter.id)
    
    return NextResponse.json({ chapter, topics })
  } catch (error) {
    console.error('Get chapter error:', error)
    return NextResponse.json(
      { error: '服务器错误' },
      { status: 500 }
    )
  }
}
