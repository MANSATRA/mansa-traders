import type { ReactNode } from 'react'
import { Reveal } from '@/components/reveal'

export type LegalSection = {
  heading: string
  body: ReactNode
  bullets?: string[]
}

export function LegalContent({ sections }: { sections: LegalSection[] }) {
  return (
    <section className="bg-background py-20 lg:py-24">
      <div className="mx-auto max-w-3xl px-5 lg:px-8">
        <div className="flex flex-col gap-10">
          {sections.map((section, i) => (
            <Reveal key={section.heading} delay={i * 40}>
              <article>
                <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
                  {section.heading}
                </h2>
                {section.body && (
                  <div className="mt-3 leading-relaxed text-muted-foreground">
                    {section.body}
                  </div>
                )}
                {section.bullets && (
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {section.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex gap-3 leading-relaxed text-muted-foreground"
                      >
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
