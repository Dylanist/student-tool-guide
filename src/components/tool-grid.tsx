import { Link } from "react-router-dom"

import { LabelChip, LicenceWithInfo, UpdatedChip } from "@/components/labels"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { HoverEffect } from "@/components/ui/card-hover-effect"
import { updatedWithin12Months, type Tool } from "@/data"

function ToolCard({ tool }: { tool: Tool }) {
  return (
    <Card size="sm" className="relative h-full">
      <CardHeader>
        <CardTitle>
          {/* The link covers the whole card, so the card is one click target. */}
          <Link
            to={`/tool/${tool.slug}`}
            className="outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-2 focus-visible:after:ring-ring"
          >
            {tool.name}
          </Link>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        <p>{tool.description}</p>
        <div className="flex flex-wrap gap-1.5">
          <LabelChip label={tool.label} className="relative z-10" />
          <LicenceWithInfo tool={tool} />
          {updatedWithin12Months(tool) && <UpdatedChip />}
        </div>
        {tool.replaces && <p className="text-muted-foreground">Free alternative to {tool.replaces}</p>}
      </CardContent>
    </Card>
  )
}

export function ToolGrid({ items }: { items: Tool[] }) {
  return (
    <HoverEffect
      className="-m-1.5"
      items={items.map((tool) => ({ key: tool.slug, children: <ToolCard tool={tool} /> }))}
    />
  )
}
