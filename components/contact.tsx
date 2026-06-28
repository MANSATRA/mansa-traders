'use client'

import { useState, type FormEvent } from 'react'
import {
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
} from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { site } from '@/lib/site'

const details = [
  {
    icon: Mail,
    label: 'Email',
    value: site.email,
    href: `mailto:${site.email}`,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: site.phone,
    href: `tel:${site.phoneTel}`,
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: site.phone,
    href: `https://wa.me/${site.whatsapp}`,
  },
  {
    icon: MapPin,
    label: 'Address',
    value: site.addressShort,
    href: undefined,
  },
  {
    icon: Clock,
    label: 'Business Hours',
    value: site.hours,
    href: undefined,
  },
]

export function Contact({
  showHeading = true,
}: {
  showHeading?: boolean
}) {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSent(true)
    e.currentTarget.reset()
    setTimeout(() => setSent(false), 5000)
  }

  return (
    <section id="contact" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {showHeading && (
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Get In Touch
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold text-balance text-foreground sm:text-4xl">
              Let&apos;s Start Trading Together
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Tell us what you need to import or export and our team will get
              back to you with a tailored solution.
            </p>
          </Reveal>
        )}

        <div className="mt-14 grid gap-10 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col gap-4">
              {details.map((detail) => {
                const content = (
                  <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-accent/50">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                      <detail.icon className="size-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        {detail.label}
                      </p>
                      <p className="mt-0.5 font-medium text-foreground">
                        {detail.value}
                      </p>
                    </div>
                  </div>
                )
                return detail.href ? (
                  <a
                    key={detail.label}
                    href={detail.href}
                    target={detail.href.startsWith('http') ? '_blank' : undefined}
                    rel={detail.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="block"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={detail.label}>{content}</div>
                )
              })}
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full Name" name="name" placeholder="John Doe" />
                <Field
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="john@company.com"
                />
                <Field
                  label="Phone"
                  name="phone"
                  type="tel"
                  placeholder="+91 00000 00000"
                />
                <Field
                  label="Company"
                  name="company"
                  placeholder="Your company"
                  required={false}
                />
              </div>
              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="mb-1.5 block text-sm font-medium text-foreground"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Tell us about the products or services you're interested in..."
                  className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-accent focus:ring-2 focus:ring-accent/30"
                />
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 sm:w-auto"
              >
                <Send className="size-5" />
                Send Message
              </button>

              {sent && (
                <p className="mt-4 flex items-center gap-2 text-sm font-medium text-primary">
                  <CheckCircle2 className="size-5 text-accent" />
                  Thank you! Your message has been received. We&apos;ll be in
                  touch shortly.
                </p>
              )}
            </form>
          </Reveal>
        </div>

        <Reveal className="mt-10 overflow-hidden rounded-3xl border border-border shadow-sm">
          <iframe
            title="Mansa Traders location map"
            src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&output=embed`}
            width="100%"
            height="360"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block w-full"
          />
        </Reveal>
      </div>
    </section>
  )
}

function Field({
  label,
  name,
  type = 'text',
  placeholder,
  required = true,
}: {
  label: string
  name: string
  type?: string
  placeholder?: string
  required?: boolean
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-1.5 block text-sm font-medium text-foreground"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-accent focus:ring-2 focus:ring-accent/30"
      />
    </div>
  )
}
