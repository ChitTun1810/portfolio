import { NextRequest, NextResponse } from 'next/server'
import { getIronSession } from 'iron-session'
import { cookies } from 'next/headers'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'
import { sessionOptions } from '@/lib/auth'
import { seedDatabase } from '@/lib/seed'
import type { SessionData } from '@/types'

export async function POST(req: NextRequest) {
  try {
    await seedDatabase()
    const { password } = await req.json()

    const settings = await prisma.settings.findFirst()
    if (!settings) {
      return NextResponse.json({ error: 'Settings not found' }, { status: 500 })
    }

    const valid = await bcrypt.compare(password, settings.adminPasswordHash)
    if (!valid) {
      return NextResponse.json({ error: 'Invalid password' }, { status: 401 })
    }

    const session = await getIronSession<SessionData>(await cookies(), sessionOptions)
    session.isAdmin = true
    await session.save()

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('[auth]', err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function DELETE() {
  try {
    const session = await getIronSession<SessionData>(await cookies(), sessionOptions)
    session.destroy()
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
