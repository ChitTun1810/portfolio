import { NextRequest, NextResponse } from 'next/server'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import { existsSync } from 'fs'
import { prisma } from '@/lib/prisma'

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const file = formData.get('cv') as File | null

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    if (file.type !== 'application/pdf') {
      return NextResponse.json({ error: 'Only PDF files are allowed' }, { status: 400 })
    }

    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json({ error: 'File size must be under 10 MB' }, { status: 400 })
    }

    // Save to public/
    const publicDir = join(process.cwd(), 'public')
    if (!existsSync(publicDir)) await mkdir(publicDir, { recursive: true })

    const filename = 'ChitTun-CV.pdf'
    const filepath = join(publicDir, filename)
    const buffer = Buffer.from(await file.arrayBuffer())
    await writeFile(filepath, buffer)

    const cvUrl = `/${filename}`

    // Update profile cv_url in DB
    const profile = await prisma.profile.findFirst()
    if (profile) {
      await prisma.profile.update({ where: { id: profile.id }, data: { cv_url: cvUrl } })
    }

    return NextResponse.json({ url: cvUrl, name: filename, size: file.size })
  } catch (err) {
    console.error('[upload/cv] Error:', err)
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 })
  }
}
