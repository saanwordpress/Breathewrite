import { Mail } from 'lucide-react'

export const ROSALIND = 'rosalind@breathewrite.co.uk'

export function mailto(subject: string) {
  return `mailto:${ROSALIND}?subject=${encodeURIComponent(subject)}`
}

// Same card layout as the passes: title, short text, details, button at the bottom.
export function OfferCard({ title, lines, note, cta, href }: { title: string; lines: string[]; note?: React.ReactNode; cta: string; href: string }) {
  return (
    <div className="flex h-full flex-col rounded-3xl border border-border bg-card p-7 shadow-sm">
      <h3 className="text-3xl text-primary">{title}</h3>
      <div className="mt-3 space-y-2">
        {lines.map(l => (
          <p key={l} className="text-base font-light leading-relaxed text-primary/85">{l}</p>
        ))}
      </div>
      <p className="mt-2 min-h-[1.5rem] text-sm font-light text-muted-foreground">{note ? <>*{note}</> : null}</p>
      <div className="mt-auto pt-6">
        <a
          href={href}
          className="flex w-full items-center justify-center gap-2 rounded-full border border-accent bg-card py-3 text-sm text-primary transition-colors hover:bg-accent"
        >
          <Mail className="h-4 w-4" /> {cta}
        </a>
      </div>
    </div>
  )
}

// Page banner: identical height on every page (laptop and mobile), text centred inside it.
export function PageHero({ title, intro }: { title: string; intro?: React.ReactNode }) {
  return (
    <section className="flex min-h-[540px] items-center bg-sand py-12 text-center md:min-h-[420px]">
      <div className="container mx-auto max-w-3xl px-6 md:px-12">
        <h1 className="mb-5 text-5xl text-primary md:text-6xl">{title}</h1>
        {intro && <div className="space-y-2 text-lg font-light leading-relaxed text-primary/85">{intro}</div>}
      </div>
    </section>
  )
}

// Section heading with a round icon, as used on Passes & Gifts.
export function SectionTitle({ icon, title, intro, center }: { icon: React.ReactNode; title: string; intro?: React.ReactNode; center?: boolean }) {
  return (
    <div className={`mb-8 mt-16 ${center ? 'text-center' : ''}`}>
      <h2 className={`flex items-center gap-3 text-4xl text-primary ${center ? 'justify-center' : ''}`}>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-primary">{icon}</span>
        {title}
      </h2>
      {intro && <div className={`mt-3 max-w-2xl text-base font-light text-primary/80 ${center ? 'mx-auto' : ''}`}>{intro}</div>}
    </div>
  )
}

export function ContraLink({ label = 'Contraindications apply' }: { label?: string }) {
  return (
    <a href="https://breathewrite.co.uk/contraindications/" target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-primary">
      {label}
    </a>
  )
}
