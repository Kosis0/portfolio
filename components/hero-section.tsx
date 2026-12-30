import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { portfolioData, type GithubSnapshot } from "@/data/portfolio-data"
import { CopyEmailButton } from "@/components/copy-email-button"

interface HeroSectionProps {
  githubSnapshot: GithubSnapshot
}

export function HeroSection({ githubSnapshot }: HeroSectionProps) {
  const { personalInfo, contactInfo } = portfolioData

  return (
    <section id="top" className="mx-auto max-w-[1120px] px-5 pb-16 pt-14 sm:px-8 md:pb-24 md:pt-24">
      <div className="max-w-4xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle-foreground">
          {personalInfo.name} · {personalInfo.role}
        </p>

        <h1 className="mt-5 font-serif text-[clamp(2.5rem,6vw,4.75rem)] leading-[1.03] tracking-[-0.02em] text-foreground">
          Software engineer building across <em className="italic">Rust</em>,{" "}
          <em className="italic">TypeScript</em>, and <em className="italic">PostgreSQL</em>.
        </h1>
      </div>

      {/* Asymmetric 12-column Swiss Editorial Ledger */}
      <div className="mt-12 grid gap-10 border-t border-border pt-8 lg:grid-cols-12 lg:gap-12">
        <div className="min-w-0 space-y-5 lg:col-span-7">
          <p className="max-w-[60ch] text-[15px] leading-[1.75] text-muted-foreground sm:text-base">
            I&apos;m a Computer Science undergraduate at Afe Babalola University (graduating October 2027), currently leading the 4-developer frontend squad on the NACOS ABUAD Attendance system and interning at Gokly Oil &amp; Gas Services.
          </p>
          <p className="max-w-[60ch] text-[15px] leading-[1.75] text-muted-foreground sm:text-base">
            My work moves comfortably down the stack—from a 7-crate Rust/WASM movement engine with on-device vision (KINESIS v3) to realtime Supabase PostgreSQL ERPs (MONOLITH), multi-tenant commerce (Mercato), and embedded Arduino C++ telemetry.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
            <Link
              href="/resume"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
            >
              <span>Read Resume / CV</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <CopyEmailButton email={contactInfo.email} />

            <a
              href={contactInfo.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <span>GitHub (@{contactInfo.githubUser})</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <dl className="min-w-0 divide-y divide-border border-t border-border text-sm lg:col-span-5 lg:border-t-0">
          <div className="grid grid-cols-[92px_1fr] gap-3 py-3 first:pt-0 sm:grid-cols-[105px_1fr]">
            <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle-foreground">
              Currently
            </dt>
            <dd className="text-[13px] leading-relaxed text-foreground">
              Frontend Lead, NACOS ABUAD · SWE Intern, Gokly Oil &amp; Gas
            </dd>
          </div>
          <div className="grid grid-cols-[92px_1fr] gap-3 py-3 sm:grid-cols-[105px_1fr]">
            <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle-foreground">
              Education
            </dt>
            <dd className="text-[13px] leading-relaxed text-foreground">
              B.Sc. Computer Science, ABUAD · {personalInfo.graduation}
            </dd>
          </div>
          <div className="grid grid-cols-[92px_1fr] gap-3 py-3 sm:grid-cols-[105px_1fr]">
            <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle-foreground">
              Open To
            </dt>
            <dd className="text-[13px] leading-relaxed text-foreground">
              Full-Stack, Systems, Frontend &amp; Backend roles (Remote / Hybrid / Relocation)
            </dd>
          </div>
          <div className="grid grid-cols-[92px_1fr] gap-3 py-3 sm:grid-cols-[105px_1fr]">
            <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle-foreground">
              GitHub
            </dt>
            <dd className="font-mono text-[12px] leading-relaxed text-muted-foreground">
              {githubSnapshot.publicRepos} public repos · {githubSnapshot.liveDeploymentsCount} live apps · updated{" "}
              {githubSnapshot.latestPushLabel}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
