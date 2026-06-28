import Link from 'next/link'
import { Ship, MessageCircle, Mail, Phone, MapPin } from 'lucide-react'
import { site, legalPages } from '@/lib/site'

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Products', href: '/#products' },
  { label: 'Services', href: '/#services' },
  { label: 'Industries', href: '/#industries' },
  { label: 'Contact', href: '/contact' },
]

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              href="/"
              className="flex items-center gap-2.5 font-heading text-xl font-bold"
            >
              <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <Ship className="size-5" />
              </span>
              Mansa Traders
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-primary-foreground/75">
              {site.type} connecting Indian businesses with global markets
              through trusted import and export solutions.
            </p>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-4 py-2.5 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <MessageCircle className="size-4" />
              Chat on WhatsApp
            </a>
          </div>

          <div>
            <h3 className="font-heading text-base font-semibold">Quick Links</h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/75 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-base font-semibold">Policies</h3>
            <ul className="mt-4 space-y-2.5">
              {legalPages.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/75 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-base font-semibold">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-primary-foreground/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
                {site.addressShort}
              </li>
              <li>
                <a
                  href={`tel:${site.phoneTel}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-accent"
                >
                  <Phone className="size-4 text-accent" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-accent"
                >
                  <Mail className="size-4 text-accent" />
                  {site.email}
                </a>
              </li>
              <li className="text-primary-foreground/60">{site.hours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-primary-foreground/15 pt-6 text-center text-sm text-primary-foreground/70">
          Copyright &copy; {new Date().getFullYear()} {site.name}. All rights
          reserved.
        </div>
      </div>
    </footer>
  )
}
