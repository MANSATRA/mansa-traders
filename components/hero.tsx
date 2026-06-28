import { ArrowRight, Globe2, Phone } from 'lucide-react'

const stats = [
  { value: '50+', label: 'Countries Served' },
  { value: '1,200+', label: 'Shipments Delivered' },
  { value: '15+', label: 'Years of Experience' },
]

export function Hero() {
  return (
    <section id="home" className="relative isolate min-h-screen overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/images/hero-cargo.png"
          alt="Cargo container ship loaded with shipping containers at an international port during golden hour"
          className="size-full object-cover animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/75 to-primary/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-transparent to-primary/40" />
      </div>

      <div className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-5 pb-16 pt-32 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-accent/40 bg-accent/15 px-4 py-1.5 text-sm font-medium text-accent backdrop-blur-sm">
            <Globe2 className="size-4" />
            Global Import &amp; Export Solutions
          </span>

          <h1 className="mt-6 animate-fade-up font-heading text-4xl font-bold leading-tight text-balance text-primary-foreground sm:text-5xl lg:text-6xl">
            Connecting Global Markets Through{' '}
            <span className="text-accent">Trusted Trade</span>
          </h1>

          <p className="mt-6 max-w-2xl animate-fade-up text-lg leading-relaxed text-pretty text-primary-foreground/85">
            Mansa Traders delivers reliable worldwide import and export
            solutions — connecting producers, manufacturers, and buyers across
            continents with quality sourcing, seamless logistics, and complete
            customs support.
          </p>

          <div className="mt-9 flex animate-fade-up flex-col gap-4 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-base font-semibold text-accent-foreground shadow-lg transition-transform hover:-translate-y-0.5"
            >
              <Phone className="size-5" />
              Contact Us
            </a>
            <a
              href="#products"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-primary-foreground/30 bg-primary-foreground/10 px-7 py-3.5 text-base font-semibold text-primary-foreground backdrop-blur-sm transition-colors hover:bg-primary-foreground/20"
            >
              Explore Products
              <ArrowRight className="size-5" />
            </a>
          </div>
        </div>

        <dl className="mt-16 grid max-w-2xl animate-fade-up grid-cols-3 gap-6 border-t border-primary-foreground/20 pt-8">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="font-heading text-3xl font-bold text-accent sm:text-4xl">
                {stat.value}
              </dt>
              <dd className="mt-1 text-sm text-primary-foreground/80">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
