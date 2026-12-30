import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Navigation } from "@/components/navigation"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="mx-auto flex max-w-xl flex-col items-start px-5 py-28 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-subtle-foreground">
          HTTP 404
        </p>
        <h1 className="mt-3 font-serif text-4xl text-foreground sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          The route you requested does not exist. Return to the index or open the printable CV directly.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Return home</span>
          </Link>
          <Link
            href="/resume"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Open Resume / CV
          </Link>
        </div>
      </main>
    </div>
  )
}
