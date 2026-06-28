'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Menu, X, Ship, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { legalPages } from '@/lib/site'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Products', href: '/#products' },
  { label: 'Services', href: '/#services' },
  { label: 'Industries', href: '/#industries' },
  { label: 'Contact', href: '/contact' },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-background/90 backdrop-blur-md shadow-sm border-b border-border'
          : 'bg-transparent',
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Link
          href="/"
          className={cn(
            'flex items-center gap-2.5 font-heading text-xl font-bold tracking-tight transition-colors',
            scrolled ? 'text-primary' : 'text-primary-foreground',
          )}
        >
          <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
            <Ship className="size-5" />
          </span>
          Mansa Traders
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-accent',
                  scrolled ? 'text-foreground' : 'text-primary-foreground/90',
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li
            className="relative"
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
          >
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              aria-expanded={moreOpen}
              className={cn(
                'inline-flex items-center gap-1 text-sm font-medium transition-colors hover:text-accent',
                scrolled ? 'text-foreground' : 'text-primary-foreground/90',
              )}
            >
              Policies
              <ChevronDown className="size-4" />
            </button>
            <div
              className={cn(
                'absolute right-0 top-full w-56 pt-3 transition-all',
                moreOpen
                  ? 'visible opacity-100'
                  : 'invisible opacity-0',
              )}
            >
              <ul className="overflow-hidden rounded-xl border border-border bg-card py-2 shadow-lg">
                {legalPages.map((p) => (
                  <li key={p.href}>
                    <Link
                      href={p.href}
                      className="block px-4 py-2.5 text-sm text-foreground transition-colors hover:bg-secondary hover:text-accent"
                    >
                      {p.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        </ul>

        <Link
          href="/contact"
          className="hidden rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground shadow-sm transition-transform hover:-translate-y-0.5 hover:shadow-md lg:inline-flex"
        >
          Get a Quote
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          className={cn(
            'inline-flex size-10 items-center justify-center rounded-lg transition-colors lg:hidden',
            scrolled ? 'text-foreground' : 'text-primary-foreground',
          )}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={cn(
          'overflow-hidden border-t border-border bg-background transition-[max-height] duration-300 lg:hidden',
          open ? 'max-h-[36rem]' : 'max-h-0 border-t-0',
        )}
      >
        <ul className="flex flex-col gap-1 px-5 py-4">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="px-3 pt-3 pb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Policies
          </li>
          {legalPages.map((p) => (
            <li key={p.href}>
              <Link
                href={p.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
              >
                {p.label}
              </Link>
            </li>
          ))}
          <li className="mt-2">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="block rounded-full bg-accent px-5 py-3 text-center text-sm font-semibold text-accent-foreground"
            >
              Get a Quote
            </Link>
          </li>
        </ul>
      </div>
    </header>
  )
}
