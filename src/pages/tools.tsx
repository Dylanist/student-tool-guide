import { lazy, Suspense } from "react"
import { useSearchParams } from "react-router-dom"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { categories, filterTools } from "@/data"

// The hover animation is loaded only where tool cards are shown.
const ToolGrid = lazy(() =>
  import("@/components/tool-grid").then((module) => ({ default: module.ToolGrid })),
)

const labelOptions = [
  ["", "All"],
  ["keep", "Keep"],
  ["caution", "Use with caution"],
] as const

export function ToolsPage() {
  const [params, setParams] = useSearchParams()
  const query = params.get("q") ?? ""
  const category = params.get("category") ?? ""
  const label = params.get("label") ?? ""
  const paidOnly = params.get("paid") === "1"

  const results = filterTools({ query, category, label, paidOnly })
  const filtered = Boolean(query || category || label || paidOnly)

  function update(key: string, value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  return (
    <div className="space-y-5">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold">All tools</h1>
        <p className="text-sm text-muted-foreground">
          Search by name or by what a tool does, then narrow the list with the filters.
        </p>
      </div>

      <div className="space-y-4 rounded-xl border p-4">
        <div className="space-y-1.5">
          <label htmlFor="tool-search" className="text-sm font-medium">
            Search tools
          </label>
          <Input
            id="tool-search"
            type="search"
            value={query}
            onChange={(event) => update("q", event.target.value)}
            autoComplete="off"
            className="h-10"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="category-filter" className="text-sm font-medium">
              Category
            </label>
            <select
              id="category-filter"
              value={category}
              onChange={(event) => update("category", event.target.value)}
              className="h-10 w-full rounded-lg border border-input bg-background px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <option value="">All categories</option>
              {categories.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          <fieldset className="space-y-1.5">
            <legend className="text-sm font-medium">Label</legend>
            <div className="flex flex-wrap gap-1.5">
              {labelOptions.map(([value, text]) => (
                <Button
                  key={text}
                  type="button"
                  variant={label === value ? "default" : "outline"}
                  aria-pressed={label === value}
                  onClick={() => update("label", value)}
                  className="h-10 px-3"
                >
                  {text}
                </Button>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="flex items-center gap-2">
          <input
            id="paid-filter"
            type="checkbox"
            checked={paidOnly}
            onChange={(event) => update("paid", event.target.checked ? "1" : "")}
            className="size-5 accent-foreground"
          />
          <label htmlFor="paid-filter" className="text-sm">
            Only show free alternatives to paid tools
          </label>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p aria-live="polite" className="text-sm font-medium">
          {results.length === 0
            ? "No tools found"
            : `${results.length} ${results.length === 1 ? "tool" : "tools"}`}
        </p>
        {filtered && (
          <Button
            type="button"
            variant="outline"
            onClick={() => setParams(new URLSearchParams(), { replace: true })}
            className="h-10 px-3"
          >
            Clear search and filters
          </Button>
        )}
      </div>

      {results.length === 0 ? (
        <Alert>
          <AlertTitle>No tools found</AlertTitle>
          <AlertDescription>
            Try a different word, or clear the search and filters to see all the tools.
          </AlertDescription>
        </Alert>
      ) : (
        <Suspense fallback={<p className="text-sm text-muted-foreground">Loading tools…</p>}>
          <ToolGrid items={results} />
        </Suspense>
      )}
    </div>
  )
}
