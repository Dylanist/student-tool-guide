import { useState } from "react"

import { CopyButton } from "@/components/code-box"
import { Button } from "@/components/ui/button"
import { agentPrompt, guessOperatingSystem, operatingSystems, type OperatingSystem, type Tool } from "@/data"

/** A ready-made prompt a student can paste into an AI agent, with a Copy button. */
export function PromptBox({ tool }: { tool: Tool }) {
  const [os, setOs] = useState<OperatingSystem>(guessOperatingSystem)
  const prompt = agentPrompt(tool, os)

  return (
    <section aria-labelledby="prompt-heading" className="space-y-3">
      <h2 id="prompt-heading" className="text-lg font-semibold">
        Ask an AI agent for help
      </h2>
      <p className="text-sm">Pick your computer, then copy this prompt into an AI agent.</p>
      <div role="group" aria-label="My computer" className="flex flex-wrap gap-1.5">
        {operatingSystems.map((name) => (
          <Button
            key={name}
            type="button"
            variant={os === name ? "default" : "outline"}
            aria-pressed={os === name}
            onClick={() => setOs(name)}
            className="h-10 px-3"
          >
            {name}
          </Button>
        ))}
      </div>
      <div className="flex flex-col gap-2 rounded-lg border bg-muted/60 p-3 sm:flex-row sm:items-start">
        <p data-testid="agent-prompt" className="min-w-0 flex-1 text-sm leading-relaxed">
          {prompt}
        </p>
        <CopyButton text={prompt} label="Copy prompt" />
      </div>
      <p className="text-xs text-muted-foreground">
        AI agents can make mistakes, so check each command against the official guide above.
      </p>
    </section>
  )
}
