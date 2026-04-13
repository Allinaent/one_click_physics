'use client'

import { useEffect } from 'react'
import { useAppStore } from '@/lib/store'
import Sidebar from '@/components/Sidebar'
import Navbar from '@/components/Navbar'
import ParticleBackground from '@/components/ParticleBackground'

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { sidebarOpen } = useAppStore()

  return (
    <div className="min-h-screen relative">
      <ParticleBackground />
      <Navbar />
      <div className="flex pt-16">
        <Sidebar />
        <main 
          className={`flex-1 transition-all duration-300 ${
            sidebarOpen ? 'ml-64' : 'ml-0'
          }`}
        >
          <div className="p-6 md:p-8 lg:p-10">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
