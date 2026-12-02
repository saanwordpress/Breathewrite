'use client'

import { useMemo, useState, useTransition } from 'react'
import { Download, Mail, Search, Trash2 } from 'lucide-react'
import { deleteCustomer } from '@/app/actions/members'
import { Button } from '@/components/ui/button'

export type MemberRow = {
  id: string
  name: string
  email: string
  account: boolean
  status: string
  active: boolean
  plan: string
  bookings: number
  spent: number
  joined: string
}

const gbp = (n: number) => new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(n)

function toCsv(rows: MemberRow[]): string {
  const esc = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`
  const head = ['Name', 'Email', 'Status', 'Plan / passes', 'Bookings', 'Total spent (GBP)', 'Joined', 'Has account']
  const lines = rows.map(r => [r.name, r.email, r.status, r.plan, r.bookings, r.spent.toFixed(2), r.joined, r.account ? 'Yes' : 'No'].map(esc).join(','))
  return [head.map(esc).join(','), ...lines].join('\r\n')
}

export function MembersTable({ members }: { members: MemberRow[] }) {
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState<'all' | 'members' | 'active'>('all')
  const [removed, setRemoved] = useState<string[]>([])
  const [busy, start] = useTransition()

  const remove = (m: MemberRow) => {
    if (!confirm(`Permanently delete ${m.name} (${m.email})?

This removes their account, bookings, passes and payment records from the site, and cancels any membership. It cannot be undone. (Payments already taken stay in Mollie.)`)) return
    start(async () => {
      const r = await deleteCustomer(m.id)
      if (r.error) alert(r.error)
      else setRemoved(x => [...x, m.id])
    })
  }

  const rows = useMemo(() => {
    const t = q.trim().toLowerCase()
    return members.filter(m => !removed.includes(m.id) &&
      (filter === 'all' || (filter === 'members' ? m.status.startsWith('Member') : m.active)) &&
      (!t || m.name.toLowerCase().includes(t) || m.email.toLowerCase().includes(t))
    )
  }, [members, q, filter, removed])

  const exportCsv = () => {
    const blob = new Blob(['﻿' + toCsv(rows)], { type: 'text/csv;charset=utf-8' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `breathe-write-members-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(a.href)
  }

  const tab = (key: typeof filter, label: string) => (
    <button
      type="button"
      onClick={() => setFilter(key)}
      className={`rounded-full px-4 py-1.5 text-sm transition-colors ${filter === key ? 'bg-primary text-primary-foreground' : 'border border-border hover:bg-muted'}`}
    >
      {label}
    </button>
  )

  return (
    <div className="bg-card border border-border rounded-3xl overflow-hidden">
      <div className="flex flex-col gap-4 border-b border-border p-6 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder="Search by name or email…"
            aria-label="Search members"
            className="w-full rounded-full border border-border bg-background py-2 pl-10 pr-4 text-sm font-light transition-colors focus:border-primary focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {tab('all', 'Everyone')}
          {tab('members', 'Members')}
          {tab('active', 'Members & pass holders')}
          <Button type="button" onClick={exportCsv} disabled={rows.length === 0} className="ml-2 rounded-full">
            <Download className="mr-2 h-4 w-4" /> Export CSV
          </Button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm font-light">
          <thead className="border-b border-border bg-muted text-muted-foreground">
            <tr>
              <th className="px-6 py-4 font-medium">Name</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium">Plan / passes</th>
              <th className="px-6 py-4 font-medium">Bookings</th>
              <th className="px-6 py-4 font-medium">Spent</th>
              <th className="px-6 py-4 font-medium">Joined</th>
              <th className="px-6 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.length === 0 && (
              <tr><td colSpan={7} className="px-6 py-10 text-center text-muted-foreground">{members.length ? 'No one matches your search.' : 'No members or customers yet.'}</td></tr>
            )}
            {rows.map(m => (
              <tr key={m.id} className="transition-colors hover:bg-muted">
                <td className="px-6 py-4">
                  <div className="font-medium text-foreground">{m.name}</div>
                  <div className="text-xs text-muted-foreground">{m.email}</div>
                </td>
                <td className="px-6 py-4">
                  <span className={`whitespace-nowrap rounded-full px-3 py-1 text-xs ${m.status.startsWith('Member') ? 'bg-accent text-primary' : m.active ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}>
                    {m.status}
                  </span>
                </td>
                <td className="px-6 py-4">{m.plan}</td>
                <td className="px-6 py-4">{m.bookings}</td>
                <td className="px-6 py-4 whitespace-nowrap">{gbp(m.spent)}</td>
                <td className="px-6 py-4 whitespace-nowrap text-muted-foreground">{m.joined}</td>
                <td className="px-6 py-4 text-right whitespace-nowrap">
                  {m.email && (
                    <a href={`mailto:${m.email}`} title={`Email ${m.name}`} className="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground hover:bg-card hover:text-foreground">
                      <Mail className="h-4 w-4" />
                    </a>
                  )}
                  <button type="button" disabled={busy} onClick={() => remove(m)} title={`Delete ${m.name}`} className="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground hover:bg-card hover:text-destructive disabled:opacity-50">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
