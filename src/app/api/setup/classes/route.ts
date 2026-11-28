import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { CLASS_CATALOGUE, RETIRED_CLASS_NAMES } from '@/lib/class-types'

// One-time, idempotent: adds the class-list columns, loads the individual classes from the offerings document and
// links existing calendar classes to them by exact name. Protected by CRON_SECRET; safe to call again.
const STATEMENTS: string[] = [
  `ALTER TABLE "ClassType" ADD COLUMN IF NOT EXISTS "slug" TEXT`,
  `ALTER TABLE "ClassType" ADD COLUMN IF NOT EXISTS "category" TEXT NOT NULL DEFAULT 'GROUP'`,
  `ALTER TABLE "ClassType" ADD COLUMN IF NOT EXISTS "summary" TEXT`,
  `ALTER TABLE "ClassType" ADD COLUMN IF NOT EXISTS "idealFor" TEXT`,
  `ALTER TABLE "ClassType" ADD COLUMN IF NOT EXISTS "maxPlaces" INTEGER`,
  `ALTER TABLE "ClassType" ADD COLUMN IF NOT EXISTS "sortOrder" INTEGER NOT NULL DEFAULT 0`,
  `CREATE UNIQUE INDEX IF NOT EXISTS "ClassType_slug_key" ON "ClassType"("slug")`,
  `ALTER TABLE "CalendarEvent" ADD COLUMN IF NOT EXISTS "classTypeId" TEXT`,
  `CREATE INDEX IF NOT EXISTS "CalendarEvent_classTypeId_idx" ON "CalendarEvent"("classTypeId")`,
  `ALTER TABLE "CalendarEvent" DROP CONSTRAINT IF EXISTS "CalendarEvent_classTypeId_fkey"`,
  `ALTER TABLE "CalendarEvent" ADD CONSTRAINT "CalendarEvent_classTypeId_fkey" FOREIGN KEY ("classTypeId") REFERENCES "ClassType"("id") ON DELETE SET NULL ON UPDATE CASCADE`,
]

export async function POST(request: Request) {
  const secret = process.env.CRON_SECRET
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  if (!prisma) return NextResponse.json({ error: 'DATABASE_URL not set' }, { status: 500 })
  const db = prisma

  for (const s of STATEMENTS) await db.$executeRawUnsafe(s)

  const classes: string[] = []
  for (const [i, c] of CLASS_CATALOGUE.entries()) {
    const existing =
      (await db.classType.findUnique({ where: { slug: c.slug } })) ??
      (await db.classType.findUnique({ where: { name: c.name } })) ??
      (c.aliases?.length ? await db.classType.findFirst({ where: { name: { in: c.aliases }, slug: null } }) : null)
    const data = {
      slug: c.slug, name: c.name, category: c.category, duration: c.duration, price: c.price, color: c.color,
      summary: c.summary, idealFor: c.idealFor, maxPlaces: c.maxPlaces, sortOrder: i, isActive: true,
    }
    if (existing) await db.classType.update({ where: { id: existing.id }, data })
    else await db.classType.create({ data: { ...data, deliveryMode: 'ONLINE' } })
    classes.push(`${existing ? 'updated' : 'created'}: ${c.name}`)
  }

  const retired = await db.classType.updateMany({ where: { name: { in: RETIRED_CLASS_NAMES }, slug: null }, data: { isActive: false } })

  // Link calendar classes whose title exactly matches a class in the list.
  const types = await db.classType.findMany({ where: { slug: { not: null } }, select: { id: true, name: true } })
  let linked = 0
  for (const t of types) {
    const r = await db.calendarEvent.updateMany({ where: { classTypeId: null, title: t.name }, data: { classTypeId: t.id } })
    linked += r.count
  }
  const unlinked = await db.calendarEvent.findMany({
    where: { classTypeId: null },
    select: { title: true, date: true, startTime: true },
    orderBy: { date: 'asc' },
  })

  return NextResponse.json({
    ok: true,
    classes,
    retiredHidden: retired.count,
    eventsLinked: linked,
    eventsNotLinked: unlinked.map(e => `${e.date.toISOString().slice(0, 10)} ${e.startTime} ${e.title}`),
  })
}
