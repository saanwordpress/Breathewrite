'use client'

import { useState, useTransition } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { subscribeNewsletter } from '@/app/actions/newsletter'

// Matches the WordPress site footer: light newsletter band, then the grey footer with the portrait logo.
const CONTACT_EMAIL = 'rosalind@breathewrite.co.uk'
const WP = 'https://breathewrite.co.uk'
const WHATSAPP = '+44 7749653387'
const WHATSAPP_URL = 'https://wa.me/447749653387'

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-1.56 19.88v-7H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.88h-2.34v7A10 10 0 0 0 12 2Z" />
    </svg>
  )
}

function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [result, setResult] = useState<{ ok: boolean; message: string } | null>(null)
  const [pending, start] = useTransition()
  return (
    <form
      className="w-full max-w-2xl mx-auto"
      onSubmit={e => {
        e.preventDefault()
        start(async () => {
          const r = await subscribeNewsletter(email)
          setResult(r)
          if (r.ok) setEmail('')
        })
      }}
    >
      <div className="flex flex-col sm:flex-row gap-4">
        <input
          type="email"
          required
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Your email"
          aria-label="Your email"
          className="flex-1 h-14 rounded-lg border border-border bg-card px-5 text-base font-light focus:outline-none focus:ring-2 focus:ring-accent"
        />
        <button
          type="submit"
          disabled={pending}
          className="h-14 rounded-lg bg-accent px-10 text-base text-primary transition-colors hover:bg-accent/85 shadow-[0_4px_14px_rgba(235,203,186,0.45)] disabled:opacity-60"
        >
          {pending ? 'Subscribing…' : 'Subscribe now'}
        </button>
      </div>
      {result && (
        <p className={`mt-3 text-sm font-light ${result.ok ? 'text-[#6A7382]' : 'text-destructive'}`}>{result.message}</p>
      )}
    </form>
  )
}

export function Footer() {
  return (
    <footer>
      {/* Newsletter band (light, as on the WordPress site) */}
      <section className="bg-background border-t border-border/60">
        <div className="container mx-auto px-6 md:px-12 py-20 md:py-24 text-center max-w-4xl">
          <h2 className="text-4xl md:text-5xl text-primary mb-6">Be the first to hear</h2>
          <p className="text-base md:text-lg font-light text-primary/85 mb-3">
            Join our newsletter to be the first to hear about retreats, special events and new offerings
          </p>
          <p className="text-base md:text-lg font-light text-primary/85 mb-10">
            For all enquiries or to book a free 15 minute discovery call, please email Rosalind at{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-4 decoration-accent hover:text-secondary">{CONTACT_EMAIL}</a>
            {' '}or WhatsApp{' '}
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="underline underline-offset-4 decoration-accent hover:text-secondary">{WHATSAPP}</a>
          </p>
          <NewsletterForm />
        </div>
      </section>

      {/* Grey footer */}
      <section className="bg-secondary text-white">
        <div className="container mx-auto px-6 md:px-12 pt-16 pb-12 text-center">
          <a href={WP} aria-label="Breathe Write home page" className="inline-block">
            <Image src="/brand/bw-logo-portrait.png" alt="Breathe Write" width={1014} height={432} className="h-28 md:h-32 w-auto mx-auto" />
          </a>
          <p className="mt-6 text-base font-light text-white/85 max-w-xl mx-auto">
            Return to yourself. Reconnect with your intuition. Awaken your creativity.
          </p>
        </div>

        <div className="container mx-auto px-6 md:px-12">
          <div className="border-t border-white/25" />
        </div>

        <div className="container mx-auto px-6 md:px-12 py-12 grid grid-cols-1 md:grid-cols-3 gap-10 text-base font-light">
          <div className="space-y-5">
            <h3 className="text-3xl text-white">Connect</h3>
            <div className="flex items-center gap-5">
              <a href="https://www.instagram.com/breathewrite_/" target="_blank" rel="noreferrer" aria-label="Instagram" className="text-white/85 hover:text-accent transition-colors">
                <InstagramIcon />
              </a>
              <a href="https://www.facebook.com/Breathe8Write/" target="_blank" rel="noreferrer" aria-label="Facebook" className="text-white/85 hover:text-accent transition-colors">
                <FacebookIcon />
              </a>
            </div>
            <p className="text-white/90">
              <a href={`${WP}/privacy-policy/`} className="underline underline-offset-4 hover:text-accent">Privacy Policy &amp; Terms</a>
              <span className="mx-2 text-white/50">|</span>
              <a href={`${WP}/cookies-policy/`} className="underline underline-offset-4 hover:text-accent">Cookies</a>
              <span className="mx-2 text-white/50">|</span>
              <a href={`${WP}/refund-policy/`} className="underline underline-offset-4 hover:text-accent">Refund Policy</a>
            </p>
            <p className="text-accent">Breathewrite {new Date().getFullYear()}</p>
          </div>

          <div className="space-y-5 md:text-center">
            <h3 className="text-3xl text-white">Contact</h3>
            <a href={`mailto:${CONTACT_EMAIL}`} className="block text-white/90 underline underline-offset-4 hover:text-accent">{CONTACT_EMAIL}</a>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="block text-white/90 underline underline-offset-4 hover:text-accent">WhatsApp {WHATSAPP}</a>
          </div>

          <div className="space-y-5 md:text-right">
            <h3 className="text-3xl text-white">Explore</h3>
            <ul className="space-y-2 text-white/90">
              <li><a href={WP} className="hover:text-accent">Breathe Write Home</a></li>
              <li><Link href="/calendar" className="hover:text-accent">Calendar</Link></li>
              <li><Link href="/membership" className="hover:text-accent">Membership</Link></li>
              <li><Link href="/packages" className="hover:text-accent">Passes &amp; Gifts</Link></li>
              <li><Link href="/private-classes" className="hover:text-accent">Private Classes</Link></li>
              <li><Link href="/courses" className="hover:text-accent">Courses</Link></li>
              <li><Link href="/retreats" className="hover:text-accent">Retreats</Link></li>
            </ul>
          </div>
        </div>
      </section>
    </footer>
  )
}
