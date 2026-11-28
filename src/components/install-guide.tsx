import { ChevronDown, ShieldAlert } from "lucide-react"

import { CodeBox } from "@/components/code-box"
import { OutLink } from "@/components/labels"
import { RichText } from "@/components/rich-text"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { guessOperatingSystem, type Block, type Code, type Guide, type Item, type Platform, type Section } from "@/data"

function copyLabel(code: Code) {
  return code.lang === "markdown" || code.lang === "text" ? "Copy text" : "Copy command"
}

function Steps({ items }: { items: Item[] }) {
  return (
    <ol className="list-decimal space-y-3 pl-5">
      {items.map((item, index) => (
        <li key={index} className="space-y-2 pl-1">
          <p>
            <RichText text={item.text} />
          </p>
          {item.link && <OutLink href={item.link.url}>{item.link.label}</OutLink>}
          {item.code && <CodeBox text={item.code.text} label={copyLabel(item.code)} />}
        </li>
      ))}
    </ol>
  )
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-4">
      {blocks.map((block, index) => (
        <div key={index} className="space-y-2">
          {block.text && (
            <p>
              <RichText text={block.text} />
            </p>
          )}
          {block.list && <Steps items={block.list} />}
          {block.code && <CodeBox text={block.code.text} label={copyLabel(block.code)} />}
        </div>
      ))}
    </div>
  )
}

function OsTabs({ platforms }: { platforms: Platform[] }) {
  const guess = guessOperatingSystem()
  const first = platforms.some((platform) => platform.os === guess) ? guess : platforms[0].os
  return (
    <Tabs defaultValue={first} className="gap-3">
      <TabsList className="group-data-horizontal/tabs:h-11">
        {platforms.map((platform) => (
          <TabsTrigger key={platform.os} value={platform.os} className="px-3">
            {platform.os}
          </TabsTrigger>
        ))}
      </TabsList>
      {platforms.map((platform) => (
        <TabsContent key={platform.os} value={platform.os}>
          <Blocks blocks={platform.blocks} />
        </TabsContent>
      ))}
    </Tabs>
  )
}

export function SectionView({ section }: { section: Section }) {
  return (
    <div className="space-y-5">
      {section.blocks && <Blocks blocks={section.blocks} />}
      {section.platforms && <OsTabs platforms={section.platforms} />}
      {section.after && <Blocks blocks={section.after} />}
    </div>
  )
}

export function SourceList({ sources }: { sources: Guide["sources"] }) {
  return (
    <ul className="list-disc space-y-1 pl-5">
      {sources.map((source) => (
        <li key={typeof source === "string" ? source : source.url}>
          {typeof source === "string" ? (
            <RichText text={source} />
          ) : (
            <OutLink href={source.url}>{source.label}</OutLink>
          )}
        </li>
      ))}
    </ul>
  )
}

function Requirements({ guide }: { guide: Guide }) {
  const list = (
    <ul className="list-disc space-y-1 pl-5">
      {guide.requirements.map((requirement) => (
        <li key={requirement}>
          <RichText text={requirement} />
        </li>
      ))}
    </ul>
  )

  if (!guide.requirementsGuide) {
    return (
      <section aria-labelledby="requirements-heading" className="space-y-3">
        <h2 id="requirements-heading" className="text-lg font-semibold">
          Requirements
        </h2>
        {list}
      </section>
    )
  }

  return (
    <Collapsible asChild>
      <section aria-labelledby="requirements-heading" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="requirements-heading" className="text-lg font-semibold">
            Requirements
          </h2>
          <CollapsibleTrigger asChild>
            <Button type="button" variant="outline" className="group h-10 px-3">
              How to install the requirements
              <ChevronDown
                aria-hidden="true"
                className="transition-transform group-data-[state=open]:rotate-180"
              />
            </Button>
          </CollapsibleTrigger>
        </div>
        {list}
        <CollapsibleContent>
          <div className="rounded-lg border p-4">
            <SectionView section={guide.requirementsGuide} />
          </div>
        </CollapsibleContent>
      </section>
    </Collapsible>
  )
}

/** One layout for every guide: requirements, steps, try it, safety note, sources. */
export function GuideView({ guide }: { guide: Guide }) {
  return (
    <div className="space-y-8 text-sm leading-relaxed sm:text-base">
      <Requirements guide={guide} />

      <section aria-labelledby="steps-heading" className="space-y-3">
        <h2 id="steps-heading" className="text-lg font-semibold">
          Steps
        </h2>
        <SectionView section={guide.steps} />
      </section>

      {guide.tryIt && (
        <section aria-labelledby="try-heading" className="space-y-3">
          <h2 id="try-heading" className="text-lg font-semibold">
            Try it
          </h2>
          <Blocks blocks={guide.tryIt} />
        </section>
      )}

      {guide.safetyNote && (
        <Alert>
          <ShieldAlert aria-hidden="true" />
          <AlertTitle>
            <h2>Safety note</h2>
          </AlertTitle>
          <AlertDescription>
            <p>
              <RichText text={guide.safetyNote} />
            </p>
          </AlertDescription>
        </Alert>
      )}

      <section aria-labelledby="source-heading" className="space-y-3">
        <h2 id="source-heading" className="text-lg font-semibold">
          Source
        </h2>
        <SourceList sources={guide.sources} />
      </section>
    </div>
  )
}
