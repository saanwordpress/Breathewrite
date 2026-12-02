'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { buttonVariants } from '../ui/button'
import { PINK_BUTTON } from '@/lib/ui-classes'
import { cn } from '@/lib/utils'
import { logOut } from '@/app/actions/account'

const NAV_LINKS = [
  { name: 'Calendar', href: '/calendar' },
  { name: 'Membership', href: '/membership' },
  { name: 'Passes & Gifts', href: '/packages' },
  { name: 'Private Classes', href: '/private-classes' },
  { name: 'Courses', href: '/courses' },
  { name: 'Retreats', href: '/retreats' },
]


function Logo({ className = '' }: { className?: string }) {
  return (
    <a href="https://breathewrite.co.uk" aria-label="Breathe Write home page" className={`block shrink-0 ${className}`}>
      <Image src="/brand/bw-logo.png" alt="Breathe Write" width={2265} height={437} priority className="h-8 xl:h-9 w-auto" />
    </a>
  )
}

export function Header({ account }: { account: { isAdmin: boolean } | null }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [pathname])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => { document.body.style.overflow = 'unset' }
  }, [isMobileMenuOpen])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-background/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between gap-8">
        <Logo />

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-5 2xl:gap-8 font-nav text-[15px] font-medium">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`whitespace-nowrap transition-colors hover:text-secondary ${
                pathname === link.href ? 'text-primary underline underline-offset-8 decoration-accent decoration-2' : 'text-primary/85'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* CTAs */}
        <div className="hidden xl:flex items-center gap-5 shrink-0 font-nav text-[15px] font-medium">
          {account ? (
            <>
              <Link href={account.isAdmin ? '/admin' : '/dashboard'} className="whitespace-nowrap text-primary/85 hover:text-secondary transition-colors">
                {account.isAdmin ? 'Admin Dashboard' : 'My Account'}
              </Link>
              <form action={logOut}>
                <button type="submit" className="whitespace-nowrap text-primary/85 hover:text-secondary transition-colors">Log Out</button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login?as=admin" className="whitespace-nowrap text-primary/85 hover:text-secondary transition-colors">
                Admin Login
              </Link>
              <Link href="/dashboard" className="whitespace-nowrap text-primary/85 hover:text-secondary transition-colors">
                Member Login
              </Link>
            </>
          )}
          <Link href="/calendar" className={cn(buttonVariants(), PINK_BUTTON)}>
            Book Now
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="xl:hidden text-primary p-2"
          onClick={() => setIsMobileMenuOpen(true)}
          aria-label="Open menu"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] bg-card flex flex-col pt-6 px-6 overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-12">
              <Logo />
              <button
                className="text-primary p-2"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="flex flex-col gap-6">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-2xl font-heading text-primary"
                >
                  {link.name}
                </Link>
              ))}
              <div className="h-px w-full bg-border my-4" />
              {account ? (
                <>
                  <Link href={account.isAdmin ? '/admin' : '/dashboard'} className="text-xl font-heading text-primary">
                    {account.isAdmin ? 'Admin Dashboard' : 'My Account'}
                  </Link>
                  <form action={logOut}>
                    <button type="submit" className="text-xl font-heading text-primary">Log Out</button>
                  </form>
                </>
              ) : (
                <>
                  <Link href="/dashboard" className="text-xl font-heading text-primary">
                    Member Login
                  </Link>
                  <Link href="/login?as=admin" className="text-xl font-heading text-primary">
                    Admin Login
                  </Link>
                </>
              )}
              <Link href="/calendar" className={cn(buttonVariants(), PINK_BUTTON, 'w-full py-6 text-lg mt-4')}>
                Book Now
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
