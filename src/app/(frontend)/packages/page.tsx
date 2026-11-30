import Link from 'next/link'
import { AlertCircle, Gift, Infinity as InfinityIcon, Sparkles, Wind } from 'lucide-react'
import { auth } from '@/auth'
import { listActivePackages } from '@/lib/package-store'
import { PACKAGES, type PackageDef } from '@/lib/packages'
import { formatLongDate } from '@/lib/time'
import { BuyPackageButton } from './BuyPackageButton'

export const dynamic = 'force-dynamic'

export const metadata = { title: 'Passes & Gifts | Breathe Write' }

function PassCard({ p, highlight, verb }: { p: PackageDef; highlight: boolean; verb: string }) {
  return (
    <div
      id={p.slug}
      className={`flex h-full flex-col rounded-3xl border bg-card p-7 shadow-sm ${highlight ? 'border-accent ring-2 ring-accent' : 'border-border'}`}
    >
      <h3 className="text-3xl text-primary">{p.name}</h3>
      <p className="mt-3 min-h-[3.25rem] text-base font-light leading-relaxed text-primary/85">{p.summary}</p>
      <p className="mt-2 min-h-[1.5rem] text-sm font-light text-muted-foreground">
        {p.note ? <>*{p.note}</> : null}
      </p>
      <div className="mt-auto pt-6">
        <BuyPackageButton slug={p.slug} highlight={highlight} label={`${verb} ${p.name} £${p.price}`} />
      </div>
    </div>
  )
}

function SectionTitle({ icon, title, intro }: { icon: React.ReactNode; title: string; intro?: string }) {
  return (
    <div className="mb-8 mt-16">
      <h2 className="flex items-center gap-3 text-4xl text-primary">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/50 text-primary">{icon}</span>
        {title}
      </h2>
      {intro && <p className="mt-3 max-w-2xl text-base font-light text-primary/80">{intro}</p>}
    </div>
  )
}

export default async function PackagesPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const sp = await searchParams
  const session = await auth()
  const role = (session?.user as { role?: string } | undefined)?.role
  const loggedIn = !!session?.user?.id && role !== 'ADMIN'
  const active = loggedIn ? await listActivePackages(session!.user!.id!) : []
  const chosen = typeof sp.buy === 'string' ? sp.buy : null

  const passes = PACKAGES.filter(p => p.credits !== null && !p.isGift)
  const unlimited = PACKAGES.filter(p => p.credits === null)
  const gifts = PACKAGES.filter(p => p.isGift)

  return (
    <div className="flex w-full flex-col bg-background pb-24">
      <section className="bg-accent/35 py-20 text-center">
        <div className="container mx-auto max-w-3xl px-6 md:px-12">
          <h1 className="mb-6 text-5xl text-primary md:text-6xl">Breathe Write Passes</h1>
          <p className="text-lg font-light leading-relaxed text-primary/85">
            Enjoy savings on a series of group sessions and book directly through the calendar. Simply log in to your account and your package will be applied automatically when you book.
          </p>
        </div>
      </section>

      <div className="container mx-auto max-w-6xl px-6 md:px-12">
        {sp.canceled === 'true' && (
          <div className="mt-10 flex items-start gap-3 rounded-2xl border border-border bg-muted/30 p-4 text-sm">
            <AlertCircle className="h-5 w-5 shrink-0 text-muted-foreground" />
            <span>Payment was cancelled and you have not been charged.</span>
          </div>
        )}

        {active.length > 0 && (
          <div className="mt-10 space-y-2 rounded-3xl border border-[#5B8260]/40 bg-[#5B8260]/10 p-6">
            <h2 className="flex items-center gap-2 font-sans text-base font-medium"><Sparkles className="h-5 w-5 text-[#5B8260]" /> Your active passes</h2>
            {active.map(a => (
              <p key={a.id} className="text-sm font-light">
                <strong className="font-medium">{a.name}</strong>:{' '}
                {a.remaining === null ? 'unlimited online group sessions' : `${a.remaining} of ${a.credits} sessions left`}, valid until {formatLongDate(a.validUntil.toISOString().slice(0, 10))}.
              </p>
            ))}
            <p className="text-sm font-light"><Link href="/calendar" className="underline underline-offset-4">Book a session on the calendar</Link></p>
          </div>
        )}

        {!loggedIn && (
          <p className="mt-10 text-center text-sm font-light text-muted-foreground">
            Passes are linked to your account. <Link href="/signup?callbackUrl=%2Fpackages" className="underline underline-offset-4">Create an account</Link> or{' '}
            <Link href="/login?callbackUrl=%2Fpackages" className="underline underline-offset-4">log in</Link> before buying.
          </p>
        )}

        <SectionTitle icon={<Wind className="h-5 w-5" />} title="Breathwork Passes" />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {passes.map(p => <PassCard key={p.slug} p={p} highlight={chosen === p.slug} verb="Book" />)}
        </div>

        <SectionTitle icon={<InfinityIcon className="h-5 w-5" />} title="Unlimited Passes" />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {unlimited.map(p => <PassCard key={p.slug} p={p} highlight={chosen === p.slug} verb="Book" />)}
        </div>

        <div id="gifts" className="scroll-mt-28" />
        <SectionTitle
          icon={<Gift className="h-5 w-5" />}
          title="Gifts"
          intro="Private sessions to give, or to treat yourself. After purchase, email Rosalind at rosalind@breathewrite.co.uk to arrange the sessions."
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {gifts.map(p => <PassCard key={p.slug} p={p} highlight={chosen === p.slug} verb="Buy" />)}
        </div>

        <div className="mt-20 max-w-3xl space-y-6 rounded-3xl bg-[#E9E8E2] p-8 md:p-10">
          <h2 className="text-4xl text-primary">How Your Pass Works</h2>
          <div>
            <h3 className="mb-1 font-sans text-base font-medium text-primary">Booking your sessions</h3>
            <p className="text-base font-light leading-relaxed text-primary/85">
              Log in to your account and purchase your chosen pass. When you book an eligible session through the calendar, it will automatically be deducted from your pass with nothing further to pay.
            </p>
          </div>
          <div>
            <h3 className="mb-1 font-sans text-base font-medium text-primary">Pass validity</h3>
            <p className="text-base font-light leading-relaxed text-primary/85">
              Your pass is valid from the date of purchase. All sessions must be used within three months.
            </p>
          </div>
          <div>
            <h3 className="mb-1 font-sans text-base font-medium text-primary">What&rsquo;s included</h3>
            <p className="text-base font-light leading-relaxed text-primary/85">
              Each pass covers the session types specified in your chosen pass. Unlimited passes include all live online group sessions, with 20% off private sessions.
            </p>
          </div>
          <p className="text-sm font-light text-muted-foreground">*Medical Contraindications apply</p>
        </div>
      </div>
    </div>
  )
}
