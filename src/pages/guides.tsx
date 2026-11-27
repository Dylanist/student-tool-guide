import { Link } from "react-router-dom"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getTool, guides } from "@/data"

export function GuidesPage() {
  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold">Install guides</h1>
        <p className="text-sm text-muted-foreground">
          Step-by-step guides for {guides.length} tools, for Windows, macOS and Linux.
        </p>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2">
        {guides.map((guide) => (
          <li key={guide.slug}>
            <Link to={`/guide/${guide.slug}`} className="block h-full rounded-xl">
              <Card size="sm" className="h-full transition-colors hover:bg-muted/50">
                <CardHeader>
                  <CardTitle>{guide.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  {getTool(guide.tool)?.description}
                </CardContent>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
