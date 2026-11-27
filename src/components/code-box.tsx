import { useEffect, useRef, useState } from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const buttonText = { idle: "Copy", copied: "Copied!", failed: "Copy failed" }

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [status, setStatus] = useState<keyof typeof buttonText>("idle")
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setStatus("copied")
    } catch {
      setStatus("failed")
    }
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setStatus("idle"), 2000)
  }

  return (
    <Button
      type="button"
      variant="outline"
      onClick={copy}
      aria-label={status === "idle" ? label : buttonText[status]}
      className="h-9 min-w-[5.5rem] shrink-0"
    >
      <span aria-live="polite">{buttonText[status]}</span>
    </Button>
  )
}

/** A code box with a Copy button. Commands keep their exact spacing and line breaks. */
export function CodeBox({ text, label = "Copy command", className }: { text: string; label?: string; className?: string }) {
  return (
    <div className={cn("flex items-start gap-2 rounded-lg border bg-muted/60 p-1.5 pl-3", className)}>
      <pre className="min-w-0 flex-1 overflow-x-auto py-1.5 font-mono text-sm leading-relaxed">
        <code>{text}</code>
      </pre>
      <CopyButton text={text} label={label} />
    </div>
  )
}
