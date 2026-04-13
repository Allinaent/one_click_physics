'use client'

import Link from 'next/link'
import { useAppStore } from '@/lib/store'
import { Menu, X, User, LogOut, BookOpen } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const { user, isAuthenticated, toggleSidebar, logout, setUser } = useAppStore()
  const [showUserMenu, setShowUserMenu] = useState(false)

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch('/api/auth/me')
        if (res.ok) {
          const data = await res.json()
          setUser(data.user)
        }
      } catch {
        // Not authenticated
      }
    }
    checkAuth()
  }, [setUser])

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    logout()
    setShowUserMenu(false)
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-16 bg-physics-darker/95 backdrop-blur-md border-b border-gold-500/20">
      <div className="h-full px-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={toggleSidebar}
            className="p-2 rounded-lg hover:bg-physics-gray transition-colors"
          >
            <Menu className="w-6 h-6 text-gold-400" />
          </button>
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-gold flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-physics-dark" />
            </div>
            <span className="text-xl font-display font-bold text-gradient-gold">
              一键物理
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-4">
          {isAuthenticated && user ? (
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-physics-gray transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-gold flex items-center justify-center">
                  <User className="w-5 h-5 text-physics-dark" />
                </div>
                <span className="text-white font-medium">{user.username}</span>
              </button>

              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-48 py-2 bg-physics-gray rounded-lg border border-gold-500/20 shadow-xl">
                  <Link
                    href="/account"
                    className="flex items-center gap-2 px-4 py-2 text-white hover:bg-physics-light-gray transition-colors"
                    onClick={() => setShowUserMenu(false)}
                  >
                    <User className="w-4 h-4" />
                    账户管理
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-4 py-2 text-white hover:bg-physics-light-gray transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    退出登录
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="px-4 py-2 text-gold-400 hover:text-gold-300 transition-colors"
              >
                登录
              </Link>
              <Link
                href="/register"
                className="btn-primary text-sm"
              >
                注册
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
