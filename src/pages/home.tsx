import { useState, type FormEvent, type ReactNode } from "react"
import { ShieldAlert } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"

import { CategoryIcon } from "@/components/category-icon"
import { LabelChip, LicenceInfo, UpdatedChip } from "@/components/labels"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { categories, getToolsInCategory, tools } from "@/data"

function LegendRow({ chip, children }: { chip: ReactNode; children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
      <dt className="flex items-center">{chip}</dt>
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
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold">Student tool guide</h1>
        <p>Free and open-source tools for students, explained in plain English.</p>
      </div>

      <section aria-labelledby="labels-heading" className="space-y-3 rounded-xl border bg-muted/40 p-4">
        <h2 id="labels-heading" className="font-semibold">
          How to read a tool card
        </h2>
        <div className="grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
          <div className="space-y-2">
            <dl className="space-y-2">
              <LegendRow chip={<LabelChip label="keep" />}>The tool passed my checks.</LegendRow>
              <LegendRow chip={<LabelChip label="caution" />}>
                Useful, but it has a catch. Read its safety note first.
              </LegendRow>
            </dl>
            <p className="flex items-start gap-2 font-medium">
              <ShieldAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
              Keep means the tool passed my checks. I cannot read the code, so it is not a safety
              guarantee.
            </p>
          </div>
          <dl className="space-y-2">
            <LegendRow
              chip={
                <>
                  <Badge className="h-6 border-transparent bg-label-open px-2.5 text-foreground">
                    Green licence
                  </Badge>
                  <LicenceInfo />
                </>
              }
            >
              An open-source licence.
            </LegendRow>
            <LegendRow
              chip={
                <Badge className="h-6 border-transparent bg-label-paid px-2.5 text-foreground">
                  Blue licence
                </Badge>
              }
            >
              Free to start, but it has paid features or a company licence.
            </LegendRow>
            <LegendRow chip={<UpdatedChip />}>Updated in the 12 months before my last check.</LegendRow>
            <LegendRow chip={<span className="font-medium">Free alternative to</span>}>
              A paid tool that this free tool can replace.
            </LegendRow>
          </dl>
        </div>
      </section>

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
                    <CardTitle className="flex items-center gap-2">
                      <CategoryIcon slug={category.slug} />
                      <span>
                        {category.name}{" "}
                        <span className="font-normal text-muted-foreground">({items.length})</span>
                      </span>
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
    </div>
  )
}
