import {
  Import,
  Send,
  Globe,
  FileCheck,
  Truck,
  Network,
} from 'lucide-react'
import { Reveal } from '@/components/reveal'

const services = [
  {
    icon: Import,
    title: 'Import Services',
    text: 'Seamless importation with sourcing, compliance, and delivery handled end to end.',
  },
  {
    icon: Send,
    title: 'Export Services',
    text: 'Take your products to global markets with reliable, compliant export solutions.',
  },
  {
    icon: Globe,
    title: 'International Sourcing',
    text: 'We identify and vet suppliers worldwide to secure the best quality and value.',
  },
  {
    icon: FileCheck,
    title: 'Customs Documentation',
    text: 'Accurate paperwork and clearance support to keep your shipments moving.',
  },
  {
    icon: Truck,
    title: 'Logistics Support',
    text: 'Optimized freight, warehousing, and last-mile coordination across routes.',
  },
  {
    icon: Network,
    title: 'Global Supply Chain',
    text: 'Integrated supply chain management for resilient, efficient operations.',
  },
]

export function Services() {
  return (
    <section id="services" className="bg-primary py-24 text-primary-foreground lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Our Services
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-balance sm:text-4xl">
            Complete Trade Solutions, Start to Finish
          </h2>
          <p className="mt-4 leading-relaxed text-primary-foreground/80">
            We manage every stage of the trade journey so you can focus on
            growing your business with confidence.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 100}>
              <article className="group h-full rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-7 transition-all duration-300 hover:border-accent/50 hover:bg-primary-foreground/10">
                <span className="flex size-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <service.icon className="size-6" />
                </span>
                <h3 className="mt-5 font-heading text-xl font-semibold">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-primary-foreground/75">
                  {service.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
