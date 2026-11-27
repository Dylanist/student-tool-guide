import { Link, useParams } from "react-router-dom"

import { GuideView } from "@/components/install-guide"
import { getGuide, getTool } from "@/data"
import { NotFoundPage } from "@/pages/not-found"

export function GuidePage() {
  const { slug } = useParams()
  const guide = getGuide(slug)

  if (!guide) return <NotFoundPage />

  const tool = getTool(guide.tool)

  return (
    <article className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold">{guide.title}</h1>
        {tool && (
          <p className="text-sm">
            <Link to={`/tool/${tool.slug}`} className="underline underline-offset-4">
              Back to the {tool.name} page
            </Link>
          </p>
        )}
      </div>
      {/* The key resets the toggle and tabs when you move to a different guide. */}
      <GuideView key={guide.slug} guide={guide} />
    </article>
  )
}
