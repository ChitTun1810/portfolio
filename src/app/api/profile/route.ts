import { NextRequest, NextResponse } from 'next/server'
import { getIronSession } from 'iron-session'
import { cookies } from 'next/headers'
import { prisma } from '@/lib/prisma'
import { sessionOptions } from '@/lib/auth'
import { seedDatabase } from '@/lib/seed'
import type { SessionData } from '@/types'

export async function GET() {
  try {
    await seedDatabase()
    const profile = await prisma.profile.findFirst()
    return NextResponse.json(profile)
  } catch (err) {
    console.error('[profile GET]', err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function PUT(req: NextRequest) {
  try {
    const session = await getIronSession<SessionData>(await cookies(), sessionOptions)
    if (!session.isAdmin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const body = await req.json()
    const existing = await prisma.profile.findFirst()

    const profile = existing
      ? await prisma.profile.update({ where: { id: existing.id }, data: body })
      : await prisma.profile.create({ data: body })

    return NextResponse.json(profile)
  } catch (err) {
    console.error('[profile PUT]', err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
