import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { LegalContent, type LegalSection } from '@/components/legal-content'

export const metadata: Metadata = {
  title: 'Shipping & Delivery Policy | Mansa Traders',
  description:
    'Details about domestic and international shipping, delivery times, partners, and customs duties.',
}

const sections: LegalSection[] = [
  {
    heading: 'Domestic Shipping',
    body: 'For shipments within India, we partner with reliable carriers to ensure safe and timely delivery to your specified location. Orders are typically dispatched within 2-4 business days of confirmation, subject to product availability.',
  },
  {
    heading: 'International Shipping',
    body: 'We export to markets across the globe via sea and air freight. International shipments are handled with complete export documentation, packaging compliant with international standards, and coordination with freight forwarders and customs agents.',
  },
  {
    heading: 'Estimated Delivery Times',
    body: 'Delivery timelines vary based on destination and shipping method:',
    bullets: [
      'Domestic (within India): 3-7 business days after dispatch.',
      'International air freight: 7-15 business days after dispatch.',
      'International sea freight: 20-45 business days depending on the destination port.',
    ],
  },
  {
    heading: 'Shipping Partners',
    body: 'We work with established logistics and freight partners, including reputed courier services, container shipping lines, and licensed customs house agents, to ensure your consignment reaches its destination securely.',
  },
  {
    heading: 'Customs Duties for International Orders',
    body: 'For international orders, import duties, taxes, and customs clearance charges levied by the destination country are the responsibility of the buyer unless otherwise agreed in writing. We provide all necessary export documentation to facilitate smooth customs clearance.',
  },
]

export default function ShippingDeliveryPage() {
  return (
    <main>
      <SiteHeader />
      <PageHero
        eyebrow="Policy"
        title="Shipping & Delivery"
        description="How we handle domestic and international shipping to get your goods delivered reliably."
      />
      <LegalContent sections={sections} />
      <SiteFooter />
    </main>
  )
}
