import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { portfolioData } from "@/data/portfolio-data"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

interface WritingPageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return portfolioData.notes.map((note) => ({ slug: note.slug }))
}

export async function generateMetadata({ params }: WritingPageProps): Promise<Metadata> {
  const { slug } = await params
  const note = portfolioData.notes.find((n) => n.slug === slug)
  if (!note) {
    return { title: "Note Not Found" }
  }
  return {
    title: note.title,
    description: note.summary,
  }
}

export default async function WritingDetailPage({ params }: WritingPageProps) {
  const { slug } = await params
  const note = portfolioData.notes.find((n) => n.slug === slug)

  if (!note) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      <main className="mx-auto max-w-[740px] px-5 py-12 sm:px-8 md:py-20">
        <Link
          href="/#writing"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-subtle-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Engineering Notes</span>
        </Link>

        <article className="mt-10">
          <header className="space-y-4 border-b border-border pb-8">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-subtle-foreground">
              <span>{note.category}</span>
              <span>·</span>
              <span>{note.date}</span>
              <span>·</span>
              <span>{note.readTime}</span>
            </div>

            <h1 className="font-serif text-4xl leading-[1.08] tracking-tight text-foreground sm:text-5xl">
              {note.title}
            </h1>

            <p className="text-base leading-[1.75] text-muted-foreground">
              {note.summary}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <p className="font-mono text-xs text-subtle-foreground">
                {note.stack.join(" · ")}
              </p>

              <a
                href={note.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-foreground underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
              >
                <span>{note.repoLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </header>

          <div className="mt-10 space-y-10">
            {note.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-serif text-2xl leading-snug text-foreground sm:text-3xl">
                  {section.heading}
                </h2>

                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-[15px] leading-[1.8] text-foreground/90 sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}

                {section.diagram && (
                  <pre className="overflow-x-auto border border-border bg-surface p-5 font-mono text-xs leading-relaxed text-foreground">
                    <code>{section.diagram}</code>
                  </pre>
                )}

                {section.bullets && (
                  <ul className="space-y-2.5 pt-1">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-[15px] leading-[1.75] text-muted-foreground"
                      >
                        <span
                          className="mt-2.5 h-px w-3 shrink-0 bg-border-strong"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <section className="border-y border-border py-6">
              <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                Key Takeaways
              </h2>
              <ul className="mt-3 space-y-2">
                {note.takeaways.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-[1.75] text-foreground/90"
                  >
                    <span
                      className="mt-2.5 h-px w-3 shrink-0 bg-accent"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  )
}
