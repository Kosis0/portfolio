"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { CommandPalette } from "@/components/command-palette"
import { ThemeToggle } from "@/components/theme-toggle"

const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Writing", href: "/#writing" },
  { label: "Resume", href: "/resume" },
]

function useWatTime() {
  const [time, setTime] = useState<string>("")

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Africa/Lagos",
        hour12: false,
      }).format(new Date())

    setTime(format())
    const id = window.setInterval(() => setTime(format()), 30_000)
    return () => window.clearInterval(id)
  }, [])

  return time
}

export function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const watTime = useWatTime()

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        setPaletteOpen((prev) => !prev)
      }
      if (event.key === "Escape" && mobileOpen) {
        setMobileOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [mobileOpen])

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between px-5 sm:px-8">
          <div className="flex items-baseline gap-4">
            <Link
              href="/"
              className="font-serif text-[22px] leading-none tracking-tight text-foreground transition-colors hover:text-accent"
            >
              Kosi Udeh
            </Link>
            {watTime && (
              <span className="hidden font-mono text-[11px] tabular-nums text-subtle-foreground sm:inline">
                Lagos · {watTime} WAT
              </span>
            )}
          </div>

          <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              aria-label="Open command menu (Ctrl+K)"
              className="hidden items-center gap-1.5 rounded-md border border-border px-2 py-1 font-mono text-[11px] text-subtle-foreground transition-colors hover:border-border-strong hover:text-foreground sm:inline-flex"
            >
              <span>⌘K</span>
            </button>

            <ThemeToggle />

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              className="ml-1 inline-flex items-center rounded-md border border-border px-2.5 py-1 font-mono text-xs text-foreground md:hidden"
            >
              {mobileOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="border-t border-border bg-background px-5 py-4 md:hidden"
          >
            <div className="flex flex-col divide-y divide-border">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-sm font-medium text-foreground transition-colors hover:text-accent"
                >
                  {link.label}
                </Link>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false)
                  setPaletteOpen(true)
                }}
                className="py-3 text-left font-mono text-xs text-muted-foreground"
              >
                Command Menu (⌘K)
              </button>
            </div>
          </nav>
        )}
      </header>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  )
}
