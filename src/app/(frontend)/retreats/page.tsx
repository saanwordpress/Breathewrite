import { OfferCard, PageHero, ROSALIND, mailto } from '@/components/site/OfferCard'

export const metadata = { title: 'Retreats | Breathe Write' }

export default function RetreatsPage() {
  return (
    <div className="flex w-full flex-col bg-background pb-24">
      <PageHero title="Retreats" />
      <div className="container mx-auto mt-16 max-w-6xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <OfferCard
            title="Breathe Write Retreat"
            lines={['17- 24 April, 2027', 'Menorca', 'Details coming soon']}
            cta="Contact Rosalind"
            href={mailto('Breathe Write Retreat, Menorca 2027')}
          />
        </div>
        <p className="mt-10 max-w-2xl text-base font-light text-primary/85">
          Contact Rosalind on <a href={`mailto:${ROSALIND}`} className="underline underline-offset-4">{ROSALIND}</a> for more information.
        </p>
      </div>
    </div>
  )
}
