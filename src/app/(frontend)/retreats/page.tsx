import { OfferCard, PageHero, ROSALIND, mailto } from '@/components/site/OfferCard'

export const metadata = { title: 'Retreats | Breathe Write' }

export default function RetreatsPage() {
  const contact = <a href={`mailto:${ROSALIND}`} className="underline underline-offset-4">{ROSALIND}</a>
  return (
    <div className="flex w-full flex-col bg-background pb-24">
      <PageHero
        title="Retreats"
        intro={
          <>
            <p>
              Our writers&rsquo; retreats bring together breathwork, walking, stillness and storytelling. Come away to a beautiful place, immerse yourself in your writing, reconnect with your creative voice and explore new physical and imaginative landscapes.
            </p>
            <p>Stay tuned for news about our inaugural 2027 retreat. For further information, please contact Rosalind at {contact}.</p>
          </>
        }
      />
      <div className="container mx-auto mt-16 flex max-w-6xl flex-col items-center px-6 md:px-12">
        <div className="w-full max-w-md">
          <OfferCard
            title="Breathe Write Retreat"
            lines={['17- 24 April, 2027', 'Menorca', 'Details coming soon']}
            cta="Contact Rosalind"
            href={mailto('Breathe Write Retreat, Menorca 2027')}
          />
        </div>
        <p className="mt-10 max-w-2xl text-center text-base font-light text-primary/85">
          Contact Rosalind on {contact} for more information.
        </p>
      </div>
    </div>
  )
}
