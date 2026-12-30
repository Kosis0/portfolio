import Link from "next/link"
import { ArrowUp, ArrowUpRight } from "lucide-react"
import { portfolioData } from "@/data/portfolio-data"
import { CopyEmailButton } from "@/components/copy-email-button"

export function Footer() {
  const { personalInfo, contactInfo } = portfolioData

  return (
    <footer id="contact" className="border-t border-border">
      <div className="mx-auto max-w-[1120px] px-5 py-16 sm:px-8 md:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle-foreground">
              Get in touch
            </p>
            <h2 className="font-serif text-3xl leading-tight text-foreground sm:text-5xl">
              Open for software engineering roles, internships &amp; technical collaborations.
            </h2>
            <p className="max-w-lg text-sm leading-[1.75] text-muted-foreground">
              Based in {personalInfo.location}, working smoothly with remote teams worldwide. Reach out directly by email or WhatsApp.
            </p>
          </div>

          <div className="space-y-4 lg:col-span-5 lg:justify-self-end lg:text-right">
            <div>
              <CopyEmailButton email={contactInfo.email} />
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground lg:justify-end">
              <Link
                href="/resume"
                className="transition-colors hover:text-foreground"
              >
                Resume / CV
              </Link>
              <a
                href={contactInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 transition-colors hover:text-foreground"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={contactInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 transition-colors hover:text-foreground"
              >
                <span>WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={contactInfo.telHref}
                className="transition-colors hover:text-foreground"
              >
                {contactInfo.phone}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 font-mono text-[11px] text-subtle-foreground sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {personalInfo.legalName} · Next.js 15, React 19 &amp; Tailwind CSS v4
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
