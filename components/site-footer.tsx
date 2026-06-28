import { Ship, Globe, MessageCircle, Send, Share2, Mail } from 'lucide-react'

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Services', href: '#services' },
  { label: 'Industries', href: '#industries' },
  { label: 'Contact', href: '#contact' },
]

const productLinks = [
  'Agricultural Products',
  'Food Products',
  'Spices',
  'Textiles',
  'Metals & Minerals',
  'Custom Sourcing',
]

const socials = [
  { icon: Globe, label: 'Website', href: '#' },
  { icon: MessageCircle, label: 'WhatsApp', href: '#' },
  { icon: Send, label: 'Telegram', href: '#' },
  { icon: Share2, label: 'Share', href: '#' },
]

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <a
              href="#home"
              className="flex items-center gap-2.5 font-heading text-xl font-bold"
            >
              <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                <Ship className="size-5" />
              </span>
              Mansa Traders
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-primary-foreground/75">
              Connecting global markets through trusted import and export
              solutions across continents.
            </p>
            <div className="mt-5 flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex size-10 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  <social.icon className="size-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading text-base font-semibold">Quick Links</h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-primary-foreground/75 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-base font-semibold">Products</h3>
            <ul className="mt-4 space-y-2.5">
              {productLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#products"
                    className="text-sm text-primary-foreground/75 transition-colors hover:text-accent"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-base font-semibold">Contact</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/75">
              <li>
                <a
                  href="mailto:info@mansatraders.com"
                  className="inline-flex items-center gap-2 transition-colors hover:text-accent"
                >
                  <Mail className="size-4" />
                  info@mansatraders.com
                </a>
              </li>
              <li>+1 (555) 012-3456</li>
              <li>Global Trade Center, Worldwide</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-primary-foreground/15 pt-6 text-center text-sm text-primary-foreground/70">
          Copyright &copy; {new Date().getFullYear()} Mansa Traders. All rights
          reserved.
        </div>
      </div>
    </footer>
  )
}
