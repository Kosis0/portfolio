import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { portfolioData } from "@/data/portfolio-data"

export function WritingSection() {
  return (
    <section id="writing" className="border-t border-border">
      <div className="mx-auto max-w-[1120px] px-5 py-16 sm:px-8 md:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="space-y-3 lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle-foreground">
              Writing
            </p>
            <h2 className="font-serif text-3xl leading-tight text-foreground sm:text-4xl">
              Engineering notes
            </h2>
            <p className="text-sm leading-[1.75] text-muted-foreground">
              Short technical essays documenting architecture trade-offs from KINESIS v3, Agentic OS v2, Mercato, and MONOLITH.
            </p>
          </div>

          <div className="divide-y divide-border border-y border-border lg:col-span-8">
            {portfolioData.notes.map((note) => (
              <Link
                key={note.slug}
                href={`/writing/${note.slug}`}
                className="group block py-6 transition-colors hover:bg-surface-subtle/50 sm:px-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-subtle-foreground">
                  <span>{note.category}</span>
                  <span>
                    {note.date} · {note.readTime}
                  </span>
                </div>
                <div className="mt-2 flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-2xl leading-snug text-foreground transition-colors group-hover:text-accent">
                    {note.title}
                  </h3>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-subtle-foreground transition-transform group-hover:translate-x-1 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-muted-foreground">
                  {note.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
