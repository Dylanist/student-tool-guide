import { Bot, Boxes, FolderOpen, NotebookPen, Presentation, Search, ShieldCheck, Tag, type LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"

// A new category without an entry here gets the plain tag icon.
const icons: Record<string, LucideIcon> = {
  notes: NotebookPen,
  presentations: Presentation,
  research: Search,
  "document-organisation": FolderOpen,
  "ai-tools": Bot,
  "vpns-and-privacy": ShieldCheck,
  "misc-repos": Boxes,
}

export function CategoryIcon({ slug, className }: { slug: string; className?: string }) {
  const Icon = icons[slug] ?? Tag
  return <Icon aria-hidden="true" className={cn("size-4 shrink-0", className)} />
}
