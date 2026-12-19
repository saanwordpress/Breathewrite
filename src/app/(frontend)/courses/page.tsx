import Image from 'next/image'
import { PACKAGES, currentPrice } from '@/lib/packages'
import { countPurchases } from '@/lib/package-store'
import { PageHero, ROSALIND } from '@/components/site/OfferCard'
import { BuyPackageButton } from '../packages/BuyPackageButton'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Courses | Breathe Write' }

export default async function CoursesPage({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const sp = await searchParams
  const course = PACKAGES.find(p => p.kind === 'course')!
  const sold = await countPurchases(course.slug)
  const full = !!course.capacity && sold >= course.capacity
  const price = currentPrice(course)
  const earlyBird = !!course.earlyBird && price === course.earlyBird.price
  const contact = <a href={`mailto:${ROSALIND}`} className="underline underline-offset-4">{ROSALIND}</a>

  return (
    <div className="flex w-full flex-col bg-background pb-24">
      <PageHero
        title="Courses"
        intro={
          <p>Throughout the year, we offer a range of online courses exploring creativity and writing through breathwork. Discover what&rsquo;s coming up below. For further information, please contact Rosalind at {contact}</p>
        }
      />
      <div className="container mx-auto mt-16 flex max-w-6xl flex-col items-center px-6 md:px-12">
        {sp.canceled === 'true' && (
          <p className="mb-8 rounded-2xl border border-border bg-muted p-4 text-sm">Payment was cancelled and you have not been charged.</p>
        )}
        <Image
          src="/brand/heartistry-flyer-2027.jpg"
          alt="Heartistry: Breathe, Flow, Create. An 8-week online creative pilgrimage. Next course starting 21.01.27, £195, early bird £155 until midnight on 26 December 2026, 15 spaces available."
          width={900}
          height={1414}
          className="h-auto w-full max-w-md rounded-3xl shadow-sm"
          priority
        />
        <div className="mt-8 flex w-full max-w-md flex-col rounded-3xl border border-border bg-card p-7 text-center shadow-sm">
          <h3 className="text-3xl text-primary">Heartistry online:<br />Breathe, Flow, Create</h3>
          <div className="mt-3 space-y-2 text-base font-light leading-relaxed text-primary/85">
            <p>An 8 week online creative pilgrimage incorporating breathwork, meditation and creative activation exercises.</p>
            <p>Next Course Start Date 21.01.27</p>
            {earlyBird ? (
              <p>
                <span className="text-primary">Early Bird: £{course.earlyBird!.price}</span> until midnight on 26 December 2026
                <span className="block text-sm text-muted-foreground">then £{course.price}</span>
              </p>
            ) : (
              <p>£{course.price}</p>
            )}
            <p>{course.capacity} places only</p>
          </div>
          <div className="mt-6">
            {full ? (
              <p className="rounded-full border border-border py-3 text-sm text-muted-foreground">Fully booked</p>
            ) : (
              <BuyPackageButton slug={course.slug} highlight={sp.buy === course.slug} label={earlyBird ? `Book now £${price} (Early Bird)` : `Book now £${price}`} />
            )}
          </div>
        </div>
        <p className="mt-10 max-w-2xl text-center text-base font-light text-primary/85">
          Contact Rosalind on {contact} for more information and course dates. Possible to buy as a gift!
        </p>
      </div>
    </div>
  )
}
