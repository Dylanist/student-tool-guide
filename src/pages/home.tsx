import { useState, type FormEvent, type ReactNode } from "react"
import { Link, useNavigate } from "react-router-dom"

import { LabelChip } from "@/components/labels"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { categories, getToolsInCategory, tools } from "@/data"

function LabelRow({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[13rem_1fr] sm:items-center">
      <dt>{label}</dt>
      <dd className="text-muted-foreground">{children}</dd>
    </div>
  )
}

export function HomePage() {
  const navigate = useNavigate()
  const [query, setQuery] = useState("")

  function search(event: FormEvent) {
    event.preventDefault()
    const words = query.trim()
    navigate(words ? `/tools?q=${encodeURIComponent(words)}` : "/tools")
  }

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold">Student tool guide</h1>
        <p>Free and open-source tools for students, explained in plain English.</p>
      </div>

      <form role="search" onSubmit={search} className="space-y-1.5">
        <label htmlFor="home-search" className="text-sm font-medium">
          Search all {tools.length} tools by name or by what they do
        </label>
        <div className="flex gap-2">
          <Input
            id="home-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            autoComplete="off"
            className="h-10"
          />
          <Button type="submit" className="h-10 px-4">
            Search
          </Button>
        </div>
      </form>

      <section aria-labelledby="categories-heading" className="space-y-3">
        <h2 id="categories-heading" className="text-lg font-semibold">
          Categories
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {categories.map((category) => {
            const items = getToolsInCategory(category.slug)
            return (
              <Link
                key={category.slug}
                to={`/category/${category.slug}`}
                className="block rounded-xl"
              >
                <Card size="sm" className="h-full transition-colors hover:bg-muted/50">
                  <CardHeader>
                    <CardTitle>
                      {category.name}{" "}
                      <span className="font-normal text-muted-foreground">({items.length})</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground">
                    {items.map((tool) => tool.name).join(", ")}
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </section>

      <section aria-labelledby="labels-heading">
        <Card size="sm" className="bg-muted/40">
          <CardHeader>
            <CardTitle>
              <h2 id="labels-heading">How to read a tool card</h2>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="space-y-2 text-sm">
              <LabelRow label={<LabelChip label="keep" />}>The tool passed my checks.</LabelRow>
              <LabelRow label={<LabelChip label="caution" />}>
                Useful, but it has a catch. Read its safety note first.
              </LabelRow>
              <LabelRow
                label={<Badge className="h-6 border-transparent bg-label-open px-2.5 text-foreground">Green licence</Badge>}
              >
                An open-source licence.
              </LabelRow>
              <LabelRow
                label={<Badge className="h-6 border-transparent bg-label-paid px-2.5 text-foreground">Blue licence</Badge>}
              >
                Free to start, but it has paid features or a company licence.
              </LabelRow>
              <LabelRow label={<Badge variant="secondary" className="h-6 px-2.5">Last update</Badge>}>
                The date of the tool's latest update that I found.
              </LabelRow>
              <LabelRow label={<span className="font-medium">Free alternative to</span>}>
                A paid tool that this free tool can replace.
              </LabelRow>
            </dl>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
