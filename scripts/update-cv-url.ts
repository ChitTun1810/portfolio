import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const profile = await prisma.profile.findFirst()
  if (profile) {
    await prisma.profile.update({
      where: { id: profile.id },
      data: { cv_url: '/ChitTun-CV.pdf' },
    })
    console.log('✅ cv_url updated to /ChitTun-CV.pdf')
  } else {
    console.log('❌ No profile found')
  }
  await prisma.$disconnect()
}

main()
