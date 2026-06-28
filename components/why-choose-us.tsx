import { Globe2, BadgeDollarSign, ShieldCheck, Zap, Users } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const reasons = [
  {
    icon: Globe2,
    title: 'Trusted Global Network',
    text: 'Established partnerships and agents across 50+ countries for reliable reach.',
  },
  {
    icon: BadgeDollarSign,
    title: 'Competitive Pricing',
    text: 'Direct sourcing and efficient operations deliver real value on every deal.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Assurance',
    text: 'Strict inspection and grading standards on all goods before shipment.',
  },
  {
    icon: Zap,
    title: 'Fast Delivery',
    text: 'Optimized logistics and routing ensure your cargo arrives on schedule.',
  },
  {
    icon: Users,
    title: 'Experienced Team',
    text: 'Seasoned trade professionals guiding you through every transaction.',
  },
]

export function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Why Choose Us
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-balance text-foreground sm:text-4xl">
            The Mansa Traders Advantage
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            We combine global reach with hands-on service to make your trade
            operations smooth, secure, and successful.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, i) => (
            <Reveal key={reason.title} delay={(i % 3) * 100}>
              <article className="flex h-full items-start gap-4 rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-accent/50 hover:shadow-lg">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent-foreground">
                  <reason.icon className="size-6 text-primary" />
                </span>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-foreground">
                    {reason.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {reason.text}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
