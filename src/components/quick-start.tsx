import { BookOpen, ExternalLink, ShieldAlert } from "lucide-react"
import { Link } from "react-router-dom"

import { Blocks, SectionView, SourceList } from "@/components/install-guide"
import { RichText } from "@/components/rich-text"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getGuide, type QuickStart, type Tool } from "@/data"

function RequirementList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-1 pl-5">
      {items.map((item) => (
        <li key={item}>
          <RichText text={item} />
        </li>
      ))}
    </ul>
  )
}

function SafetyNote({ text }: { text: string }) {
  return (
    <Alert>
      <ShieldAlert aria-hidden="true" />
      <AlertTitle>Safety note</AlertTitle>
      <AlertDescription>{text}</AlertDescription>
    </Alert>
  )
}

function QuickStartBody({ tool, quickStart }: { tool: Tool; quickStart: QuickStart }) {
  return (
    <>
      <div className="space-y-2">
        <h3 className="font-semibold">Requirements</h3>
        <RequirementList items={quickStart.requirements} />
      </div>

      <div className="space-y-2">
        <h3 className="font-semibold">How to get it</h3>
        {quickStart.noInstall && <p className="font-medium">{quickStart.noInstall}</p>}
        {quickStart.fallback && (
          <div className="space-y-2">
            <p>Follow the official install steps for your system.</p>
            <Button asChild variant="outline" className="h-auto min-h-10 px-4 py-2 whitespace-normal">
              <a
                href={quickStart.fallback.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open the ${quickStart.fallback.label} (opens in a new tab)`}
              >
                Open the {quickStart.fallback.label}
                <ExternalLink aria-hidden="true" />
              </a>
            </Button>
          </div>
        )}
        {quickStart.stepsIntro && <p className="pt-2 font-medium">{quickStart.stepsIntro}</p>}
        {quickStart.steps && <SectionView section={quickStart.steps} />}
        {quickStart.note && <p>{quickStart.note}</p>}
      </div>

      {quickStart.firstTry && (
        <div className="space-y-2">
          <h3 className="font-semibold">First thing to try</h3>
          <Blocks blocks={quickStart.firstTry} />
        </div>
      )}

      <SafetyNote text={tool.safetyNote} />

      <div className="space-y-2">
        <h3 className="font-semibold">Source</h3>
        <SourceList sources={quickStart.sources} />
      </div>
    </>
  )
}

/**
 * Every tool page has this section. Tools with a full guide show the guide's requirements
 * and a link to it. Every other tool shows its quick start.
 */
export function SetupSection({ tool }: { tool: Tool }) {
  const guide = tool.guide ? getGuide(tool.guide) : undefined

  return (
    <section aria-labelledby="setup-heading" className="space-y-5 rounded-xl border p-4 text-sm leading-relaxed sm:text-base">
      <div className="flex flex-wrap items-center gap-2">
        <h2 id="setup-heading" className="text-lg font-semibold">
          Requirements and quick start
        </h2>
        <Badge variant="secondary" className="h-6 px-2.5">
          {guide ? "Full guide" : "Quick start"}
        </Badge>
      </div>

      {guide && (
        <>
          <div className="space-y-2">
            <h3 className="font-semibold">Requirements</h3>
            <RequirementList items={guide.requirements} />
          </div>
          <Button asChild className="h-10 px-4">
            <Link to={`/guide/${guide.slug}`}>
              <BookOpen aria-hidden="true" />
              Open the full guide
            </Link>
          </Button>
          <SafetyNote text={tool.safetyNote} />
        </>
      )}

      {!guide && tool.quickStart && <QuickStartBody tool={tool} quickStart={tool.quickStart} />}
    </section>
  )
}
