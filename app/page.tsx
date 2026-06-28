import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Products } from '@/components/products'
import { Services } from '@/components/services'
import { Industries } from '@/components/industries'
import { WhyChooseUs } from '@/components/why-choose-us'
import { Contact } from '@/components/contact'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <SiteHeader />
      <Hero />
      <About />
      <Products />
      <Services />
      <Industries />
      <WhyChooseUs />
      <Contact />
      <SiteFooter />
    </main>
  )
}
