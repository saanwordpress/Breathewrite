import { createHmac, timingSafeEqual } from 'crypto'

// Stateless reset links: <userId>.<expiry>.<signature>. The signature covers the current password hash,
// so a link stops working once it has been used (or the password changes another way). Valid for 1 hour.
const TTL_MS = 60 * 60 * 1000

function secret(): string {
  const s = process.env.AUTH_SECRET || (process.env.NODE_ENV !== 'production' ? 'breathewrite-local-dev-secret' : '')
  if (!s) throw new Error('AUTH_SECRET is not set')
  return s
}

function sign(userId: string, expires: number, passwordHash: string): string {
  return createHmac('sha256', secret()).update(`${userId}.${expires}.${passwordHash}`).digest('base64url')
}

export function createResetToken(userId: string, passwordHash: string): string {
  const expires = Date.now() + TTL_MS
  return `${userId}.${expires}.${sign(userId, expires, passwordHash)}`
}

export function parseResetToken(token: string): { userId: string; expires: number; sig: string } | null {
  const [userId, exp, sig] = token.split('.')
  const expires = Number(exp)
  if (!userId || !sig || !Number.isFinite(expires)) return null
  return { userId, expires, sig }
}

export function verifyResetToken(token: string, passwordHash: string): boolean {
  const t = parseResetToken(token)
  if (!t || t.expires < Date.now()) return false
  const expected = Buffer.from(sign(t.userId, t.expires, passwordHash))
  const actual = Buffer.from(t.sig)
  return expected.length === actual.length && timingSafeEqual(expected, actual)
}
