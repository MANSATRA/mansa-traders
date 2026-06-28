import { Target, Eye, CheckCircle2 } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const pillars = [
  {
    icon: Target,
    title: 'Our Mission',
    text: 'To bridge international markets with dependable trade solutions, empowering businesses to source and sell with confidence across borders.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    text: 'To become the most trusted name in global import and export, recognized for integrity, quality, and lasting partnerships worldwide.',
  },
]

const reasons = [
  'A trusted global network spanning 50+ countries',
  'End-to-end handling from sourcing to delivery',
  'Rigorous quality assurance on every shipment',
  'Transparent pricing and dedicated account support',
]

export function About() {
  return (
    <section id="about" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <img
                src="/images/about-trade.png"
                alt="Aerial view of an international shipping port with stacked containers and cranes"
                className="aspect-[4/3] w-full rounded-3xl object-cover shadow-xl"
              />
              <div className="absolute -bottom-6 -right-4 hidden rounded-2xl bg-primary px-7 py-5 text-primary-foreground shadow-lg sm:block">
                <p className="font-heading text-3xl font-bold text-accent">15+</p>
                <p className="text-sm text-primary-foreground/85">
                  Years connecting markets
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              About Mansa Traders
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold text-balance text-foreground sm:text-4xl">
              A Trusted Partner in International Trade
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Mansa Traders is a global import and export company committed to
              connecting producers, manufacturers, and buyers across continents.
              With deep market expertise and a robust logistics network, we make
              cross-border trade simple, transparent, and reliable for partners
              of every size.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-border bg-card p-5"
                >
                  <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <pillar.icon className="size-5" />
                  </span>
                  <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {reasons.map((reason) => (
                <li
                  key={reason}
                  className="flex items-start gap-2.5 text-sm text-foreground"
                >
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent" />
                  {reason}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
