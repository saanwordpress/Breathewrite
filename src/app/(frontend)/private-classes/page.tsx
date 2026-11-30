import { getClassTypes } from '@/app/actions/class-types'
import type { ClassTypeInfo } from '@/lib/class-types'
import { OfferCard, PageHero, ROSALIND, mailto } from '@/components/site/OfferCard'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Private Classes | Breathe Write' }

// Private sessions are arranged by email (no online booking or prices here); the list comes from the admin class list.
export default async function PrivateClassesPage() {
  const classes = ((await getClassTypes()) as ClassTypeInfo[]).filter(c => c.isActive && c.category === 'PRIVATE')
  return (
    <div className="flex w-full flex-col bg-background pb-24">
      <PageHero
        title="Private Sessions"
        intro={<p>One-to-one and couples sessions, tailored to you. To book or for more information, email Rosalind at <a href={`mailto:${ROSALIND}`} className="underline underline-offset-4">{ROSALIND}</a>.</p>}
      />
      <div className="container mx-auto mt-16 max-w-6xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {classes.map(c => (
            <OfferCard
              key={c.id}
              title={c.name.replace(/\s*\|\s*/g, ' | ')}
              lines={c.summary ? [c.summary] : []}
              note={c.slug?.includes('neurodynamic') ? 'Contraindications apply' : undefined}
              cta="Enquire with Rosalind"
              href={mailto(`Private session enquiry: ${c.name}`)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
