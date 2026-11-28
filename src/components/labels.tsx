import type { ReactNode } from "react"
import { CalendarCheck, ExternalLink, Info, TriangleAlert } from "lucide-react"
import { Link } from "react-router-dom"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { labelText, type Label, type Tool } from "@/data"
import { cn } from "@/lib/utils"

/** The GitHub mark, from GitHub's own Octicons set. */
export function GitHubMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor" className={cn("size-4", className)}>
      <path d="M6.766 11.328c-2.063-.25-3.516-1.734-3.516-3.656 0-.781.281-1.625.75-2.188-.203-.515-.172-1.609.063-2.062.625-.078 1.468.25 1.968.703.594-.187 1.219-.281 1.985-.281.765 0 1.39.094 1.953.265.484-.437 1.344-.765 1.969-.687.218.422.25 1.515.046 2.047.5.593.766 1.39.766 2.203 0 1.922-1.453 3.375-3.547 3.64.531.344.89 1.094.89 1.954v1.625c0 .468.391.734.86.547C13.781 14.359 16 11.53 16 8.03 16 3.61 12.406 0 7.984 0 3.563 0 0 3.61 0 8.031a7.88 7.88 0 0 0 5.172 7.422c.422.156.828-.125.828-.547v-1.25c-.219.094-.5.156-.75.156-1.031 0-1.64-.562-2.078-1.609-.172-.422-.36-.672-.719-.719-.187-.015-.25-.093-.25-.187 0-.188.313-.328.625-.328.453 0 .844.281 1.25.86.313.452.64.655 1.031.655s.641-.14 1-.5c.266-.265.47-.5.657-.656" />
    </svg>
  )
}

/**
 * Keep is a filled chip. Use with caution is an outlined chip with a warning sign,
 * and it links to the part of the Explainer that says what the labels mean.
 */
export function LabelChip({ label, className }: { label: Label; className?: string }) {
  if (label === "keep") {
    return <Badge className={cn("h-8 px-3", className)}>{labelText.keep}</Badge>
  }
  return (
    <Badge
      asChild
      variant="outline"
      className={cn("h-8 border-foreground/50 px-3 hover:bg-muted", className)}
    >
      <Link to="/learn?section=labels" title="What does Use with caution mean?">
        <TriangleAlert aria-hidden="true" />
        {labelText.caution}
      </Link>
    </Badge>
  )
}

export function LicenceBadge({ tool }: { tool: Pick<Tool, "licence" | "licenceColour"> }) {
  return (
    <Badge
      className={cn(
        "h-auto min-h-6 border-transparent px-2.5 text-left whitespace-normal text-foreground",
        tool.licenceColour === "blue" ? "bg-label-paid" : "bg-label-open",
      )}
    >
      {tool.licence}
    </Badge>
  )
}

/**
 * A small info button that explains what a licence is. It opens on click, on tap
 * and from the keyboard (Enter or Space), and links to the Explainer.
 */
export function LicenceInfo({ className }: { className?: string }) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Licence help"
          className={cn("size-7 rounded-full text-muted-foreground hover:text-foreground", className)}
        >
          <Info aria-hidden="true" />
        </Button>
      </PopoverTrigger>
      <PopoverContent side="top" className="w-64">
        <p>Licence: the creator's rules for how you can use this tool.</p>
        <Link to="/learn?section=licence" className="w-fit font-medium underline underline-offset-4">
          What is a licence?
        </Link>
      </PopoverContent>
    </Popover>
  )
}

/** The licence badge with its info button next to it. */
export function LicenceWithInfo({ tool }: { tool: Pick<Tool, "licence" | "licenceColour"> }) {
  return (
    <span className="inline-flex items-center gap-0.5">
      <LicenceBadge tool={tool} />
      <LicenceInfo className="relative z-10" />
    </span>
  )
}

export function UpdatedChip() {
  return (
    <Badge variant="secondary" className="h-6 px-2.5">
      <CalendarCheck aria-hidden="true" />
      Updated within 12 months
    </Badge>
  )
}

export function OutLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 underline underline-offset-4 break-all"
    >
      {children}
      <ExternalLink aria-hidden="true" className="size-3 shrink-0" />
    </a>
  )
}
