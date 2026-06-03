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
    const projects = await prisma.project.findMany({ orderBy: { order: 'asc' } })
    return NextResponse.json(projects)
  } catch (err) {
    console.error('[projects GET]', err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getIronSession<SessionData>(await cookies(), sessionOptions)
    if (!session.isAdmin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const body = await req.json()
    const count = await prisma.project.count()
    const project = await prisma.project.create({ data: { ...body, order: count + 1 } })
    return NextResponse.json(project, { status: 201 })
  } catch (err) {
    console.error('[projects POST]', err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
