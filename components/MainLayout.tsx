'use client'

import { useState, ReactNode } from "react"
import Navbar from "./Navbar"
import Sidebar from "./Sidebar"

interface SimpleChapter {
  id: string
  title: string
  gradeLevel: number
}

export default function MainLayout({
  children,
  chapters
}: {
  children: ReactNode
  chapters: SimpleChapter[]
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-physics-dark flex">
      <Sidebar
        chapters={chapters}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-h-screen">
        <Navbar onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1">
          {children}
        </main>
      </div>
    </div>
  )
}
