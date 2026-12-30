"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import {
  portfolioData,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio-data"
import { ProjectModal } from "@/components/project-modal"

type FilterOption = "All" | ProjectCategory

const filterCategories: FilterOption[] = [
  "All",
  "Systems & AI",
  "Full-Stack & Cloud",
  "Frontend & Product",
  "Leadership & Embedded",
]

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<FilterOption>("All")
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  const byId = useMemo(
    () => new Map(portfolioData.projects.map((p) => [p.id, p])),
    []
  )

  const kinesis = byId.get("kinesis-v3")!
  const monolith = byId.get("monolith-erp")!
  const nacos = byId.get("nacos-attendance")!
  const specwise = byId.get("specwise")!
  const mercato = byId.get("mercato")!

  const counts = useMemo(() => {
    const map: Record<FilterOption, number> = {
      All: portfolioData.projects.length,
      "Systems & AI": 0,
      "Full-Stack & Cloud": 0,
      "Frontend & Product": 0,
      "Leadership & Embedded": 0,
    }
    for (const p of portfolioData.projects) {
      map[p.category] += 1
    }
    return map
  }, [])

  const archiveProjects = useMemo(() => {
    if (activeCategory === "All") return portfolioData.projects
    return portfolioData.projects.filter((p) => p.category === activeCategory)
  }, [activeCategory])

  return (
    <section id="work" className="border-t border-border">
      <div className="mx-auto max-w-[1120px] px-5 py-16 sm:px-8 md:py-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle-foreground">
              Selected Work
            </p>
            <h2 className="mt-2 font-serif text-3xl tracking-tight text-foreground sm:text-5xl">
              Shipped systems &amp; live software
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Real production interfaces, open-source repositories, and squad leadership—click any entry for architecture notes and trade-offs.
          </p>
        </div>

        {/* 01 — KINESIS v3 (Real Rust Workspace Specimen) */}
        <article className="mt-14 grid gap-8 border-t border-border pt-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="min-w-0 lg:col-span-5">
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-2xl italic text-accent">01</span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle-foreground">
                {kinesis.category} · {kinesis.year}
              </span>
            </div>
            <h3 className="mt-3 font-serif text-3xl leading-tight text-foreground sm:text-4xl">
              {kinesis.title}
            </h3>
            <p className="mt-2 text-sm font-medium text-foreground/90">
              {kinesis.tagline}
            </p>
            <p className="mt-4 text-sm leading-[1.75] text-muted-foreground">
              {kinesis.summary}
            </p>

            <p className="mt-5 font-mono text-[11px] leading-relaxed text-subtle-foreground">
              {kinesis.stack.join(" · ")}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => setSelectedProject(kinesis)}
                className="text-sm font-medium text-foreground underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
              >
                Architecture notes
              </button>
              <Link
                href="/writing/kinesis-rust-wasm-engine"
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Read essay
              </Link>
              <a
                href={kinesis.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                <span>{kinesis.repoLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <figure className="min-w-0 lg:col-span-7">
            <div className="border border-border bg-surface p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3 font-mono text-[11px] text-subtle-foreground">
                <span>Kosis0/kinesis-rehab · Cargo.toml</span>
                <span>Rust + WASM · Tauri v2</span>
              </div>
              <pre className="mt-4 overflow-x-auto font-mono text-[11.5px] leading-[1.85] text-foreground/90">
                <code>{`crates/
├── kinesis-ik      # Rigid-bone IK · joint clamps
├── kinesis-core    # Biomechanics · Native + WASM
├── kinesis-rx      # Silbernagel dosing · PROMs · QR
├── kinesis-sim     # 5 synthetic clinical personas
├── kinesis-vault   # XChaCha20-Poly1305 · HMAC audit
├── kinesis-fhir    # HL7 FHIR R4 · SOAP HTML export
└── kinesis-speech  # cpal ring · EnergyVad · OS TTS`}</code>
              </pre>
              <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-border pt-4 sm:grid-cols-4">
                {kinesis.metrics.map((m) => (
                  <div key={m.label}>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
                      {m.label}
                    </dt>
                    <dd className="mt-0.5 font-mono text-xs font-medium text-foreground">
                      {m.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <figcaption className="mt-2.5 font-mono text-[11px] text-subtle-foreground">
              Fig. 01 — Single pure-Rust workspace compiled to native desktop and browser Vision Web Worker.
            </figcaption>
          </figure>
        </article>

        {/* 02 — MONOLITH ERP (Real Live Screenshot) */}
        <article className="mt-16 grid gap-8 border-t border-border pt-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <figure className="order-2 min-w-0 lg:order-1 lg:col-span-7">
            <div className="border border-border bg-surface-subtle p-2 sm:p-3">
              <img
                src={monolith.image}
                alt="MONOLITH Enterprise ERP live application interface"
                className="h-auto w-full border border-border object-cover"
              />
            </div>
            <figcaption className="mt-2.5 flex items-center justify-between font-mono text-[11px] text-subtle-foreground">
              <span>Fig. 02 — Live production deployment at company-portal-kosi.vercel.app</span>
              <span>13 Postgres Tables · 5-Tier RBAC</span>
            </figcaption>
          </figure>

          <div className="order-1 min-w-0 lg:order-2 lg:col-span-5">
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-2xl italic text-accent">02</span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle-foreground">
                {monolith.category} · {monolith.year}
              </span>
            </div>
            <h3 className="mt-3 font-serif text-3xl leading-tight text-foreground sm:text-4xl">
              {monolith.title}
            </h3>
            <p className="mt-2 text-sm font-medium text-foreground/90">
              {monolith.tagline}
            </p>
            <p className="mt-4 text-sm leading-[1.75] text-muted-foreground">
              {monolith.summary}
            </p>

            <p className="mt-5 font-mono text-[11px] leading-relaxed text-subtle-foreground">
              {monolith.stack.join(" · ")}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-5">
              <a
                href={monolith.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-foreground underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
              >
                <span>Visit live app</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setSelectedProject(monolith)}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Architecture notes
              </button>
              <a
                href={monolith.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                <span>Source</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </article>

        {/* 03 — NACOS ABUAD Attendance (Real Dual Mobile Screens) */}
        <article className="mt-16 grid gap-8 border-t border-border pt-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="min-w-0 lg:col-span-5">
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-2xl italic text-accent">03</span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle-foreground">
                Frontend Lead · 4-Dev Squad · {nacos.year}
              </span>
            </div>
            <h3 className="mt-3 font-serif text-3xl leading-tight text-foreground sm:text-4xl">
              {nacos.title}
            </h3>
            <p className="mt-2 text-sm font-medium text-foreground/90">
              {nacos.tagline}
            </p>
            <p className="mt-4 text-sm leading-[1.75] text-muted-foreground">
              {nacos.summary}
            </p>

            <p className="mt-5 font-mono text-[11px] leading-relaxed text-subtle-foreground">
              {nacos.stack.join(" · ")}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => setSelectedProject(nacos)}
                className="text-sm font-medium text-foreground underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
              >
                Leadership &amp; architecture notes
              </button>
              <span className="font-mono text-xs text-subtle-foreground">
                NacosAbuad/Nacos-Attendance (Private)
              </span>
            </div>
          </div>

          <figure className="min-w-0 lg:col-span-7">
            <div className="grid grid-cols-2 gap-4 border border-border bg-surface-subtle p-4 sm:gap-6 sm:p-6">
              <div className="overflow-hidden border border-border bg-surface shadow-sm">
                <img
                  src={nacos.image}
                  alt="NACOS ABUAD student attendance home screen"
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="overflow-hidden border border-border bg-surface shadow-sm">
                <img
                  src={nacos.secondaryImage}
                  alt="NACOS ABUAD 60m GPS geofence check-in verification screen"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
            <figcaption className="mt-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-subtle-foreground">
              <span>Fig. 03 — Student home &amp; 60m Haversine GPS geofence verification flow</span>
              <span>React 18 · TypeScript · Vite PWA</span>
            </figcaption>
          </figure>
        </article>

        {/* 04 — Live Deployed Web Platforms (Specwise & Mercato 2-Up Real Screenshots) */}
        <div className="mt-16 border-t border-border pt-10">
          <div className="flex items-baseline gap-3">
            <span className="font-serif text-2xl italic text-accent">04</span>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle-foreground">
              Additional Live Deployments · 2026
            </span>
          </div>

          <div className="mt-6 grid gap-10 md:grid-cols-2">
            {[specwise, mercato].map((proj) => (
              <article key={proj.id} className="flex flex-col justify-between">
                <div>
                  <div className="border border-border bg-surface-subtle p-2">
                    <img
                      src={proj.image}
                      alt={`${proj.title} live web application screenshot`}
                      className="aspect-[16/10] w-full border border-border object-cover object-top"
                    />
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-3">
                    <h3 className="font-serif text-2xl text-foreground sm:text-3xl">
                      {proj.title}
                    </h3>
                    <span className="font-mono text-[11px] text-subtle-foreground">
                      {proj.category}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-[1.7] text-muted-foreground">
                    {proj.summary}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-5 border-t border-border pt-3.5">
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-foreground underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
                    >
                      <span>Live app</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(proj)}
                    className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    Case study
                  </button>
                  {proj.repoUrl && (
                    <a
                      href={proj.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <span>Source</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Complete Systems Archive Index Table (Swiss / Rauno Style) */}
        <div className="mt-20 border-t border-border pt-12">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle-foreground">
                Complete Index ({portfolioData.projects.length} Systems)
              </p>
              <h3 className="mt-1.5 font-serif text-2xl text-foreground sm:text-3xl">
                Full engineering archive
              </h3>
            </div>

            <div
              role="group"
              aria-label="Filter archive by domain"
              className="flex flex-wrap gap-x-5 gap-y-2"
            >
              {filterCategories.map((category) => {
                const active = activeCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveCategory(category)}
                    className={`pb-1 font-mono text-xs transition-colors ${
                      active
                        ? "border-b border-accent font-medium text-foreground"
                        : "text-subtle-foreground hover:text-foreground"
                    }`}
                  >
                    {category}{" "}
                    <span className="text-[10px] opacity-70">({counts[category]})</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-6 divide-y divide-border border-y border-border">
            {archiveProjects.map((project) => (
              <div
                key={project.id}
                className="group grid gap-2 py-4 transition-colors hover:bg-surface-subtle/60 md:grid-cols-[72px_210px_1fr_auto] md:items-baseline md:gap-6 md:px-2"
              >
                <span className="font-mono text-xs tabular-nums text-subtle-foreground">
                  {project.year}
                </span>

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="text-left text-[15px] font-semibold text-foreground transition-colors group-hover:text-accent"
                >
                  {project.shortTitle}
                </button>

                <div className="min-w-0">
                  <p className="text-sm text-muted-foreground">{project.tagline}</p>
                  <p className="mt-1 font-mono text-[11px] text-subtle-foreground">
                    {project.stack.slice(0, 4).join(" · ")}
                  </p>
                </div>

                <div className="mt-2 flex shrink-0 items-center gap-4 font-mono text-xs md:mt-0 md:justify-end">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    Details
                  </button>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <span>Code</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-[11px] text-subtle-foreground">
                      {project.visibility === "private-org" ? "Org Repo" : "Private"}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
