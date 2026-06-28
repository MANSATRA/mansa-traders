import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { LegalContent, type LegalSection } from '@/components/legal-content'

export const metadata: Metadata = {
  title: 'Terms & Conditions | Mansa Traders',
  description:
    'The terms and conditions governing the use of Mansa Traders services and website.',
}

const sections: LegalSection[] = [
  {
    heading: 'Acceptance of Terms',
    body: 'By accessing or using the Mansa Traders website and services, you agree to be bound by these Terms & Conditions. If you do not agree with any part of these terms, you should not use our website or services.',
  },
  {
    heading: 'Products & Services',
    body: 'Mansa Traders provides import and export trading services, including sourcing, supply, and facilitation of international and domestic trade. Product availability, specifications, and descriptions are subject to change and are confirmed at the time of order.',
  },
  {
    heading: 'Pricing',
    body: 'All prices are quoted based on prevailing market rates, order quantity, destination, and applicable taxes or duties. Quotations are valid for the period stated and may be revised due to currency fluctuations, freight costs, or changes in supply conditions.',
  },
  {
    heading: 'Intellectual Property',
    body: 'All content on this website, including text, logos, graphics, and design, is the property of Mansa Traders and is protected by applicable intellectual property laws. You may not reproduce, distribute, or use any content without our prior written consent.',
  },
  {
    heading: 'Limitation of Liability',
    body: 'Mansa Traders shall not be liable for any indirect, incidental, or consequential damages arising from the use of our services or website. Our total liability for any claim shall not exceed the value of the specific transaction in question.',
  },
  {
    heading: 'Governing Law',
    body: 'These Terms & Conditions are governed by and construed in accordance with the laws of India. Any disputes arising shall be subject to the exclusive jurisdiction of the courts located in Maharashtra, India.',
  },
]

export default function TermsPage() {
  return (
    <main>
      <SiteHeader />
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description="Please read these terms carefully before using our website and trading services."
      />
      <LegalContent sections={sections} />
      <SiteFooter />
    </main>
  )
}
