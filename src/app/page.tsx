import Link from 'next/link'
import HeroSection from '@/components/HeroSection'
import FeaturesSection from '@/components/FeaturesSection'
import GradesOverview from '@/components/GradesOverview'
import PhysicsAnimation from '@/components/PhysicsAnimation'

export default function Home() {
  return (
    <div className="relative">
      <HeroSection />
      
      <div className="relative z-10">
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-12 text-gradient-gold">
              探索物理世界
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <p className="text-lg text-gray-300 leading-relaxed">
                  一键物理是一个创新的物理学习平台，通过沉浸式3D动画、互动模拟和专业内容，
                  让您深入理解物理学的核心概念。从基础力学到量子物理，我们提供全面的课程体系。
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="/register" className="btn-primary">
                    开始学习
                  </Link>
                  <Link href="#grades" className="btn-secondary">
                    浏览课程
                  </Link>
                </div>
              </div>
              <div className="h-[400px] rounded-2xl overflow-hidden glow-gold">
                <PhysicsAnimation type="atom" />
              </div>
            </div>
          </div>
        </section>

        <FeaturesSection />
        <GradesOverview />
      </div>
    </div>
  )
}
