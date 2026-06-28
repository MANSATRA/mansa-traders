import type { Metadata } from 'next'
import { Building2, MapPin, Briefcase, Target, Eye } from 'lucide-react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageHero } from '@/components/page-hero'
import { WhyChooseUs } from '@/components/why-choose-us'
import { Reveal } from '@/components/reveal'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'About Us | Mansa Traders',
  description:
    'Mansa Traders is an import and export trading company based in Buldana, Maharashtra, connecting Indian businesses with global markets.',
}

const facts = [
  { icon: Building2, label: 'Business Name', value: site.name },
  { icon: Briefcase, label: 'Business Type', value: site.type },
  { icon: MapPin, label: 'Location', value: site.addressFull },
]

export default function AboutPage() {
  return (
    <main>
      <SiteHeader />
      <PageHero
        eyebrow="About Mansa Traders"
        title="A Trusted Partner in International Trade"
        description="Connecting Indian businesses with global markets through reliable sourcing, quality products, and trusted international trade services."
      />

      <section className="bg-background py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid items-start gap-14 lg:grid-cols-2">
            <Reveal>
              <img
                src="/images/about-trade.png"
                alt="Aerial view of an international shipping port with stacked containers and cranes"
                className="aspect-[4/3] w-full rounded-3xl object-cover shadow-xl"
              />
            </Reveal>
            <Reveal delay={120}>
              <h2 className="font-heading text-3xl font-bold text-balance text-foreground sm:text-4xl">
                Who We Are
              </h2>
              <div className="mt-5 flex flex-col gap-4 leading-relaxed text-muted-foreground">
                <p>
                  Mansa Traders is an import and export trading company based in
                  Buldana, Maharashtra, India. We specialize in connecting
                  Indian producers, manufacturers, and suppliers with buyers
                  across global markets, while also bringing quality
                  international products into India.
                </p>
                <p>
                  Built on a foundation of trust, transparency, and reliable
                  service, we handle every stage of the trade journey, from
                  sourcing and quality assurance to logistics and documentation.
                  Our goal is to make cross-border trade simple and dependable
                  for businesses of every size.
                </p>
              </div>

              <dl className="mt-8 flex flex-col gap-4">
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4"
                  >
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <fact.icon className="size-5" />
                    </span>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        {fact.label}
                      </dt>
                      <dd className="mt-0.5 font-medium text-foreground">
                        {fact.value}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl border border-border bg-card p-8">
                <span className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Target className="size-6" />
                </span>
                <h3 className="mt-5 font-heading text-xl font-bold text-foreground">
                  Our Mission
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {site.mission}
                </p>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <div className="h-full rounded-3xl border border-border bg-card p-8">
                <span className="flex size-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <Eye className="size-6" />
                </span>
                <h3 className="mt-5 font-heading text-xl font-bold text-foreground">
                  Our Vision
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {site.vision}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <SiteFooter />
    </main>
  )
}
