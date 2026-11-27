import { Fragment } from "react"

import { OutLink } from "@/components/labels"

/**
 * Shows guide text exactly as written, but turns `backticks` into code
 * and web addresses into links that open in a new tab.
 */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`|https?:\/\/[^\s]+)/g)
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith("`") && part.endsWith("`") && part.length > 1) {
          return (
            <code key={index} className="rounded bg-muted px-1 py-0.5 font-mono text-[0.9em]">
              {part.slice(1, -1)}
            </code>
          )
        }
        if (/^https?:\/\//.test(part)) {
          const trailing = part.match(/[.,;:)]+$/)?.[0] ?? ""
          const url = trailing ? part.slice(0, -trailing.length) : part
          return (
            <Fragment key={index}>
              <OutLink href={url}>{url}</OutLink>
              {trailing}
            </Fragment>
          )
        }
        return <Fragment key={index}>{part}</Fragment>
      })}
    </>
  )
}
