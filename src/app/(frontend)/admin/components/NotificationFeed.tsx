'use client'

import { useEffect, useRef, useState } from 'react'
import { Bell, Check, CheckCircle2 } from 'lucide-react'
import { getNotifications, markNotificationAsRead, markAllNotificationsAsRead } from '@/app/actions/notifications'

type Notification = {
  id: string
  message: string
  isRead: boolean
  createdAt: Date
}

// Bell button for the admin header: shows an unread count and opens the notifications list as a dropdown.
export function NotificationBell() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(true)
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    getNotifications().then(data => {
      setNotifications(data as Notification[])
      setLoading(false)
    })
  }, [])

  // Close when clicking outside or pressing Escape.
  useEffect(() => {
    if (!open) return
    const onClick = (e: MouseEvent) => { if (box.current && !box.current.contains(e.target as Node)) setOpen(false) }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('mousedown', onClick); document.removeEventListener('keydown', onKey) }
  }, [open])

  const markRead = async (id: string) => {
    setNotifications(prev => prev.map(n => (n.id === id ? { ...n, isRead: true } : n)))
    await markNotificationAsRead(id)
  }
  const markAllRead = async () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })))
    await markAllNotificationsAsRead()
  }

  const unread = notifications.filter(n => !n.isRead).length

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        aria-label={unread ? `Notifications, ${unread} unread` : 'Notifications'}
        aria-expanded={open}
        className="relative flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card transition-colors hover:bg-muted"
      >
        <Bell className="h-5 w-5 text-foreground" />
        {unread > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-medium text-primary">
            {unread > 99 ? '99+' : unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-12 z-50 flex max-h-[70vh] w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-xl">
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <h2 className="font-sans text-base font-medium">Notifications</h2>
            {unread > 0 && (
              <button type="button" onClick={markAllRead} className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
                <CheckCircle2 className="h-4 w-4" /> Mark all read
              </button>
            )}
          </div>
          <div className="overflow-y-auto">
            {loading ? (
              <p className="p-6 text-center text-sm text-muted-foreground">Loading…</p>
            ) : notifications.length === 0 ? (
              <p className="p-6 text-center text-sm font-light text-muted-foreground">No notifications yet.</p>
            ) : (
              <div className="divide-y divide-border">
                {notifications.map(n => (
                  <div key={n.id} className={`flex items-start gap-3 px-5 py-4 ${!n.isRead ? 'bg-muted' : ''}`}>
                    <span className={`mt-2 h-2 w-2 shrink-0 rounded-full ${!n.isRead ? 'bg-accent' : 'bg-transparent'}`} />
                    <div className="flex-grow">
                      <p className={`text-sm ${!n.isRead ? 'font-medium text-foreground' : 'font-light text-muted-foreground'}`}>{n.message}</p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {new Date(n.createdAt).toLocaleString('en-GB', { timeZone: 'Europe/London', dateStyle: 'medium', timeStyle: 'short' })}
                      </p>
                    </div>
                    {!n.isRead && (
                      <button type="button" onClick={() => markRead(n.id)} title="Mark as read" className="shrink-0 rounded-full p-1.5 text-muted-foreground hover:bg-card hover:text-primary">
                        <Check className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
