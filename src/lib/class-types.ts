// The individual classes offered (from "Individual Offerings - Updated Text"). Seeded into the ClassType table by
// /api/setup/classes; after that the admin edits them on the Classes & Pricing page. Packages refer to them by slug.

export type ClassCategory = 'GROUP' | 'PRIVATE'

export type ClassSeed = {
  slug: string
  name: string
  category: ClassCategory
  duration: number
  price: number
  color: string
  idealFor: string
  summary: string
  maxPlaces: number | null
  aliases?: string[] // older class-list names to rename in place
}

export const CLASS_CATALOGUE: ClassSeed[] = [
  {
    slug: 'neurodynamic', name: 'Neurodynamic Breathwork', category: 'GROUP', duration: 120, price: 25, color: '#9B6B9B',
    idealFor: 'Deeper journey', maxPlaces: null,
    summary: 'A powerful, immersive and non-directive breathwork journey with faster, deeper circular breathing to a curated playlist. Please read the medical contraindications before booking.',
  },
  {
    slug: 'breathe-flow', name: 'Breathe & Flow', category: 'GROUP', duration: 60, price: 18, color: '#4A6FA5',
    idealFor: 'Gentle recharge', maxPlaces: null,
    summary: 'A gentle breathwork and meditation experience to calm the mind, release stress and bring you back to presence.',
  },
  {
    slug: 'breathe-go', name: 'Breathe & Go', category: 'GROUP', duration: 20, price: 12, color: '#E8A838',
    idealFor: 'Short reset', maxPlaces: null,
    summary: 'A 20-minute guided breathwork and meditation reset to cultivate clarity, presence and confidence.',
  },
  {
    slug: 'breathe-write', name: 'Breathe & Write', category: 'GROUP', duration: 120, price: 25, color: '#6B8E6B',
    idealFor: 'Creative flow', maxPlaces: null,
    summary: 'Breathwork and creative writing to quieten the mind and reconnect with your imagination and authentic creative voice.',
  },
  {
    slug: 'private-breathe-flow', name: 'Private 1:1 | 90 mins | Breathe & Flow', category: 'PRIVATE', duration: 90, price: 75, color: '#C4766E',
    idealFor: 'Gentle recharge', maxPlaces: 1, aliases: ['Private 1:1 Session | 60 mins'],
    summary: 'A private Breathe & Flow session, curated around a personal goal, block or area where you are seeking clarity.',
  },
  {
    slug: 'private-neurodynamic', name: 'Private 1:1 | 120 mins | Neurodynamic Breathwork', category: 'PRIVATE', duration: 120, price: 125, color: '#8B7355',
    idealFor: 'Deeper journey', maxPlaces: 1, aliases: ['Private 1:1 Session | 120 mins'],
    summary: 'A private NeuroDynamic Breathwork journey in a safe, trauma-sensitive space. Please read the medical contraindications before booking.',
  },
  {
    slug: 'private-breathe-scribe', name: 'Private 1:1 | 120 mins | Breathe & Scribe', category: 'PRIVATE', duration: 120, price: 125, color: '#56B6C2',
    idealFor: 'Authors, screenwriters, writers', maxPlaces: 1,
    summary: 'Private breathwork followed by one-to-one story development for authors and screenwriters.',
  },
  {
    slug: 'private-ceo', name: 'Private 1:1 | 20 mins | The CEO', category: 'PRIVATE', duration: 20, price: 35, color: '#C678DD',
    idealFor: 'Short reset', maxPlaces: 1,
    summary: 'A private 20-minute breathwork and meditation reset before an important meeting, presentation or conversation.',
  },
  {
    slug: 'couples-breathe-flow', name: 'Couples | 90 mins | Breathe & Flow', category: 'PRIVATE', duration: 90, price: 95, color: '#E06C75',
    idealFor: 'Gentle recharge', maxPlaces: 1,
    summary: 'A private Breathe & Flow session for two, curated around a shared goal or intention.',
  },
]

// Old default classes that are not in the offerings list; hidden from the calendar dropdown (not deleted).
export const RETIRED_CLASS_NAMES = ['Breathe & Move', 'Corporate Wellness']

export type ClassTypeInfo = {
  id: string
  name: string
  price: number
  duration: number
  color: string
  isActive: boolean
  deliveryMode?: 'ONLINE' | 'IN_PERSON'
  location?: string | null
  slug?: string | null
  category?: ClassCategory
  summary?: string | null
  idealFor?: string | null
  maxPlaces?: number | null
}
