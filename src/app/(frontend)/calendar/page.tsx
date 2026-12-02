import { PublicCalendar } from './PublicCalendar'
import { PageHero } from '@/components/site/OfferCard'

export const dynamic = 'force-dynamic'

export default async function CalendarPage() {
  return (
    <div className="flex flex-col w-full bg-background pb-24 min-h-screen">
      <PageHero
        title="The Breathe Write Calendar"
        intro={<p>Explore all our upcoming online group sessions and in-person group events. Select a session to book. All classes are live, facilitated or guided. From short 20 min resets to longer Neurodynamic deeper journeys.</p>}
      />

      <section className="pb-12 pt-12">
        <div className="container mx-auto px-4 md:px-12 max-w-6xl">
          <PublicCalendar />
        </div>
      </section>
    </div>
  )
}
