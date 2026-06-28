import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { LegalContent, type LegalSection } from '@/components/legal-content'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Privacy Policy | Mansa Traders',
  description:
    'How Mansa Traders collects, uses, and protects your personal information.',
}

const sections: LegalSection[] = [
  {
    heading: 'Information Collection',
    body: 'We collect information you provide directly to us, such as your name, email address, phone number, company details, and any messages you send through our contact forms or inquiries. We may also automatically collect limited technical data such as your IP address and browser type when you visit our website.',
  },
  {
    heading: 'Use of Information',
    body: 'The information we collect is used to respond to your inquiries, process trade requests, provide quotations, improve our services, and communicate important updates about your orders and our business.',
  },
  {
    heading: 'Cookies',
    body: 'Our website may use cookies and similar technologies to enhance your browsing experience, remember your preferences, and analyze website traffic. You can control or disable cookies through your browser settings, though some features may not function properly as a result.',
  },
  {
    heading: 'Data Security',
    body: 'We implement reasonable technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is completely secure.',
  },
  {
    heading: 'Third Party Services',
    body: 'We may use trusted third-party service providers (such as logistics partners, payment processors, and analytics tools) to support our operations. These parties only receive the information necessary to perform their functions and are obligated to keep it confidential.',
  },
  {
    heading: 'Contact Information',
    body: (
      <>
        If you have any questions about this Privacy Policy, please contact us at{' '}
        <a
          href={`mailto:${site.email}`}
          className="font-medium text-accent hover:underline"
        >
          {site.email}
        </a>{' '}
        or call {site.phone}. Our office is located at {site.addressFull}.
      </>
    ),
  },
]

export default function PrivacyPolicyPage() {
  return (
    <main>
      <SiteHeader />
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="Your privacy matters to us. This policy explains what information we collect and how we use and protect it."
      />
      <LegalContent sections={sections} />
      <SiteFooter />
    </main>
  )
}
