import { lazy, Suspense } from "react"
import { useParams } from "react-router-dom"

import { CategoryIcon } from "@/components/category-icon"
import { getCategory, getToolsInCategory } from "@/data"
import { NotFoundPage } from "@/pages/not-found"

// The hover animation is loaded only on category pages, so other pages stay small.
const ToolGrid = lazy(() =>
  import("@/components/tool-grid").then((module) => ({ default: module.ToolGrid })),
)

export function CategoryPage() {
  const { slug } = useParams()
  const category = getCategory(slug)

  if (!category) return <NotFoundPage />

  const items = getToolsInCategory(category.slug)

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h1 className="flex items-center gap-2 text-2xl font-semibold">
          <CategoryIcon slug={category.slug} className="size-6" />
          {category.name}
        </h1>
        <p className="text-sm text-muted-foreground">
          {items.length} {items.length === 1 ? "tool" : "tools"}
        </p>
      </div>
      <Suspense fallback={<p className="text-sm text-muted-foreground">Loading tools…</p>}>
        <ToolGrid items={items} />
      </Suspense>
    </div>
  )
}
