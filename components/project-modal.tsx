"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, X } from "lucide-react"
import type { ProjectItem } from "@/data/portfolio-data"

interface ProjectModalProps {
  project: ProjectItem | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const mouseDownOnBackdropRef = useRef(false)
  const [renderedProject, setRenderedProject] = useState<ProjectItem | null>(project)

  useEffect(() => {
    if (project) {
      setRenderedProject(project)
    }
  }, [project])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (project) {
      if (!dialog.open) {
        dialog.showModal()
      }
    } else if (dialog.open) {
      dialog.close()
    }
  }, [project])

  // Safari light-dismiss fallback when native `closedby="any"` is unsupported
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if ("closedBy" in HTMLDialogElement.prototype) return

    function isOutside(event: MouseEvent): boolean {
      if (!dialog) return false
      const rect = dialog.getBoundingClientRect()
      return !(
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
      )
    }

    function onMouseDown(event: MouseEvent) {
      mouseDownOnBackdropRef.current = event.target === dialog && isOutside(event)
    }

    function onClick(event: MouseEvent) {
      if (mouseDownOnBackdropRef.current && event.target === dialog && isOutside(event)) {
        dialog?.close()
      }
      mouseDownOnBackdropRef.current = false
    }

    dialog.addEventListener("mousedown", onMouseDown)
    dialog.addEventListener("click", onClick)
    return () => {
      dialog.removeEventListener("mousedown", onMouseDown)
      dialog.removeEventListener("click", onClick)
    }
  }, [])

  const active = project ?? renderedProject

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby={active ? `case-study-title-${active.id}` : undefined}
      onClose={() => {
        onClose()
      }}
      className="editorial-dialog shadow-2xl"
    >
      {active && (
        <div className="flex max-h-[min(88dvh,calc(100dvh-2rem))] flex-col">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-5 sm:px-8">
            <div className="space-y-1">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle-foreground">
                {active.category} · {active.year} · {active.visibilityLabel}
              </p>
              <h2
                id={`case-study-title-${active.id}`}
                className="font-serif text-3xl leading-tight text-foreground sm:text-4xl"
              >
                {active.title}
              </h2>
              <p className="text-sm text-muted-foreground">
                {active.role} — {active.tagline}
              </p>
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close case study"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Scrollable Dossier Body */}
          <div className="overflow-y-auto overscroll-contain px-6 py-6 sm:px-8">
            {active.image && (
              <div className="mb-6 overflow-hidden border border-border bg-surface-subtle p-2">
                {active.secondaryImage ? (
                  <div className="grid grid-cols-2 gap-3 bg-surface-subtle p-3">
                    <img
                      src={active.image}
                      alt={`${active.title} primary screen`}
                      className="mx-auto max-h-72 w-auto border border-border object-contain shadow-sm"
                    />
                    <img
                      src={active.secondaryImage}
                      alt={`${active.title} geofence screen`}
                      className="mx-auto max-h-72 w-auto border border-border object-contain shadow-sm"
                    />
                  </div>
                ) : (
                  <img
                    src={active.image}
                    alt={`${active.title} live application screenshot`}
                    className="h-auto w-full border border-border object-cover"
                  />
                )}
              </div>
            )}

            {active.metrics.length > 0 && (
              <dl className="mb-7 grid grid-cols-2 gap-4 border-y border-border py-4 sm:grid-cols-4">
                {active.metrics.map((metric) => (
                  <div key={metric.label}>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle-foreground">
                      {metric.label}
                    </dt>
                    <dd className="mt-1 font-mono text-xs font-medium text-foreground">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            <div className="space-y-6">
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle-foreground">
                  Problem
                </h3>
                <p className="mt-2 text-sm leading-[1.75] text-foreground/90">
                  {active.problem}
                </p>
              </div>

              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle-foreground">
                  Architecture
                </h3>
                <ul className="mt-2.5 space-y-2.5">
                  {active.architecture.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-[1.7] text-foreground/90"
                    >
                      <span className="mt-2.5 h-px w-3 shrink-0 bg-border-strong" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-subtle-foreground">
                  Engineering Trade-Offs
                </h3>
                <ul className="mt-2.5 space-y-2.5">
                  {active.decisions.map((decision) => (
                    <li
                      key={decision}
                      className="border-l-2 border-border-strong pl-4 text-sm leading-[1.7] text-muted-foreground"
                    >
                      {decision}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-border pt-4">
                <p className="font-mono text-xs text-subtle-foreground">
                  <span className="uppercase tracking-[0.12em]">Stack:</span>{" "}
                  <span className="text-foreground">{active.stack.join(" · ")}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-6 py-3.5 sm:px-8">
            <div className="flex flex-wrap items-center gap-5">
              {active.liveUrl && (
                <a
                  href={active.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-foreground underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
                >
                  <span>Visit live app</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              {active.repoUrl ? (
                <a
                  href={active.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span>{active.repoLabel ?? "Source"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span className="font-mono text-xs text-subtle-foreground">
                  {active.repoLabel ?? active.visibilityLabel}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="font-mono text-xs text-subtle-foreground transition-colors hover:text-foreground"
            >
              Close [Esc]
            </button>
          </div>
        </div>
      )}
    </dialog>
  )
}
