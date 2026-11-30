import { PublicCalendar } from './PublicCalendar'

export const dynamic = 'force-dynamic'

export default async function CalendarPage() {
  return (
    <div className="flex flex-col w-full bg-background pt-4 pb-24 min-h-screen">
      <section className="py-16 md:py-24 text-center">
        <div className="container mx-auto px-6 md:px-12 max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-heading mb-6 text-primary">The Breathe Write Calendar</h1>
          <p className="text-lg font-light text-primary/85 max-w-2xl mx-auto">
            Explore all our upcoming online group sessions and in-person group events. Select a session to book.
          </p>
        </div>
      </section>

      <section className="pb-12">
        <div className="container mx-auto px-4 md:px-12 max-w-6xl">
          <PublicCalendar />
        </div>
      </section>
    </div>
  )
}
