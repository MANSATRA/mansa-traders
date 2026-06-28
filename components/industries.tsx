import { Tractor, Factory, UtensilsCrossed, HardHat, Store } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const industries = [
  { icon: Tractor, title: 'Agriculture' },
  { icon: Factory, title: 'Manufacturing' },
  { icon: UtensilsCrossed, title: 'Food Industry' },
  { icon: HardHat, title: 'Construction' },
  { icon: Store, title: 'Retail' },
]

export function Industries() {
  return (
    <section id="industries" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Industries Served
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-balance text-foreground sm:text-4xl">
            Powering Trade Across Sectors
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Our expertise spans a broad range of industries, delivering tailored
            trade solutions wherever they are needed.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
          {industries.map((industry, i) => (
            <Reveal key={industry.title} delay={i * 80}>
              <div className="group flex h-full flex-col items-center justify-center gap-4 rounded-2xl border border-border bg-card px-4 py-10 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-lg">
                <span className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                  <industry.icon className="size-7" />
                </span>
                <h3 className="font-heading text-base font-semibold text-foreground">
                  {industry.title}
                </h3>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
