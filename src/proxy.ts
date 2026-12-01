import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Maintenance mode: everyone sees /maintenance except browsers that opened the private preview link
// (?preview=<MAINTENANCE_KEY>), which sets a cookie. Turn off by setting MAINTENANCE_MODE=off on Vercel.
const COOKIE = 'bw_preview'

export function proxy(request: NextRequest) {
  const key = process.env.MAINTENANCE_KEY
  if (process.env.MAINTENANCE_MODE === 'off' || !key) return NextResponse.next()

  const url = request.nextUrl
  const given = url.searchParams.get('preview')
  if (given && given === key) {
    url.searchParams.delete('preview')
    const res = NextResponse.redirect(url)
    res.cookies.set(COOKIE, key, { httpOnly: true, secure: true, sameSite: 'lax', maxAge: 60 * 60 * 24 * 60, path: '/' })
    return res
  }
  if (request.cookies.get(COOKIE)?.value === key) return NextResponse.next()

  if (url.pathname.startsWith('/api/')) return NextResponse.json({ error: 'Under maintenance' }, { status: 503 })
  return NextResponse.rewrite(new URL('/maintenance', request.url), { status: 503 })
}

export const config = {
  // Skip static files, the maintenance page itself, payment webhooks and system/cron endpoints.
  matcher: ['/((?!_next/|brand/|fonts/|favicon\.ico|icon\.png|apple-icon\.png|maintenance|api/webhooks|api/keep-alive|api/health|api/setup).*)'],
}
