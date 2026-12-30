"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"

interface CopyEmailButtonProps {
  email: string
  variant?: "inline" | "button"
  className?: string
}

export function CopyEmailButton({
  email,
  variant = "inline",
  className = "",
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  if (variant === "button") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        aria-live="polite"
        className={`inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-surface px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-surface-subtle ${className}`}
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
            <span>Copy email</span>
          </>
        )}
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className={`group inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent ${className}`}
    >
      <span>{copied ? "Copied to clipboard" : email}</span>
      {copied ? (
        <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
      ) : (
        <Copy
          className="h-3.5 w-3.5 text-subtle-foreground transition-colors group-hover:text-accent"
          aria-hidden="true"
        />
      )}
    </button>
  )
}
