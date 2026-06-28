import {
  Wheat,
  Apple,
  Flame,
  Shirt,
  Factory,
  Mountain,
  FlaskConical,
  PackageSearch,
} from 'lucide-react'
import { Reveal } from '@/components/reveal'

const products = [
  {
    icon: Wheat,
    title: 'Agricultural Products',
    text: 'Grains, pulses, oilseeds, and farm produce sourced from trusted growers.',
  },
  {
    icon: Apple,
    title: 'Food Products',
    text: 'Packaged, processed, and fresh food goods for retail and wholesale markets.',
  },
  {
    icon: Flame,
    title: 'Spices',
    text: 'Premium whole and ground spices with authentic aroma and quality grading.',
  },
  {
    icon: Shirt,
    title: 'Textiles',
    text: 'Fabrics, garments, and home textiles meeting international standards.',
  },
  {
    icon: Factory,
    title: 'Industrial Products',
    text: 'Machinery, components, and equipment for manufacturing operations.',
  },
  {
    icon: Mountain,
    title: 'Metals & Minerals',
    text: 'Ferrous and non-ferrous metals, ores, and raw mineral resources.',
  },
  {
    icon: FlaskConical,
    title: 'Chemicals',
    text: 'Industrial and specialty chemicals handled with full compliance.',
  },
  {
    icon: PackageSearch,
    title: 'Custom Sourcing',
    text: 'Tailored procurement for any product based on your exact requirements.',
  },
]

export function Products() {
  return (
    <section id="products" className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Our Products
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold text-balance text-foreground sm:text-4xl">
            Quality Goods, Sourced Globally
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            From farm to factory, we trade a diverse portfolio of products
            across categories — backed by quality assurance at every step.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, i) => (
            <Reveal key={product.title} delay={(i % 4) * 80}>
              <article className="group h-full rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-xl">
                <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                  <product.icon className="size-6" />
                </span>
                <h3 className="mt-5 font-heading text-lg font-semibold text-foreground">
                  {product.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {product.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
