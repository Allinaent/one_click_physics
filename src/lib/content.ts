import db from './db/index'

export interface Grade {
  id: number
  name: string
  description: string | null
  order_index: number
}

export interface Chapter {
  id: number
  grade_id: number
  title: string
  slug: string
  description: string | null
  order_index: number
}

export interface Topic {
  id: number
  chapter_id: number
  title: string
  slug: string
  content: string | null
  video_url: string | null
  podcast_url: string | null
  order_index: number
}

export interface Resource {
  id: number
  topic_id: number
  title: string
  url: string
  source: string | null
  type: string
}

export function getAllGrades(): Grade[] {
  const stmt = db.prepare('SELECT * FROM grades ORDER BY order_index')
  return stmt.all() as Grade[]
}

export function getGradeById(id: number): Grade | null {
  const stmt = db.prepare('SELECT * FROM grades WHERE id = ?')
  return stmt.get(id) as Grade | null
}

export function getChaptersByGrade(gradeId: number): Chapter[] {
  const stmt = db.prepare('SELECT * FROM chapters WHERE grade_id = ? ORDER BY order_index')
  return stmt.all(gradeId) as Chapter[]
}

export function getChapterBySlug(slug: string): Chapter | null {
  const stmt = db.prepare('SELECT * FROM chapters WHERE slug = ?')
  return stmt.get(slug) as Chapter | null
}

export function getTopicsByChapter(chapterId: number): Topic[] {
  const stmt = db.prepare('SELECT * FROM topics WHERE chapter_id = ? ORDER BY order_index')
  return stmt.all(chapterId) as Topic[]
}

export function getTopicBySlug(chapterId: number, slug: string): Topic | null {
  const stmt = db.prepare('SELECT * FROM topics WHERE chapter_id = ? AND slug = ?')
  return stmt.get(chapterId, slug) as Topic | null
}

export function getResourcesByTopic(topicId: number): Resource[] {
  const stmt = db.prepare('SELECT * FROM resources WHERE topic_id = ?')
  return stmt.all(topicId) as Resource[]
}

export function getAllChaptersWithGrades(): Array<Grade & { chapters: Chapter[] }> {
  const grades = getAllGrades()
  return grades.map((grade) => ({
    ...grade,
    chapters: getChaptersByGrade(grade.id),
  }))
}

export function searchContent(query: string): Array<{ type: string; id: number; title: string; description: string | null }> {
  const results: Array<{ type: string; id: number; title: string; description: string | null }> = []
  
  const chapterStmt = db.prepare(`
    SELECT id, title, description FROM chapters 
    WHERE title LIKE ? OR description LIKE ?
  `)
  const searchTerm = `%${query}%`
  const chapters = chapterStmt.all(searchTerm, searchTerm) as Array<{ id: number; title: string; description: string | null }>
  chapters.forEach((c) => results.push({ type: 'chapter', ...c }))
  
  const topicStmt = db.prepare(`
    SELECT id, title, content as description FROM topics 
    WHERE title LIKE ? OR content LIKE ?
  `)
  const topics = topicStmt.all(searchTerm, searchTerm) as Array<{ id: number; title: string; description: string | null }>
  topics.forEach((t) => results.push({ type: 'topic', ...t }))
  
  return results
}
