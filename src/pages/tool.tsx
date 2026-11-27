import type { ReactNode } from "react"
import { BookOpen, Link2, ShieldAlert } from "lucide-react"
import { Link, useParams } from "react-router-dom"

import { GitHubMark, LabelChip, LastUpdateChip, LicenceBadge, OutLink } from "@/components/labels"
import { PromptBox } from "@/components/prompt-box"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { getCategory, getTool } from "@/data"
import { NotFoundPage } from "@/pages/not-found"

function Fact({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="grid gap-0.5 border-b py-2 sm:grid-cols-[11rem_1fr] sm:gap-4">
      <dt className="text-sm font-medium">{term}</dt>
      <dd className="text-sm">{children}</dd>
    </div>
  )
}

function linkName(url: string) {
  const { hostname, pathname } = new URL(url)
  if (hostname === "github.com") return "GitHub repo"
  return hostname.replace(/^www\./, "") + (pathname.length > 1 ? pathname : "")
}

export function ToolPage() {
  const { slug } = useParams()
  const tool = getTool(slug)

  if (!tool) return <NotFoundPage />

  const category = getCategory(tool.category)
  const onGitHub = new URL(tool.repo).hostname === "github.com"

  return (
    <article className="space-y-6">
      <header className="space-y-3">
        <h1 className="text-2xl font-semibold">{tool.name}</h1>
        <p>{tool.description}</p>
        <div className="flex flex-wrap items-center gap-1.5">
          <LabelChip label={tool.label} />
          <LicenceBadge tool={tool} />
          {tool.lastUpdate && <LastUpdateChip date={tool.lastUpdate} />}
        </div>
        {tool.replaces && (
          <p className="w-fit rounded-lg border bg-muted/40 px-3 py-1.5 text-sm">
            Free alternative to <span className="font-medium">{tool.replaces}</span>
          </p>
        )}
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="outline" className="h-10 px-4">
            <a
              href={tool.repo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={
                onGitHub
                  ? `View ${tool.name} on GitHub (opens in a new tab)`
                  : `View the official page for ${tool.name} (opens in a new tab)`
              }
            >
              {onGitHub ? <GitHubMark /> : <Link2 aria-hidden="true" />}
              {onGitHub ? "View on GitHub" : "Official page"}
            </a>
          </Button>
          {tool.guide && (
            <Button asChild className="h-10 px-4">
              <Link to={`/guide/${tool.guide}`}>
                <BookOpen aria-hidden="true" />
                How to install
              </Link>
            </Button>
          )}
        </div>
      </header>

      <dl className="border-t">
        {category && (
          <Fact term="Category">
            <Link to={`/category/${category.slug}`} className="underline underline-offset-4">
              {category.name}
            </Link>
          </Fact>
        )}
        {tool.labelReason && <Fact term="Why this label">{tool.labelReason}</Fact>}
        <Fact term="Installation">{tool.installation}</Fact>
        <Fact term="Documentation">{tool.documentation}</Fact>
        <Fact term="Official source">
          <span className="flex flex-wrap gap-x-4 gap-y-1">
            {tool.officialLinks.map((url) => (
              <OutLink key={url} href={url}>
                {linkName(url)}
              </OutLink>
            ))}
          </span>
        </Fact>
      </dl>

      <Alert>
        <ShieldAlert aria-hidden="true" />
        <AlertTitle>Safety note</AlertTitle>
        <AlertDescription>{tool.safetyNote}</AlertDescription>
      </Alert>

      <PromptBox key={tool.slug} tool={tool} />
    </article>
  )
}
