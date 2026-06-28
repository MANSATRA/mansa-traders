import type { ReactNode } from 'react'

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string
  title: string
  description?: ReactNode
}) {
  return (
    <section className="relative overflow-hidden bg-primary pt-32 pb-16 lg:pt-40 lg:pb-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, var(--accent) 0, transparent 45%), radial-gradient(circle at 80% 0%, var(--accent) 0, transparent 40%)',
        }}
      />
      <div className="relative mx-auto max-w-4xl px-5 text-center lg:px-8">
        {eyebrow && (
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            {eyebrow}
          </span>
        )}
        <h1 className="mt-3 font-heading text-4xl font-bold text-balance text-primary-foreground sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-pretty text-primary-foreground/80">
            {description}
          </p>
        )}
      </div>
    </section>
  )
}
