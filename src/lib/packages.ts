// Class packages sold on /packages. Pure data + rules, safe to import from client components.
// Packages point at classes in the admin class list by slug (see src/lib/class-types.ts), not by title.

export type PackageDef = {
  slug: string // stored on purchases: never rename
  name: string
  summary: string
  price: number
  validMonths: number
  credits: number | null // null = unlimited online group classes (a pass)
  classSlugs?: string[] // which classes the credits can be used for
  privateDiscount?: number // e.g. 0.2 = 20% off private sessions while valid
  note?: string
  isGift?: boolean // private-session gifts: sessions are arranged with Rosalind by email
  kind?: 'private' | 'course' // sold on /private-classes or /courses instead of /packages
  capacity?: number // stop selling after this many purchases (courses)
  earlyBird?: { price: number; until: string } // lower price until this moment (ISO time); then `price` applies
  classSlug?: string // the admin class a private session is for
}

const CONTRA = 'Contraindications apply'

export const PACKAGES: PackageDef[] = [
  // Breathwork passes (group sessions)
  { slug: 'origen', name: 'Origen', summary: '3 x 60 min Breathe & Flow sessions', price: 40, validMonths: 3, credits: 3, classSlugs: ['breathe-flow'] },
  { slug: 'chrysalis', name: 'Chrysalis', summary: '3 x 120 min Neurodynamic sessions', price: 65, validMonths: 3, credits: 3, classSlugs: ['neurodynamic'], note: CONTRA },
  { slug: 'quill', name: 'Scribe', summary: '3 x 120 min Breathe & Write sessions', price: 65, validMonths: 3, credits: 3, classSlugs: ['breathe-write'] },
  { slug: 'revive', name: 'Rise', summary: '5 x 60 min Breathe & Flow sessions', price: 65, validMonths: 3, credits: 5, classSlugs: ['breathe-flow'] },
  { slug: 'imago', name: 'Imago', summary: '5 x 120 min Neurodynamic sessions', price: 115, validMonths: 3, credits: 5, classSlugs: ['neurodynamic'], note: CONTRA },
  // Unlimited passes
  { slug: 'tribe', name: 'Tribe', summary: 'Unlimited group online sessions & 20% off private sessions', price: 85, validMonths: 1, credits: null, privateDiscount: 0.2, note: CONTRA },
  { slug: 'tribe-gold', name: 'Tribe Gold', summary: 'Unlimited group online sessions & 20% off private sessions', price: 230, validMonths: 3, credits: null, privateDiscount: 0.2, note: CONTRA },
  // Gifts (private sessions)
  { slug: 'gift-breathe-scribe', name: 'Breathe & Scribe Gift', summary: '3 x Private Breathe & Scribe Sessions', price: 300, validMonths: 3, credits: 3, classSlugs: ['private-breathe-scribe'], isGift: true },
  { slug: 'gift-breathe-flow', name: 'Breathe & Flow Gift', summary: '3 x Private Breathe & Flow Sessions', price: 180, validMonths: 3, credits: 3, classSlugs: ['private-breathe-flow'], isGift: true },
  { slug: 'gift-neurodynamic', name: 'Neurodynamic Gift', summary: '3 x Private Neurodynamic Breathwork Sessions', price: 300, validMonths: 3, credits: 3, classSlugs: ['private-neurodynamic'], note: CONTRA, isGift: true },
  { slug: 'the-ceo', name: 'The CEO', summary: '5 x Private 20 min Breathe & Go Sessions', price: 150, validMonths: 3, credits: 5, classSlugs: ['private-ceo'], isGift: true },
  // Private sessions (one session each; Rosalind emails to schedule a time)
  { slug: 'private-breathe-flow-1', name: 'Private 1:1 | 90 mins | Breathe & Flow', summary: '1 x Private 90 min Breathe & Flow session', price: 75, validMonths: 3, credits: 1, classSlug: 'private-breathe-flow', kind: 'private' },
  { slug: 'private-neurodynamic-1', name: 'Private 1:1 | 120 mins | Neurodynamic Breathwork', summary: '1 x Private 120 min Neurodynamic Breathwork session', price: 125, validMonths: 3, credits: 1, classSlug: 'private-neurodynamic', note: CONTRA, kind: 'private' },
  { slug: 'private-breathe-scribe-1', name: 'Private 1:1 | 120 mins | Breathe & Scribe', summary: '1 x Private 120 min Breathe & Scribe session', price: 125, validMonths: 3, credits: 1, classSlug: 'private-breathe-scribe', kind: 'private' },
  { slug: 'private-ceo-1', name: 'Private 1:1 | 20 mins | The CEO', summary: '1 x Private 20 min CEO session', price: 35, validMonths: 3, credits: 1, classSlug: 'private-ceo', kind: 'private' },
  { slug: 'couples-breathe-flow-1', name: 'Couples | 90 mins | Breathe & Flow', summary: '1 x Couples 90 min Breathe & Flow session', price: 95, validMonths: 3, credits: 1, classSlug: 'couples-breathe-flow', kind: 'private' },
  // Courses
  { slug: 'heartistry-2027-01', name: 'Heartistry online: Breathe. Flow. Create', summary: '8 week online course starting 21 January 2027', price: 195, earlyBird: { price: 155, until: '2026-12-27T00:00:00Z' }, validMonths: 4, credits: null, kind: 'course', capacity: 15 },
]

export const CONTRAINDICATIONS_URL = 'https://breathewrite.co.uk/contraindications/'

// Where each kind of purchase is sold (used for cancel/return links).
export function packagePagePath(p: PackageDef): string {
  return p.kind === 'private' ? '/private-classes' : p.kind === 'course' ? '/courses' : '/packages'
}

export function getPackage(slug: string): PackageDef | undefined {
  return PACKAGES.find(p => p.slug === slug)
}

// classSlug/category come from the class picked in the admin class list; custom one-off classes have neither.
export type ClassInfo = {
  title: string
  startTime: string
  endTime: string
  deliveryMode?: string | null
  classSlug?: string | null
  category?: string | null
}

// Builds ClassInfo from a calendar event (database events carry classSlug/category; local JSON ones don't).
export function classInfoOf(e: { title: string; startTime: string; endTime: string; deliveryMode?: string | null; classSlug?: string | null; category?: string | null }): ClassInfo {
  return { title: e.title, startTime: e.startTime, endTime: e.endTime, deliveryMode: e.deliveryMode, classSlug: e.classSlug ?? null, category: e.category ?? null }
}

// Private sessions are never covered by unlimited passes or the membership; members get a discount instead.
export function isPrivateClass(c: Pick<ClassInfo, 'title' | 'category'>): boolean {
  if (c.category) return c.category === 'PRIVATE'
  const t = c.title.toLowerCase()
  return t.includes('private') || t.includes('couples')
}

export function isOnlineGroupClass(c: ClassInfo): boolean {
  return c.deliveryMode !== 'IN_PERSON' && !isPrivateClass(c)
}

export function packageCoversClass(p: PackageDef, c: ClassInfo): boolean {
  if (p.kind) return false // private sessions and courses are arranged with Rosalind, not booked on the calendar
  if (p.credits === null) return isOnlineGroupClass(c)
  return !!c.classSlug && !!p.classSlugs?.includes(c.classSlug)
}

// Valid for N months: bought 1 Dec -> classes up to 28 Feb (end of day UK time is close enough at 23:59 UTC).
export function packageValidUntil(purchasedAt: Date, months: number): Date {
  const y = purchasedAt.getUTCFullYear()
  const m = purchasedAt.getUTCMonth() + months
  const lastDayOfTarget = new Date(Date.UTC(y, m + 1, 0)).getUTCDate()
  const day = Math.min(purchasedAt.getUTCDate(), lastDayOfTarget)
  return new Date(Date.UTC(y, m, day - 1, 23, 59, 59))
}

// Price right now: the early bird price until its end time, otherwise the normal price.
export function currentPrice(pkg: PackageDef, now = new Date()): number {
  return pkg.earlyBird && now < new Date(pkg.earlyBird.until) ? pkg.earlyBird.price : pkg.price
}
