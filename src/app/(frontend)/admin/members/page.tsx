import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowLeft } from 'lucide-react'
import { prisma } from "@/lib/prisma"
import { getPackage } from "@/lib/packages"
import { MembersTable, type MemberRow } from "./MembersTable"

export const dynamic = "force-dynamic"

const dateFmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Europe/London' })

// Everyone who has an account or has booked/bought something, newest first.
async function loadMembers(): Promise<MemberRow[]> {
  if (!prisma) return []
  const now = new Date()
  const users = await prisma.user.findMany({
    where: { role: 'CUSTOMER' },
    orderBy: { createdAt: 'desc' },
    select: {
      id: true, name: true, email: true, passwordHash: true, isMember: true, membershipExpiresAt: true, subscriptionId: true, createdAt: true,
      bookings: { where: { status: 'CONFIRMED' }, select: { pricePaid: true } },
      packages: { select: { packageSlug: true, packageName: true, pricePaid: true, validUntil: true } },
    },
  })
  return users.map(u => {
    const memberActive = u.isMember && (!u.membershipExpiresAt || u.membershipExpiresAt >= now)
    const endingOn = memberActive && !u.subscriptionId && u.membershipExpiresAt ? dateFmt.format(u.membershipExpiresAt) : null
    const passes = u.packages.filter(p => p.validUntil >= now && !getPackage(p.packageSlug)?.kind).map(p => p.packageName)
    const spent = u.bookings.reduce((s, b) => s + b.pricePaid, 0) + u.packages.reduce((s, p) => s + p.pricePaid, 0)
    return {
      id: u.id,
      name: u.name || (u.email ?? '').split('@')[0] || 'Customer',
      email: u.email ?? '',
      account: !!u.passwordHash,
      status: memberActive ? (endingOn ? `Member until ${endingOn}` : 'Member') : passes.length ? 'Pass holder' : u.passwordHash ? 'Registered' : 'Guest',
      active: memberActive || passes.length > 0,
      plan: [memberActive ? 'Monthly membership' : null, ...passes].filter(Boolean).join(', ') || 'None',
      bookings: u.bookings.length,
      spent,
      joined: dateFmt.format(u.createdAt),
    }
  })
}

export default async function ManageMembersPage() {
  const session = await auth()
  if (!session?.user || (session.user as { role?: string }).role !== 'ADMIN') {
    redirect('/')
  }
  const members = await loadMembers()

  return (
    <div className="flex flex-col w-full bg-background min-h-screen pt-24 pb-24">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <div className="mb-8">
          <Button asChild variant="ghost" className="mb-4 -ml-4 text-muted-foreground hover:text-foreground">
            <Link href="/admin">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Link>
          </Button>
          <h1 className="text-4xl font-heading mb-2">Manage Members</h1>
          <p className="text-foreground/70 font-light">
            Everyone who has created an account or booked a class: {members.length} in total, {members.filter(m => m.status.startsWith('Member')).length} active members.
          </p>
        </div>
        <MembersTable members={members} />
      </div>
    </div>
  )
}
