import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Check } from 'lucide-react'
import { MEMBERSHIP_PERKS, MEMBERSHIP_PRICE_GBP } from '@/lib/membership'
import { PINK_BUTTON } from '@/lib/ui-classes'

const FEATURES = [...MEMBERSHIP_PERKS, 'Flexible monthly membership. Cancel anytime']

const FAQS = [
  {
    q: 'How do I book a session as a member?',
    a: [
      'Simply log in to your member dashboard, choose the online group session you would like to attend and select ‘Reserve My Spot’.',
      'All online group sessions are included in your membership at no additional cost.',
    ],
  },
  {
    q: 'How do I cancel my membership?',
    a: [
      'Your membership is flexible, with no minimum commitment.',
      'You can cancel at any time through your member dashboard. You will retain full access to your membership, including all associated benefits and discounts, until the end of your current paid membership period. No further payments will be taken.',
    ],
  },
]

export default function MembershipPage() {
  return (
    <div className="flex flex-col w-full bg-background pb-24">
      <section className="bg-accent/35 py-20 text-center">
        <div className="container mx-auto px-6 md:px-12 max-w-3xl space-y-4">
          <h1 className="text-5xl md:text-6xl text-primary mb-6">The Breathe Write Membership</h1>
          <p className="text-lg font-light leading-relaxed text-primary/85">
            Commit to your practice, deepen your connection to your breath and nurture your creativity.
          </p>
          <p className="text-lg font-light leading-relaxed text-primary/85">
            Enjoy unlimited live online group sessions each month, with 20% off private sessions and online courses.
          </p>
          <p className="text-lg text-primary">No minimum commitment. Cancel anytime.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-6 md:px-12 max-w-xl">
          <div className="bg-card border border-border rounded-3xl p-8 md:p-10 shadow-sm">
            <div className="text-center mb-8">
              <h2 className="text-3xl mb-4 text-primary">Monthly Membership</h2>
              <div className="flex items-end justify-center gap-2 text-primary">
                <span className="text-5xl font-light">£{MEMBERSHIP_PRICE_GBP}</span>
                <span className="text-primary/60 mb-1.5">/ month</span>
              </div>
            </div>

            <div className="space-y-4 mb-10">
              {FEATURES.map(feature => (
                <div key={feature} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-primary/85 font-light leading-relaxed">{feature}</span>
                </div>
              ))}
            </div>

            <Button asChild size="lg" className={`w-full ${PINK_BUTTON} py-6 text-base`}>
              <Link href="/book?membership=true">Become A Member</Link>
            </Button>
            <p className="text-center text-sm text-muted-foreground mt-6 font-light leading-relaxed">
              Create your account to get started. Payments are processed securely via Mollie. Manage your membership and cancel at any time through your member dashboard.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-8">
        <div className="container mx-auto px-6 md:px-12 max-w-3xl">
          <h2 className="text-4xl text-primary text-center mb-10">Membership FAQs</h2>
          <div className="space-y-6">
            {FAQS.map(f => (
              <div key={f.q} className="bg-[#E9E8E2] p-8 rounded-2xl space-y-3">
                <h3 className="font-sans text-lg font-medium text-primary">{f.q}</h3>
                {f.a.map(line => (
                  <p key={line} className="font-light text-primary/85 leading-relaxed">{line}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
