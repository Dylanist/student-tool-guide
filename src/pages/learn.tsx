import { useEffect, type ReactNode } from "react"
import { useSearchParams } from "react-router-dom"

// The Explainer text is final. Keep it word for word.
const checks = [
  ["Last update.", "I looked for an update within the last 12 months. You can see it on the Releases page or the latest change on the repo."],
  ["Documentation.", "Is there a clear README or guide that explains how to install and use it?"],
  ["Official source.", "Does the download link come from the project's own website or repo?"],
  ["Safety notes.", "Does the project warn about anything, such as data privacy or setup risks? An old project is not always bad, but tools that go online or handle passwords need regular updates."],
]

const warningSigns = [
  "The download link is not from the official website or repo.",
  "It offers cracked software or ways to skip payment. I never include these.",
  "It tells you to run commands you do not understand, or to run something as administrator for no clear reason.",
  "There is no licence.",
  "It has not been updated for over a year.",
  "The developers warn about problems themselves. I dropped AutoGPT Classic because its own README says it has known vulnerabilities and that its dependencies will not be updated.",
  "A security advisory has been published. I also searched the GitHub Advisory Database for reported problems, and one tool I looked at was dropped partly because of an advisory.",
]

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-6 space-y-2">
      <h2 id={`${id}-heading`} className="text-lg font-semibold">
        {title}
      </h2>
      {children}
    </section>
  )
}

export function LearnPage() {
  const [params] = useSearchParams()
  const section = params.get("section")

  useEffect(() => {
    if (!section) return
    // Wait a moment so this runs after the layout scrolls to the top.
    const timer = window.setTimeout(() => document.getElementById(section)?.scrollIntoView(), 50)
    return () => window.clearTimeout(timer)
  }, [section])

  return (
    <div className="space-y-8 leading-relaxed">
      <h1 className="text-2xl font-semibold">How to check a free tool before you use it</h1>

      <Section id="repo" title="What is a GitHub repository?">
        <p>
          A repository, or repo, is a project folder on GitHub. It holds a tool's files and a
          history of every change made to it. Most open-source tools keep their repo on GitHub so
          anyone can look at it, download it or report a problem. You do not need to read the code
          to use one. Three parts are useful for beginners: the README (the front page that says
          what the tool does and how to install it), Releases (the finished versions you can
          download) and Issues (where people report problems).
        </p>
      </Section>

      <Section id="licence" title="What is a licence?">
        <p>
          A licence is the creator's rules for how you can use, copy and change a tool. Without a
          licence you do not have clear permission to use it. "Free" means it costs nothing. "Open
          source" means the code is public and the licence lets people use and change it. A tool
          can be one without the other. MIT and Apache-2.0 are very relaxed. GPL and AGPL say that
          if you share a changed version, you must share its code too. Some tools have a free
          licence and a separate company licence, like Remotion, so check which one applies to
          you. You can find the licence on the repo page or in a file called LICENSE.
        </p>
      </Section>

      <Section id="maintained" title="Is the project still looked after?">
        <p>Check these four things before you try a tool:</p>
        <ul className="list-disc space-y-1 pl-5">
          {checks.map(([lead, rest]) => (
            <li key={lead}>
              <span className="font-medium">{lead}</span> {rest}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="unsafe" title="Signs a project may be unsafe">
        <ul className="list-disc space-y-1 pl-5">
          {warningSigns.map((sign) => (
            <li key={sign}>{sign}</li>
          ))}
        </ul>
      </Section>

      <Section id="labels" title="What the labels on this site mean">
        <p>
          Keep means the tool passed my checks. Use with caution means it is useful but has a
          catch, such as a company licence, a risky setup, or privacy that depends on how you use
          it. Read its safety note first. Tools I dropped are not listed.
        </p>
      </Section>

      <Section id="limits" title="My limits">
        <p>
          I cannot read the code of these tools, so passing my checks does not prove a tool is
          safe. Download only from the official links, keep your software updated and back up
          important files.
        </p>
      </Section>
    </div>
  )
}
