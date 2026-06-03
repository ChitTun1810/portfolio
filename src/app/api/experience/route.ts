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
    const experience = await prisma.experience.findMany({ orderBy: { order: 'asc' } })
    return NextResponse.json(experience)
  } catch (err) {
    console.error('[experience GET]', err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getIronSession<SessionData>(await cookies(), sessionOptions)
    if (!session.isAdmin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const body = await req.json()
    const count = await prisma.experience.count()
    const entry = await prisma.experience.create({ data: { ...body, order: count + 1 } })
    return NextResponse.json(entry, { status: 201 })
  } catch (err) {
    console.error('[experience POST]', err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
