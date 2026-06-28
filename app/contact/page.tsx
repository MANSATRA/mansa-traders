import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { Contact } from '@/components/contact'

export const metadata: Metadata = {
  title: 'Contact Us | Mansa Traders',
  description:
    'Get in touch with Mansa Traders in Buldana, Maharashtra. Call, email, or message us on WhatsApp for import and export inquiries.',
}

export default function ContactPage() {
  return (
    <main>
      <SiteHeader />
      <PageHero
        eyebrow="Contact Us"
        title={`We'd Love to Hear From You`}
        description="Reach out for quotations, sourcing requests, or any questions about our import and export services. Our team responds promptly during business hours."
      />
      <Contact showHeading={false} />
      <SiteFooter />
    </main>
  )
}
