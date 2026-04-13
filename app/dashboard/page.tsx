import prisma from "@/lib/prisma"
import DashboardClient from "./DashboardClient"

export default async function DashboardPage() {
  const chapters = await prisma.chapter.findMany({
    orderBy: { order: "asc" },
    include: {
      _count: {
        select: { topics: true }
      }
    }
  })

  return <DashboardClient chapters={chapters} />
}
