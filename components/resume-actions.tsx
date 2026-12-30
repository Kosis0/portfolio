"use client"

import Link from "next/link"
import { ArrowLeft, Printer } from "lucide-react"
import { CopyEmailButton } from "@/components/copy-email-button"
import { ThemeToggle } from "@/components/theme-toggle"

interface ResumeActionsProps {
  email: string
}

export function ResumeActions({ email }: ResumeActionsProps) {
  return (
    <div className="print:hidden sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <CopyEmailButton email={email} variant="button" />
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-md bg-foreground px-3.5 py-1.5 text-xs font-medium text-background transition-opacity hover:opacity-90"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Print / Save PDF</span>
          </button>
          <ThemeToggle />
        </div>
      </div>
    </div>
  )
}
