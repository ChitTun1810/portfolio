import { NextRequest, NextResponse } from 'next/server'
import { getIronSession } from 'iron-session'
import { cookies } from 'next/headers'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'
import { sessionOptions } from '@/lib/auth'
import { seedDatabase } from '@/lib/seed'
import type { SessionData } from '@/types'

async function requireAdmin() {
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions)
  return session.isAdmin
}

export async function GET() {
  try {
    if (!(await requireAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    await seedDatabase()
    const settings = await prisma.settings.findFirst()
    if (!settings) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    // Never expose the password hash
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { adminPasswordHash: _, ...safe } = settings
    return NextResponse.json(safe)
  } catch (err) {
    console.error('[settings GET]', err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function PUT(req: NextRequest) {
  try {
    if (!(await requireAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    const body = await req.json()
    const { currentPassword, newPassword, ...rest } = body

    const existing = await prisma.settings.findFirst()
    if (!existing) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    let updateData: Record<string, unknown> = { ...rest }

    if (newPassword) {
      if (!currentPassword) return NextResponse.json({ error: 'Current password required' }, { status: 400 })
      const valid = await bcrypt.compare(currentPassword, existing.adminPasswordHash)
      if (!valid) return NextResponse.json({ error: 'Current password is incorrect' }, { status: 400 })
      if (newPassword.length < 6) return NextResponse.json({ error: 'New password must be at least 6 characters' }, { status: 400 })
      updateData.adminPasswordHash = await bcrypt.hash(newPassword, 12)
    }

    const updated = await prisma.settings.update({ where: { id: existing.id }, data: updateData })
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { adminPasswordHash: _, ...safe } = updated
    return NextResponse.json(safe)
  } catch (err) {
    console.error('[settings PUT]', err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
