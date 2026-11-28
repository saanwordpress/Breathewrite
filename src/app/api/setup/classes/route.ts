import { NextResponse } from 'next/server'
import { setupClassList } from '@/lib/class-setup'

// Same as the "Set up class list" button on the admin Classes page. Protected by CRON_SECRET; safe to call again.
export async function POST(request: Request) {
  const secret = process.env.CRON_SECRET
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  return NextResponse.json({ ok: true, ...(await setupClassList()) })
}
