import { Grade, Chapter, Topic, User, Simulation, Video, Podcast, Resource } from '@prisma/client'

export type GradeWithChapters = Grade & {
  chapters: Chapter[]
}

export type ChapterWithTopics = Chapter & {
  topics: Topic[]
}

export type TopicWithContent = Topic & {
  simulations: Simulation[]
  videos: Video[]
  podcasts: Podcast[]
  resources: Resource[]
}

export type UserSession = {
  user: {
    id: string
    name?: string | null
    email?: string | null
    image?: string | null
  }
}

export interface PhysicsContent {
  grades: {
    id: string
    name: string
    level: number
    description: string
    chapters: {
      id: string
      title: string
      slug: string
      description: string
      topics: {
        id: string
        title: string
        slug: string
        description: string
      }[]
    }[]
  }[]
}

export interface SimulationConfig {
  type: 'pendulum' | 'projectile' | 'wave' | 'circuit' | 'atom' | 'solar-system' | 'magnetic-field' | 'optics'
  parameters: Record<string, number>
}
