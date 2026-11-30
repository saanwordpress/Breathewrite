'use client'

import { useId, useState } from 'react'
import { Plus } from 'lucide-react'

export type Faq = { q: string; a: string | string[] }

// Accordion FAQs: one card with hairline dividers; click a question to open its answer.
// The plus turns into a cross on a pink circle when open. Height animates with CSS grid rows.
export function FaqList({ items, defaultOpen = null }: { items: Faq[]; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen)
  const base = useId()

  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-[0_8px_30px_rgba(46,51,55,0.05)]">
      {items.map((item, i) => {
        const isOpen = open === i
        const btnId = `${base}-q${i}`
        const panelId = `${base}-a${i}`
        const lines = Array.isArray(item.a) ? item.a : [item.a]
        return (
          <div key={item.q} className={i > 0 ? 'border-t border-border' : ''}>
            <h3 className="m-0">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center gap-5 px-6 py-6 text-left transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent md:px-9 md:py-7"
              >
                <span className="flex-1 font-sans text-base font-medium text-primary md:text-lg">{item.q}</span>
                <span
                  aria-hidden="true"
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isOpen ? 'rotate-45 border-accent bg-accent' : 'border-border bg-background group-hover:border-accent'
                  }`}
                >
                  <Plus className="h-4 w-4 text-primary" strokeWidth={1.75} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
            >
              <div className="overflow-hidden">
                <div className="space-y-3 px-6 pb-7 pr-16 md:px-9 md:pr-24">
                  {lines.map(line => (
                    <p key={line} className="font-light leading-relaxed text-primary/80">{line}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
