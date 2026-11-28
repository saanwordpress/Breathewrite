'use client'

import { useState, useTransition } from 'react'
import { Loader2, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { runClassListSetup } from '@/app/actions/class-types'

export function SetupClassList() {
  const [pending, start] = useTransition()
  const [error, setError] = useState<string | null>(null)
  return (
    <div className="mb-6 rounded-3xl border border-amber-200 bg-amber-50 p-6 space-y-3">
      <h2 className="font-medium flex items-center gap-2"><Sparkles className="w-5 h-5 text-amber-600" /> Set up the class list</h2>
      <p className="text-sm font-light">
        Loads the 9 individual classes (4 group, 5 private) with their prices, durations and short descriptions, and links
        classes already on the calendar. Do this once.
      </p>
      <Button
        disabled={pending}
        className="rounded-full"
        onClick={() => start(async () => {
          setError(null)
          const r = await runClassListSetup()
          if (!r.success) setError(r.error ?? 'Setup failed')
          else window.location.reload()
        })}
      >
        {pending ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Setting up...</> : 'Set up class list'}
      </Button>
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  )
}
