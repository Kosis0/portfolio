import type { Metadata } from "next"
import { portfolioData } from "@/data/portfolio-data"
import { ResumeActions } from "@/components/resume-actions"

export const metadata: Metadata = {
  title: "Resume / CV",
  description:
    "ATS-friendly printable curriculum vitae of Kosi Udeh (Udeh Kosisochukwu Emmanuel) — Software Engineer, Frontend Lead @ NACOS ABUAD, B.Sc. Computer Science (Expected October 2027).",
}

export default function ResumePage() {
  const { personalInfo, contactInfo, capabilities, experiences, projects } = portfolioData
  const resumeProjects = projects.filter((p) => p.showOnResume)
  const workExperiences = experiences.filter((e) => e.type !== "Education")
  const education = experiences.find((e) => e.type === "Education")

  return (
    <div className="min-h-screen bg-background text-foreground">
      <ResumeActions email={contactInfo.email} />

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 print:p-0">
        <article className="print-sheet border border-border-strong bg-surface p-6 sm:p-10">
          {/* Header */}
          <header className="border-b border-border pb-5 print:pb-3">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
              <div>
                <h1 className="font-serif text-3xl tracking-tight text-foreground sm:text-4xl print:font-sans print:text-[18pt] print:font-bold">
                  {personalInfo.name}{" "}
                  <span className="font-sans text-base font-normal text-muted-foreground print:text-[11pt]">
                    ({personalInfo.legalName})
                  </span>
                </h1>
                <p className="mt-1 font-mono text-xs text-accent sm:text-sm print:text-foreground">
                  {personalInfo.role} · Open to Full-Time, Internship &amp; Remote Engineering Roles
                </p>
              </div>
              <p className="font-mono text-xs text-subtle-foreground">
                {personalInfo.location}
              </p>
            </div>

            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-muted-foreground print:text-[8.5pt]">
              <a href={contactInfo.mailto} className="hover:text-foreground">
                {contactInfo.email}
              </a>
              <span>·</span>
              <a href={contactInfo.telHref} className="hover:text-foreground">
                {contactInfo.phone}
              </a>
              <span>·</span>
              <a
                href={contactInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground"
              >
                github.com/{contactInfo.githubUser}
              </a>
              <span>·</span>
              <a
                href={contactInfo.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground"
              >
                {contactInfo.portfolioUrl.replace("https://", "")}
              </a>
            </div>
          </header>

          {/* Summary */}
          <section className="mt-5 print:mt-3.5">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground print:text-[9.5pt]">
              Summary
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground print:text-[9pt]">
              Software engineer and B.Sc. Computer Science undergraduate at Afe Babalola University (Expected October 2027). Frontend Lead for the cross-functional NACOS ABUAD Attendance team and Software Engineering Intern at Gokly Oil &amp; Gas Services. Experienced shipping compiled Rust/WASM &amp; Tauri v2 Edge-AI software, Next.js/React 19 web platforms, Python FastAPI backends, and Supabase PostgreSQL realtime systems.
            </p>
          </section>

          {/* Experience & Leadership */}
          <section className="mt-6 print:mt-4">
            <h2 className="border-b border-border pb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground print:text-[9.5pt]">
              Experience &amp; Leadership
            </h2>
            <div className="mt-3 space-y-4 print:space-y-2.5">
              {workExperiences.map((exp) => (
                <div key={exp.id} className="print-break-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-foreground print:text-[9.5pt]">
                      {exp.title}{" "}
                      <span className="font-normal text-muted-foreground">
                        — {exp.organization}
                      </span>
                    </h3>
                    <span className="font-mono text-xs text-subtle-foreground print:text-[8.5pt]">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs leading-relaxed text-muted-foreground sm:text-sm print:text-[8.75pt]">
                    {exp.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Selected Engineered Systems */}
          <section className="mt-6 print:mt-4">
            <h2 className="border-b border-border pb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground print:text-[9.5pt]">
              Selected Engineered Systems
            </h2>
            <div className="mt-3 space-y-3 print:space-y-2">
              {resumeProjects.map((project) => (
                <div key={project.id} className="print-break-avoid">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-foreground print:text-[9.5pt]">
                      {project.shortTitle}{" "}
                      <span className="font-mono text-xs font-normal text-subtle-foreground print:text-[8.5pt]">
                        ({project.stack.slice(0, 5).join(", ")})
                      </span>
                    </h3>
                    <span className="font-mono text-xs text-subtle-foreground print:text-[8pt]">
                      {project.liveLabel ?? project.repoLabel ?? project.year}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground sm:text-sm print:text-[8.75pt]">
                    {project.resumeBullet}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Skills */}
          <section className="mt-6 print-break-avoid print:mt-4">
            <h2 className="border-b border-border pb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground print:text-[9.5pt]">
              Technical Skills
            </h2>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-2 print:grid-cols-2 print:gap-1.5">
              {capabilities.map((group) => (
                <div key={group.id} className="text-xs leading-relaxed print:text-[8.5pt]">
                  <span className="font-semibold text-foreground">{group.title}: </span>
                  <span className="text-muted-foreground">{group.items.join(", ")}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          {education && (
            <section className="mt-6 print-break-avoid print:mt-4">
              <h2 className="border-b border-border pb-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground print:text-[9.5pt]">
                Education
              </h2>
              <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-foreground print:text-[9.5pt]">
                    {education.title} — {education.organization}
                  </h3>
                  <p className="mt-0.5 text-xs text-muted-foreground print:text-[8.5pt]">
                    {education.highlights[0]}
                  </p>
                </div>
                <span className="font-mono text-xs text-subtle-foreground print:text-[8.5pt]">
                  {education.period}
                </span>
              </div>
            </section>
          )}
        </article>
      </main>
    </div>
  )
}
