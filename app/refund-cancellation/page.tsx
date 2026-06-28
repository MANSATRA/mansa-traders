import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { LegalContent, type LegalSection } from '@/components/legal-content'

export const metadata: Metadata = {
  title: 'Refund & Cancellation Policy | Mansa Traders',
  description:
    'Our policy on order cancellations, refunds, damaged goods, and replacements.',
}

const sections: LegalSection[] = [
  {
    heading: 'Cancellation Before Dispatch',
    body: 'Orders may be cancelled before they are dispatched. To cancel an order, please contact us as early as possible. Once an order has been dispatched or shipped, it cannot be cancelled.',
  },
  {
    heading: 'Refund Process',
    body: 'Approved refunds are processed to the original payment method or via bank transfer. Any applicable transaction charges, freight costs already incurred, or non-recoverable fees may be deducted from the refund amount.',
  },
  {
    heading: 'Damaged Goods',
    body: 'If goods arrive damaged, please notify us within 48 hours of delivery with supporting photographs and documentation. We will review the claim and arrange an appropriate resolution, which may include a replacement or refund.',
  },
  {
    heading: 'Replacement Policy',
    body: 'In cases of verified damage, defects, or incorrect shipments, we offer replacements subject to product availability. Replacement shipments are arranged at the earliest once the claim has been verified and approved.',
  },
  {
    heading: 'Processing Time',
    body: 'Once a refund or cancellation request is approved, it is typically processed within 7-10 business days. The time taken for the amount to reflect in your account may vary depending on your bank or payment provider.',
  },
]

export default function RefundCancellationPage() {
  return (
    <main>
      <SiteHeader />
      <PageHero
        eyebrow="Policy"
        title="Refund & Cancellation"
        description="Understand how cancellations, refunds, and replacements are handled at Mansa Traders."
      />
      <LegalContent sections={sections} />
      <SiteFooter />
    </main>
  )
}
