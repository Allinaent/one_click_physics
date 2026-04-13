import prisma from "@/lib/prisma"
import ChapterClient from "./ChapterClient"

export default async function ChapterPage({ params }: { params: { id: string } }) {
  const chapter = await prisma.chapter.findUnique({
    where: { id: params.id },
    include: {
      topics: {
        orderBy: { order: "asc" },
        include: {
          formulas: true,
        },
      },
    },
  })

  const chapters = await prisma.chapter.findMany({
    orderBy: { order: "asc" },
    select: { id: true, title: true, gradeLevel: true },
  })

  return <ChapterClient chapter={chapter} allChapters={chapters} />
}
