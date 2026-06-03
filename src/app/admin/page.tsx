import { getIronSession } from 'iron-session'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { sessionOptions } from '@/lib/auth'
import AdminDashboard from '@/components/admin/AdminDashboard'
import type { SessionData } from '@/types'

export const metadata = { robots: { index: false, follow: false } }

export default async function AdminPage() {
  const session = await getIronSession<SessionData>(await cookies(), sessionOptions)
  if (!session.isAdmin) redirect('/admin/login')

  return <AdminDashboard />
}
