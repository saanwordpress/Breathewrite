// Class packages sold on /packages. Pure data + rules, safe to import from client components.
// Packages point at classes in the admin class list by slug (see src/lib/class-types.ts), not by title.

export type PackageDef = {
  slug: string
  name: string
  summary: string
  price: number
  validMonths: number
  credits: number | null // null = unlimited online group classes (a pass)
  classSlugs?: string[] // which classes the credits can be used for
  privateDiscount?: number // e.g. 0.2 = 20% off private sessions while valid
  note?: string
}

export const PACKAGES: PackageDef[] = [
  { slug: 'origen', name: 'Origen', summary: '3 x 60 minute group Breathe & Flow sessions', price: 40, validMonths: 3, credits: 3, classSlugs: ['breathe-flow'] },
  { slug: 'chrysalis', name: 'Chrysalis', summary: '3 x 120 minute group Neurodynamic sessions', price: 65, validMonths: 3, credits: 3, classSlugs: ['neurodynamic'], note: 'Contraindications apply' },
  { slug: 'quill', name: 'Quill', summary: '3 x group Breathe & Write sessions', price: 65, validMonths: 3, credits: 3, classSlugs: ['breathe-write'] },
  { slug: 'revive', name: 'Revive', summary: '5 x group 60 minute Breathe & Flow sessions', price: 65, validMonths: 3, credits: 5, classSlugs: ['breathe-flow'] },
  { slug: 'imago', name: 'Imago', summary: '5 x group 120 minute Neurodynamic sessions', price: 115, validMonths: 3, credits: 5, classSlugs: ['neurodynamic'], note: 'Contraindications apply' },
  { slug: 'tribe', name: 'Tribe', summary: 'Unlimited group online sessions & 20% off private sessions', price: 85, validMonths: 1, credits: null, privateDiscount: 0.2 },
  { slug: 'tribe-gold', name: 'Tribe Gold', summary: 'Unlimited group online sessions & 20% off private sessions', price: 230, validMonths: 3, credits: null, privateDiscount: 0.2 },
  { slug: 'the-ceo', name: 'The CEO', summary: '5 x private 20 minute Breathe & Go sessions', price: 150, validMonths: 3, credits: 5, classSlugs: ['private-ceo'] },
]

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
