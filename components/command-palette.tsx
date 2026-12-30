"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import { ArrowUpRight, Copy, FileText, Moon, Search, Sun, Terminal, X } from "lucide-react"
import { portfolioData } from "@/data/portfolio-data"

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
}

interface PaletteItem {
  id: string
  group: "Navigation" | "Projects" | "Writing" | "Actions"
  label: string
  meta: string
  action: () => void
  external?: boolean
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()
  const { resolvedTheme, setTheme } = useTheme()
  const [query, setQuery] = useState("")
  const [copiedNotice, setCopiedNotice] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open) {
      setQuery("")
      if (!dialog.open) {
        dialog.showModal()
      }
      requestAnimationFrame(() => inputRef.current?.focus())
    } else if (dialog.open) {
      dialog.close()
    }
  }, [open])

  // Safari light-dismiss fallback when `closedby="any"` is unsupported
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if ("closedBy" in HTMLDialogElement.prototype) return

    function handleClick(event: MouseEvent) {
      if (!dialog || event.target !== dialog) return
      const rect = dialog.getBoundingClientRect()
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
      if (!inside) dialog.close()
    }

    dialog.addEventListener("click", handleClick)
    return () => dialog.removeEventListener("click", handleClick)
  }, [])

  const items = useMemo<PaletteItem[]>(() => {
    const go = (href: string) => {
      dialogRef.current?.close()
      router.push(href)
    }

    const openUrl = (url: string) => {
      dialogRef.current?.close()
      window.open(url, "_blank", "noopener,noreferrer")
    }

    const nav: PaletteItem[] = [
      { id: "nav-work", group: "Navigation", label: "Selected Work", meta: "/#work", action: () => go("/#work") },
      { id: "nav-exp", group: "Navigation", label: "Experience & Education", meta: "/#experience", action: () => go("/#experience") },
      { id: "nav-writing", group: "Navigation", label: "Engineering Notes", meta: "/#writing", action: () => go("/#writing") },
      { id: "nav-resume", group: "Navigation", label: "Printable Resume / CV", meta: "/resume", action: () => go("/resume") },
    ]

    const actions: PaletteItem[] = [
      {
        id: "act-email",
        group: "Actions",
        label: copiedNotice ? "Email copied to clipboard" : `Copy ${portfolioData.contactInfo.email}`,
        meta: "Clipboard",
        action: async () => {
          try {
            await navigator.clipboard.writeText(portfolioData.contactInfo.email)
            setCopiedNotice(true)
            window.setTimeout(() => {
              setCopiedNotice(false)
              dialogRef.current?.close()
            }, 900)
          } catch {
            window.location.href = portfolioData.contactInfo.mailto
          }
        },
      },
      {
        id: "act-theme",
        group: "Actions",
        label: resolvedTheme === "dark" ? "Switch to light paper theme" : "Switch to dark ink theme",
        meta: "Theme",
        action: () => {
          setTheme(resolvedTheme === "dark" ? "light" : "dark")
          dialogRef.current?.close()
        },
      },
      {
        id: "act-github",
        group: "Actions",
        label: "Open GitHub (@Kosis0)",
        meta: "github.com/Kosis0",
        external: true,
        action: () => openUrl(portfolioData.contactInfo.githubUrl),
      },
    ]

    const projectItems: PaletteItem[] = portfolioData.projects.map((p) => ({
      id: `proj-${p.id}`,
      group: "Projects",
      label: p.shortTitle,
      meta: p.liveUrl ? "Live Demo" : p.repoLabel ?? p.visibilityLabel,
      external: Boolean(p.liveUrl || p.repoUrl),
      action: () => {
        if (p.liveUrl) openUrl(p.liveUrl)
        else if (p.repoUrl) openUrl(p.repoUrl)
        else go("/#work")
      },
    }))

    const noteItems: PaletteItem[] = portfolioData.notes.map((n) => ({
      id: `note-${n.slug}`,
      group: "Writing",
      label: n.title,
      meta: n.readTime,
      action: () => go(`/writing/${n.slug}`),
    }))

    return [...actions, ...nav, ...projectItems, ...noteItems]
  }, [copiedNotice, resolvedTheme, router, setTheme])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    )
  }, [items, query])

  const groups = useMemo(() => {
    const order: PaletteItem["group"][] = ["Actions", "Navigation", "Projects", "Writing"]
    return order
      .map((group) => ({
        group,
        items: filtered.filter((i) => i.group === group),
      }))
      .filter((g) => g.items.length > 0)
  }, [filtered])

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-label="Command menu"
      onClose={onClose}
      className="editorial-dialog command-dialog shadow-2xl"
    >
      <div className="flex max-h-[min(70dvh,28rem)] flex-col">
        <div className="flex items-center gap-2.5 border-b border-border px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-subtle-foreground" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a project, note, resume, or action..."
            className="w-full bg-transparent text-sm text-foreground placeholder:text-subtle-foreground focus:outline-none"
          />
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close command menu"
            className="rounded p-1 text-subtle-foreground transition-colors hover:text-foreground"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto overscroll-contain px-2 py-2">
          {groups.length === 0 ? (
            <p className="px-3 py-8 text-center font-mono text-xs text-subtle-foreground">
              No matching commands.
            </p>
          ) : (
            groups.map(({ group, items: groupItems }) => (
              <div key={group} className="mb-2 last:mb-0">
                <div className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
                  {group}
                </div>
                {groupItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={item.action}
                    className="flex w-full items-center justify-between gap-3 rounded-md px-3 py-2 text-left text-sm text-foreground transition-colors hover:bg-surface-subtle"
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      {item.id === "act-email" ? (
                        <Copy className="h-3.5 w-3.5 shrink-0 text-subtle-foreground" aria-hidden="true" />
                      ) : item.id === "act-theme" ? (
                        resolvedTheme === "dark" ? (
                          <Sun className="h-3.5 w-3.5 shrink-0 text-subtle-foreground" aria-hidden="true" />
                        ) : (
                          <Moon className="h-3.5 w-3.5 shrink-0 text-subtle-foreground" aria-hidden="true" />
                        )
                      ) : item.id === "nav-resume" ? (
                        <FileText className="h-3.5 w-3.5 shrink-0 text-subtle-foreground" aria-hidden="true" />
                      ) : (
                        <Terminal className="h-3.5 w-3.5 shrink-0 text-subtle-foreground" aria-hidden="true" />
                      )}
                      <span className="truncate">{item.label}</span>
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-subtle-foreground">
                      <span>{item.meta}</span>
                      {item.external && <ArrowUpRight className="h-3 w-3" aria-hidden="true" />}
                    </span>
                  </button>
                ))}
              </div>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border px-4 py-2 font-mono text-[10px] text-subtle-foreground">
          <span>Type to filter</span>
          <span>ESC to close</span>
        </div>
      </div>
    </dialog>
  )
}
