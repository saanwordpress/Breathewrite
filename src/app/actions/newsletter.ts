'use server'

import { sendNewsletterSignup } from '@/lib/email'
import { addAdminNotification } from '@/lib/store'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export async function subscribeNewsletter(email: string): Promise<{ ok: boolean; message: string }> {
  const clean = String(email ?? '').trim().toLowerCase()
  if (!EMAIL_RE.test(clean) || clean.length > 254) return { ok: false, message: 'Please enter a valid email address.' }
  const sent = await sendNewsletterSignup(clean)
  await addAdminNotification(`Newsletter sign-up: ${clean}`).catch(() => {})
  return sent
    ? { ok: true, message: 'Thank you for subscribing. We’ll be in touch soon.' }
    : { ok: false, message: 'Something went wrong. Please try again in a moment.' }
}
