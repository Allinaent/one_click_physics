import prisma from "@/lib/prisma"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import ProfileClient from "./ProfileClient"
import { redirect } from "next/navigation"

export default async function ProfilePage() {
  const session = await getServerSession(authOptions)

  if (!session?.user?.email) {
    redirect("/login")
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  })

  const chapters = await prisma.chapter.findMany({
    orderBy: { order: "asc" },
  })

  return <ProfileClient user={user} allChapters={chapters} />
}
