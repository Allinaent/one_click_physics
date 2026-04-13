import Database from 'better-sqlite3'
import path from 'path'

const dbPath = path.join(process.cwd(), 'physics.db')
const db = new Database(dbPath)

db.pragma('journal_mode = WAL')

export function initializeDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      avatar_url TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS sessions (
      id TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL,
      expires_at DATETIME NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS grades (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      order_index INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS chapters (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      grade_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      slug TEXT NOT NULL,
      description TEXT,
      order_index INTEGER NOT NULL,
      FOREIGN KEY (grade_id) REFERENCES grades(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS topics (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      chapter_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      slug TEXT NOT NULL,
      content TEXT,
      video_url TEXT,
      podcast_url TEXT,
      order_index INTEGER NOT NULL,
      FOREIGN KEY (chapter_id) REFERENCES chapters(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS animations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      topic_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      type TEXT NOT NULL,
      config TEXT NOT NULL,
      FOREIGN KEY (topic_id) REFERENCES topics(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS user_progress (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      topic_id INTEGER NOT NULL,
      completed BOOLEAN DEFAULT FALSE,
      completed_at DATETIME,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (topic_id) REFERENCES topics(id) ON DELETE CASCADE,
      UNIQUE(user_id, topic_id)
    );

    CREATE TABLE IF NOT EXISTS resources (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      topic_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      url TEXT NOT NULL,
      source TEXT,
      type TEXT NOT NULL,
      FOREIGN KEY (topic_id) REFERENCES topics(id) ON DELETE CASCADE
    );
  `)

  const gradeCount = db.prepare('SELECT COUNT(*) as count FROM grades').get() as { count: number }
  
  if (gradeCount.count === 0) {
    seedDatabase()
  }
}

function seedDatabase() {
  const grades = [
    { name: '六年级物理', description: '物理入门基础', order_index: 1 },
    { name: '七年级物理', description: '力学与热学基础', order_index: 2 },
    { name: '八年级物理', description: '电学与光学', order_index: 3 },
    { name: '九年级物理', description: '综合物理', order_index: 4 },
    { name: '十年级物理', description: '高中物理基础', order_index: 5 },
    { name: '十一年级物理', description: '高等物理', order_index: 6 },
    { name: '十二年级物理', description: '应用物理与进阶', order_index: 7 },
  ]

  const insertGrade = db.prepare('INSERT INTO grades (name, description, order_index) VALUES (?, ?, ?)')
  
  const chapters: Record<string, Array<{ title: string; slug: string; description: string }>> = {
    '六年级物理': [
      { title: '物理世界初探', slug: 'physics-intro', description: '认识物理学的基本概念和研究方法' },
      { title: '测量与单位', slug: 'measurement', description: '学习测量的基本方法和单位制' },
      { title: '物质的状态', slug: 'states-of-matter', description: '了解固体、液体和气体的基本特性' },
    ],
    '七年级物理': [
      { title: '运动学基础', slug: 'kinematics', description: '研究物体的运动规律' },
      { title: '力的概念', slug: 'force-concept', description: '理解力的本质和作用' },
      { title: '牛顿运动定律', slug: 'newton-laws', description: '学习经典力学的核心定律' },
      { title: '热学基础', slug: 'thermodynamics-intro', description: '探索热现象和热传递' },
    ],
    '八年级物理': [
      { title: '电学基础', slug: 'electricity-basics', description: '认识电荷和电流' },
      { title: '电路分析', slug: 'circuit-analysis', description: '学习串联和并联电路' },
      { title: '光学基础', slug: 'optics-basics', description: '探索光的传播和反射' },
      { title: '透镜与成像', slug: 'lenses-imaging', description: '研究透镜的成像原理' },
    ],
    '九年级物理': [
      { title: '能量与功', slug: 'energy-work', description: '理解能量守恒定律' },
      { title: '电磁感应', slug: 'electromagnetic-induction', description: '探索电磁感应现象' },
      { title: '波动学', slug: 'wave-theory', description: '学习机械波和电磁波' },
      { title: '原子物理入门', slug: 'atomic-physics-intro', description: '认识原子结构' },
    ],
    '十年级物理': [
      { title: '运动学进阶', slug: 'kinematics-advanced', description: '深入研究运动学' },
      { title: '动力学', slug: 'dynamics', description: '学习动力学原理' },
      { title: '能量与动量', slug: 'energy-momentum', description: '掌握能量和动量守恒' },
      { title: '简谐运动', slug: 'simple-harmonic-motion', description: '研究简谐振动' },
    ],
    '十一年级物理': [
      { title: '电磁学', slug: 'electromagnetism', description: '深入学习电磁理论' },
      { title: '热力学定律', slug: 'thermodynamics-laws', description: '学习热力学四大定律' },
      { title: '光学进阶', slug: 'optics-advanced', description: '研究光的波动性和量子性' },
      { title: '相对论基础', slug: 'relativity-basics', description: '认识狭义相对论' },
    ],
    '十二年级物理': [
      { title: '量子力学入门', slug: 'quantum-mechanics-intro', description: '探索量子世界' },
      { title: '核物理', slug: 'nuclear-physics', description: '研究原子核和核反应' },
      { title: '天体物理', slug: 'astrophysics', description: '探索宇宙的奥秘' },
      { title: '应用物理专题', slug: 'applied-physics', description: '物理在工程中的应用' },
    ],
  }

  const insertChapter = db.prepare('INSERT INTO chapters (grade_id, title, slug, description, order_index) VALUES (?, ?, ?, ?, ?)')

  for (const grade of grades) {
    const result = insertGrade.run(grade.name, grade.description, grade.order_index)
    const gradeId = result.lastInsertRowid
    
    const gradeChapters = chapters[grade.name] || []
    gradeChapters.forEach((chapter, index) => {
      insertChapter.run(gradeId, chapter.title, chapter.slug, chapter.description, index + 1)
    })
  }

  console.log('Database seeded successfully!')
}

export default db
