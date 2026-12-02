import { auth } from "@/auth"
import { redirect } from "next/navigation"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Users, PoundSterling, DollarSign, Calendar as CalendarIcon, Settings, Tag } from 'lucide-react'
import { NotificationBell } from './components/NotificationFeed'
import { SetupStatus } from './components/SetupStatus'
import { prisma } from "@/lib/prisma"

const gbpFmt = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 2 })
const dateFmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Europe/London' })

type Activity = { id: string; name: string; email: string; what: string; when: Date; status: string }

// Real figures from the database. Revenue counts paid class bookings plus passes, gifts, private sessions and courses;
// monthly membership fees are billed by Mollie and shown there.
async function dashboardData() {
  if (!prisma) return { revenue: 0, members: 0, upcoming: 0, recent: [] as Activity[] }
  const now = new Date()
  const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()))
  const [bookingSum, packageSum, members, upcoming, bookings, purchases] = await Promise.all([
    prisma.booking.aggregate({ _sum: { pricePaid: true }, where: { status: 'CONFIRMED' } }),
    prisma.packagePurchase.aggregate({ _sum: { pricePaid: true } }),
    prisma.user.count({ where: { isMember: true, OR: [{ membershipExpiresAt: null }, { membershipExpiresAt: { gte: now } }] } }),
    prisma.calendarEvent.count({ where: { isPublished: true, date: { gte: today } } }),
    prisma.booking.findMany({
      orderBy: { createdAt: 'desc' }, take: 8,
      select: { id: true, createdAt: true, startTime: true, status: true, customerEmail: true, offeringSlug: true,
        user: { select: { name: true, email: true } }, calendarEvent: { select: { title: true } } },
    }),
    prisma.packagePurchase.findMany({
      orderBy: { createdAt: 'desc' }, take: 8,
      select: { id: true, createdAt: true, packageName: true, user: { select: { name: true, email: true } } },
    }),
  ])
  const recent: Activity[] = [
    ...bookings.map(b => ({
      id: b.id,
      name: b.user?.name || (b.customerEmail ?? b.user?.email ?? '').split('@')[0] || 'Guest',
      email: b.customerEmail ?? b.user?.email ?? '',
      what: `${b.calendarEvent?.title ?? b.offeringSlug} · ${dateFmt.format(b.startTime)}`,
      when: b.createdAt,
      status: b.status === 'CONFIRMED' ? 'Confirmed' : b.status === 'CANCELLED' ? 'Cancelled' : 'Pending',
    })),
    ...purchases.map(p => ({
      id: p.id,
      name: p.user?.name || (p.user?.email ?? '').split('@')[0] || 'Customer',
      email: p.user?.email ?? '',
      what: p.packageName,
      when: p.createdAt,
      status: 'Paid',
    })),
  ].sort((a, b) => b.when.getTime() - a.when.getTime()).slice(0, 8)
  return { revenue: (bookingSum._sum.pricePaid ?? 0) + (packageSum._sum.pricePaid ?? 0), members, upcoming, recent }
}

export default async function AdminDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const sp = await searchParams
  const session = await auth()
  const mustChangePassword = !!(prisma && session?.user?.id &&
    (await prisma.user.findUnique({ where: { id: session.user.id }, select: { mustChangePassword: true } }))?.mustChangePassword)
  const data = await dashboardData()
  const STATS = [
    { label: 'Total Revenue', value: gbpFmt.format(data.revenue), note: 'Classes, passes, private sessions & courses', icon: PoundSterling },
    { label: 'Active Members', value: String(data.members), note: 'Monthly membership', icon: Users },
    { label: 'Upcoming Sessions', value: String(data.upcoming), note: 'Published on the calendar', icon: CalendarIcon },
  ]

  if (!session?.user || (session.user as { role?: string }).role !== 'ADMIN') {
    redirect('/')
  }

  return (
    <div className="flex flex-col w-full bg-background min-h-screen pt-24 pb-24">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-border pb-8 mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-heading mb-2">Admin Dashboard</h1>
            <p className="text-foreground/70 font-light">
              Manage your bookings, memberships, and website settings.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button asChild variant="outline" className="rounded-full border-border">
              <Link href="/admin/settings">Settings</Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full border-border">
              <Link href="/admin/pricing">Manage Classes</Link>
            </Button>
            <Button asChild className="rounded-full">
              <Link href="/admin/schedule">Manage Schedule</Link>
            </Button>
            <NotificationBell />
          </div>
        </div>

        {mustChangePassword && (
          <div className="mb-8 rounded-2xl border border-accent bg-accent/10 p-4 text-sm flex items-center justify-between gap-4">
            <span>You&rsquo;re using a temporary password. Please change it.</span>
            <Button asChild size="sm" className="rounded-full"><Link href="/admin/settings">Change password</Link></Button>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon
            return (
              <div key={idx} className="bg-card border border-border p-6 rounded-3xl flex items-center gap-6">
                <div className="w-12 h-12 rounded-full bg-primary/5 text-primary flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-light text-muted-foreground mb-1">{stat.label}</p>
                  <p className="text-3xl font-medium">{stat.value}</p>
                  <p className="mt-1 text-xs font-light text-muted-foreground">{stat.note}</p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-heading">Recent Bookings &amp; Purchases</h2>
              <Link href="/admin/members" className="text-sm text-secondary underline underline-offset-4">View members</Link>
            </div>
            <div className="bg-card border border-border rounded-3xl overflow-hidden">
              <table className="w-full text-left text-sm font-light">
                <thead className="bg-muted/50 border-b border-border text-muted-foreground">
                  <tr>
                    <th className="px-6 py-4 font-medium">Customer</th>
                    <th className="px-6 py-4 font-medium">Booked</th>
                    <th className="px-6 py-4 font-medium">Date</th>
                    <th className="px-6 py-4 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {data.recent.length === 0 && (
                    <tr><td colSpan={4} className="px-6 py-8 text-center text-muted-foreground">No bookings or purchases yet.</td></tr>
                  )}
                  {data.recent.map(r => (
                    <tr key={r.id} className="hover:bg-muted/20 transition-colors">
                      <td className="px-6 py-4">{r.name}<br/><span className="text-xs text-muted-foreground">{r.email}</span></td>
                      <td className="px-6 py-4 font-medium">{r.what}</td>
                      <td className="px-6 py-4">{dateFmt.format(r.when)}</td>
                      <td className="px-6 py-4"><span className={`px-3 py-1 rounded-full text-xs ${r.status === 'Cancelled' ? 'bg-muted text-muted-foreground' : 'bg-primary/10 text-primary'}`}>{r.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-8">
             <SetupStatus />
             <h2 className="text-2xl font-heading">Quick Actions</h2>
             <div className="bg-card border border-border rounded-3xl p-6 space-y-4">
               <Link href="/admin/members" className="flex items-center gap-4 p-4 rounded-2xl hover:bg-muted/50 transition-colors">
                 <Users className="w-5 h-5 text-muted-foreground" />
                 <span>Manage Members</span>
               </Link>
               <Link href="/admin/schedule" className="flex items-center gap-4 p-4 rounded-2xl hover:bg-muted/50 transition-colors">
                 <CalendarIcon className="w-5 h-5 text-muted-foreground" />
                 <span>Manage Schedule</span>
               </Link>
               <Link href="/admin/pricing" className="flex items-center gap-4 p-4 rounded-2xl hover:bg-muted/50 transition-colors">
                 <Tag className="w-5 h-5 text-muted-foreground" />
                 <span>Classes &amp; Pricing</span>
               </Link>
               <Link href="/admin/settings" className="flex items-center gap-4 p-4 rounded-2xl hover:bg-muted/50 transition-colors">
                 <Settings className="w-5 h-5 text-muted-foreground" />
                 <span>Settings &amp; Password</span>
               </Link>
               <a href="https://my.mollie.com/dashboard" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 rounded-2xl hover:bg-muted/50 transition-colors">
                 <DollarSign className="w-5 h-5 text-muted-foreground" />
                 <span>Mollie Dashboard</span>
               </a>
             </div>
             
          </div>
        </div>
      </div>
    </div>
  )
}
