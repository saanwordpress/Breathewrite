import { OfferCard, PageHero, ROSALIND, mailto } from '@/components/site/OfferCard'

export const metadata = { title: 'Courses | Breathe Write' }

export default function CoursesPage() {
  return (
    <div className="flex w-full flex-col bg-background pb-24">
      <PageHero title="Courses" />
      <div className="container mx-auto mt-16 max-w-6xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <OfferCard
            title="Heartistry online: Breathe. Flow. Create"
            lines={[
              'An 8 week online creative pilgrimage incorporating breathwork, meditation and creative activation exercises.',
              '£275 - 12 places only',
              'Next Course Start Date 07.01.27',
            ]}
            cta="Contact Rosalind"
            href={mailto('Heartistry online course')}
          />
        </div>
        <p className="mt-10 max-w-2xl text-base font-light text-primary/85">
          Contact Rosalind on <a href={`mailto:${ROSALIND}`} className="underline underline-offset-4">{ROSALIND}</a> for more information and course dates. Possible to buy as a gift!
        </p>
      </div>
    </div>
  )
}
