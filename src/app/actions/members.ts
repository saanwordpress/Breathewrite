'use server'

import { revalidatePath } from 'next/cache'
import { auth } from '@/auth'
import { prisma } from '@/lib/prisma'
import { cancelSubscription } from '@/lib/mollie'

// Admin only: removes a customer and everything recorded for them (bookings, passes, notifications),
// so test accounts don't count towards revenue or member numbers. Cannot be undone.
export async function deleteCustomer(userId: string): Promise<{ error?: string }> {
  const session = await auth()
  if ((session?.user as { role?: string } | undefined)?.role !== 'ADMIN') return { error: 'Not allowed.' }
  if (!prisma) return { error: 'Database not available.' }
  const user = await prisma.user.findUnique({ where: { id: userId }, select: { role: true, email: true, name: true, paymentCustomerId: true, subscriptionId: true } })
  if (!user) return { error: 'This person no longer exists.' }
  if (user.role === 'ADMIN') return { error: 'Admin accounts cannot be deleted here.' }

  // Stop any membership billing first (ignored if Mollie no longer knows the subscription, e.g. a test-mode one).
  if (user.paymentCustomerId && user.subscriptionId) {
    try { await cancelSubscription(user.paymentCustomerId, user.subscriptionId) } catch (err) { console.warn('[MEMBERS] Subscription cancel skipped:', err) }
  }

  await prisma.$transaction([
    prisma.booking.deleteMany({ where: { userId } }),
    prisma.packagePurchase.deleteMany({ where: { userId } }),
    ...(user.email ? [prisma.notification.deleteMany({ where: { message: { contains: user.email } } })] : []),
    ...(user.name ? [prisma.notification.deleteMany({ where: { message: { contains: `${user.name} ` } } })] : []),
    prisma.user.delete({ where: { id: userId } }),
  ])
  revalidatePath('/admin')
  revalidatePath('/admin/members')
  return {}
}
