import db from './db/index'
import bcrypt from 'bcryptjs'
import { randomBytes } from 'crypto'

export interface User {
  id: number
  username: string
  email: string
  avatar_url: string | null
  created_at: string
  updated_at: string
}

export interface Session {
  id: string
  user_id: number
  expires_at: string
  created_at: string
}

const SALT_ROUNDS = 12
const SESSION_DURATION_DAYS = 30

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, SALT_ROUNDS)
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash)
}

export function createUser(username: string, email: string, password: string): User | null {
  const hashedPassword = bcrypt.hashSync(password, SALT_ROUNDS)
  
  try {
    const stmt = db.prepare(`
      INSERT INTO users (username, email, password_hash)
      VALUES (?, ?, ?)
    `)
    const result = stmt.run(username, email, hashedPassword)
    
    return getUserById(result.lastInsertRowid as number)
  } catch {
    return null
  }
}

export function getUserById(id: number): User | null {
  const stmt = db.prepare('SELECT id, username, email, avatar_url, created_at, updated_at FROM users WHERE id = ?')
  return stmt.get(id) as User | null
}

export function getUserByEmail(email: string): User | null {
  const stmt = db.prepare('SELECT id, username, email, avatar_url, created_at, updated_at FROM users WHERE email = ?')
  return stmt.get(email) as User | null
}

export function getUserByUsername(username: string): User | null {
  const stmt = db.prepare('SELECT id, username, email, avatar_url, created_at, updated_at FROM users WHERE username = ?')
  return stmt.get(username) as User | null
}

export function validateUserCredentials(email: string, password: string): Promise<User | null> {
  return new Promise((resolve) => {
    const stmt = db.prepare('SELECT id, username, email, password_hash, avatar_url, created_at, updated_at FROM users WHERE email = ?')
    const user = stmt.get(email) as (User & { password_hash: string }) | null
    
    if (!user) {
      resolve(null)
      return
    }
    
    bcrypt.compare(password, user.password_hash).then((isValid) => {
      if (isValid) {
        const { password_hash: _, ...userWithoutPassword } = user
        resolve(userWithoutPassword)
      } else {
        resolve(null)
      }
    })
  })
}

export function createSession(userId: number): Session {
  const sessionId = randomBytes(32).toString('hex')
  const expiresAt = new Date()
  expiresAt.setDate(expiresAt.getDate() + SESSION_DURATION_DAYS)
  
  const stmt = db.prepare(`
    INSERT INTO sessions (id, user_id, expires_at)
    VALUES (?, ?, ?)
  `)
  stmt.run(sessionId, userId, expiresAt.toISOString())
  
  return {
    id: sessionId,
    user_id: userId,
    expires_at: expiresAt.toISOString(),
    created_at: new Date().toISOString(),
  }
}

export function getSession(sessionId: string): (Session & User) | null {
  const stmt = db.prepare(`
    SELECT s.id, s.user_id, s.expires_at, s.created_at,
           u.id as user_id_real, u.username, u.email, u.avatar_url, u.created_at as user_created_at, u.updated_at
    FROM sessions s
    JOIN users u ON s.user_id = u.id
    WHERE s.id = ? AND s.expires_at > datetime('now')
  `)
  const row = stmt.get(sessionId) as any
  
  if (!row) return null
  
  return {
    id: row.id,
    user_id: row.user_id,
    expires_at: row.expires_at,
    created_at: row.created_at,
    username: row.username,
    email: row.email,
    avatar_url: row.avatar_url,
    created_at: row.user_created_at,
    updated_at: row.updated_at,
  }
}

export function deleteSession(sessionId: string): void {
  const stmt = db.prepare('DELETE FROM sessions WHERE id = ?')
  stmt.run(sessionId)
}

export function updateUser(id: number, data: { username?: string; email?: string; avatar_url?: string }): User | null {
  const updates: string[] = []
  const values: any[] = []
  
  if (data.username) {
    updates.push('username = ?')
    values.push(data.username)
  }
  if (data.email) {
    updates.push('email = ?')
    values.push(data.email)
  }
  if (data.avatar_url !== undefined) {
    updates.push('avatar_url = ?')
    values.push(data.avatar_url)
  }
  
  if (updates.length === 0) return getUserById(id)
  
  updates.push('updated_at = CURRENT_TIMESTAMP')
  values.push(id)
  
  const stmt = db.prepare(`UPDATE users SET ${updates.join(', ')} WHERE id = ?`)
  stmt.run(...values)
  
  return getUserById(id)
}

export function updatePassword(id: number, currentPassword: string, newPassword: string): Promise<boolean> {
  return new Promise((resolve) => {
    const stmt = db.prepare('SELECT password_hash FROM users WHERE id = ?')
    const user = stmt.get(id) as { password_hash: string } | null
    
    if (!user) {
      resolve(false)
      return
    }
    
    bcrypt.compare(currentPassword, user.password_hash).then((isValid) => {
      if (!isValid) {
        resolve(false)
        return
      }
      
      bcrypt.hash(newPassword, SALT_ROUNDS).then((hashedPassword) => {
        const updateStmt = db.prepare('UPDATE users SET password_hash = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?')
        updateStmt.run(hashedPassword, id)
        resolve(true)
      })
    })
  })
}
