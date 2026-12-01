import { UserRound } from 'lucide-react'
import { getClassTypes } from '@/app/actions/class-types'
import type { ClassTypeInfo } from '@/lib/class-types'
import { PACKAGES } from '@/lib/packages'
import { ContraLink, PageHero, ROSALIND, SectionTitle } from '@/components/site/OfferCard'
import { BuyPackageButton } from '../packages/BuyPackageButton'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Private Classes | Breathe Write' }

// Private sessions are bought here; Rosalind then emails the customer to schedule a time.
// Text comes from the admin class list, prices from the private-session products in src/lib/packages.ts.
export default async function PrivateClassesPage({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const sp = await searchParams
  const chosen = typeof sp.buy === 'string' ? sp.buy : null
  const classes = ((await getClassTypes()) as ClassTypeInfo[]).filter(c => c.isActive && c.category === 'PRIVATE')
  const products = PACKAGES.filter(p => p.kind === 'private')
  const cards = products.map(p => ({ p, c: classes.find(c => c.slug === p.classSlug) }))

  return (
    <div className="flex w-full flex-col bg-background pb-24">
      <PageHero
        title="Private Sessions"
        intro={
          <p>
            Private and couples sessions, tailored to you. Book your class here and Rosalind will email you to schedule a time. For more information, contact{' '}
            <a href={`mailto:${ROSALIND}`} className="underline underline-offset-4">{ROSALIND}</a>
          </p>
        }
      />
      <div className="container mx-auto max-w-6xl px-6 md:px-12">
        {sp.canceled === 'true' && (
          <p className="mt-10 rounded-2xl border border-border bg-muted p-4 text-sm">Payment was cancelled and you have not been charged.</p>
        )}
        <SectionTitle icon={<UserRound className="h-5 w-5" />} title="Private Classes" />
        {/* Subgrid keeps titles, text, notes and buttons on the same lines across each row. */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
          {cards.map(({ p, c }) => (
            <div
              key={p.slug}
              id={p.slug}
              className={`row-span-4 grid grid-rows-subgrid gap-y-3 rounded-3xl border bg-card p-7 shadow-sm ${chosen === p.slug ? 'border-accent ring-2 ring-accent' : 'border-border'}`}
            >
              <h3 className="text-3xl text-primary">{(c?.name ?? p.name).replace(/\s*\|\s*/g, ' | ')}</h3>
              <p className="text-base font-light leading-relaxed text-primary/85">{c?.summary ?? p.summary}</p>
              <p className="text-sm font-light text-muted-foreground">{p.note ? <>*<ContraLink /></> : null}</p>
              <div className="self-end pt-3">
                <BuyPackageButton slug={p.slug} highlight={chosen === p.slug} label={`£${p.price}`} />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-sm font-light text-muted-foreground">
          Members and Tribe pass holders receive 20% off private sessions at checkout.
        </p>
      </div>
    </div>
  )
}
