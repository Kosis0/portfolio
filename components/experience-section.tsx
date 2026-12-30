import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { portfolioData } from "@/data/portfolio-data"

export function ExperienceSection() {
  return (
    <section id="experience" className="border-t border-border">
      <div className="mx-auto max-w-[1120px] px-5 py-16 sm:px-8 md:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="space-y-4 lg:sticky lg:top-24 lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle-foreground">
              Background
            </p>
            <h2 className="font-serif text-3xl leading-tight text-foreground sm:text-4xl">
              Experience, leadership &amp; education
            </h2>
            <p className="text-sm leading-[1.75] text-muted-foreground">
              Combining commercial software internships and university frontend squad leadership with Computer Science fundamentals at ABUAD.
            </p>
            <div className="pt-2">
              <Link
                href="/resume"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
              >
                <span>Open printable CV</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <ol className="divide-y divide-border border-t border-border lg:col-span-8 lg:border-t-0">
            {portfolioData.experiences.map((item) => (
              <li key={item.id} className="py-7 first:pt-0 last:pb-0">
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h3 className="text-base font-semibold text-foreground sm:text-[17px]">
                    {item.title}
                  </h3>
                  <span className="font-mono text-xs tabular-nums text-subtle-foreground">
                    {item.period}
                  </span>
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {item.organization} · {item.location}
                </p>

                <ul className="mt-3.5 space-y-2">
                  {item.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm leading-[1.7] text-muted-foreground"
                    >
                      <span
                        className="mt-2.5 h-px w-3 shrink-0 bg-border-strong"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
