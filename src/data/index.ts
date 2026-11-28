import data from "./tools.json"

export type Label = "keep" | "caution"

export interface LinkInfo {
  label: string
  url: string
}

export interface Code {
  lang: string
  text: string
}

/** One numbered step: a plain sentence, then an optional code box or link. */
export interface Item {
  text: string
  code?: Code
  link?: LinkInfo
}

/** A paragraph, a numbered list, and a code box, shown in that order. */
export interface Block {
  text?: string
  list?: Item[]
  code?: Code
}

export interface Platform {
  os: string
  blocks: Block[]
}

/** Either the same steps for every computer (`blocks`) or Windows / macOS / Linux tabs. */
export interface Section {
  blocks?: Block[]
  platforms?: Platform[]
  after?: Block[]
}

export interface Guide {
  slug: string
  tool: string
  title: string
  requirements: string[]
  requirementsGuide?: Section
  steps: Section
  tryIt?: Block[]
  safetyNote?: string
  sources: (string | LinkInfo)[]
}

/** A short set-up section for tools without a full guide. */
export interface QuickStart {
  /** Shown instead of install steps for tools that run in the browser. */
  noInstall?: string
  requirements: string[]
  /** "Follow the official install steps for your system", with a button to this page. */
  fallback?: LinkInfo
  /** A short line shown before the steps, for example "Or run it with Docker:". */
  stepsIntro?: string
  steps?: Section
  note?: string
  firstTry?: Block[]
  sources: (string | LinkInfo)[]
}

export interface Tool {
  slug: string
  name: string
  category: string
  description: string
  licence: string
  /** Matches the licence cell colour in the spreadsheet. */
  licenceColour: "green" | "blue"
  repo: string
  officialLinks: string[]
  /** Used in the AI agent prompt. */
  officialLink: string
  /** Written as YYYY-MM-DD. Left out when the spreadsheet date is unclear. */
  lastUpdate?: string
  installation: string
  documentation: string
  safetyNote: string
  label: Label
  labelReason?: string
  replaces?: string
  /** Coding libraries are set up in a project folder instead of installed. */
  library?: boolean
  guide?: string
  quickStart?: QuickStart
}

export interface Category {
  slug: string
  name: string
}

const site = data as unknown as {
  checkedOn: string
  categories: Category[]
  tools: Tool[]
  guides: Guide[]
}

/** The month every tool was last checked, written as YYYY-MM. Change it in tools.json only. */
export const checkedOn = site.checkedOn

export const tools = site.tools

/** Only categories that have at least one tool appear on the site. */
export const categories = site.categories.filter((category) =>
  tools.some((tool) => tool.category === category.slug),
)

export const guides = [...site.guides].sort((a, b) => a.title.localeCompare(b.title))

export function getCategory(slug: string | undefined) {
  return categories.find((category) => category.slug === slug)
}

export function getTool(slug: string | undefined) {
  return tools.find((tool) => tool.slug === slug)
}

export function getGuide(slug: string | undefined) {
  return guides.find((guide) => guide.slug === slug)
}

export function getToolsInCategory(slug: string) {
  return tools.filter((tool) => tool.category === slug)
}

const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

/** "2026-09-06" becomes "06 Sep 2026". */
export function formatDate(isoDate: string) {
  const [year, month, day] = isoDate.split("-")
  return `${day} ${monthNames[Number(month) - 1]} ${year}`
}

const fullMonthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
]

/** "2026-11" becomes "November 2026". */
export function formatMonth(isoMonth: string) {
  const [year, month] = isoMonth.split("-")
  return `${fullMonthNames[Number(month) - 1]} ${year}`
}

const monthNumber = (isoDate: string) => {
  const [year, month] = isoDate.split("-").map(Number)
  return year * 12 + month
}

/**
 * True when the last update falls in the 12 months before the check month
 * (counted from checkedOn, not from today). Tools without a clear date return false.
 */
export function updatedWithin12Months(tool: Tool) {
  if (!tool.lastUpdate) return false
  const gap = monthNumber(checkedOn) - monthNumber(tool.lastUpdate)
  return gap >= 0 && gap <= 12
}

export const labelText: Record<Label, string> = {
  keep: "Keep",
  caution: "Use with caution",
}

// ---------- Search ----------

const words = (text: string) => text.toLowerCase().match(/[a-z0-9]+/g) ?? []
const stem = (word: string) => (word.length > 3 && word.endsWith("s") ? word.slice(0, -1) : word)

/** Every word typed must start a word in the tool's name, description or category. */
export function matchesQuery(tool: Tool, query: string) {
  const wanted = words(query).map(stem)
  if (wanted.length === 0) return true
  const categoryName = getCategory(tool.category)?.name ?? ""
  const haystack = words(`${tool.name} ${tool.description} ${categoryName}`)
  return wanted.every((part) => haystack.some((word) => word.startsWith(part)))
}

export interface ToolFilters {
  query: string
  category: string
  label: string
  paidOnly: boolean
}

export function filterTools({ query, category, label, paidOnly }: ToolFilters) {
  return tools.filter(
    (tool) =>
      matchesQuery(tool, query) &&
      (!category || tool.category === category) &&
      (!label || tool.label === label) &&
      (!paidOnly || Boolean(tool.replaces)),
  )
}

// ---------- Operating system ----------

export const operatingSystems = ["Windows", "macOS", "Linux"] as const
export type OperatingSystem = (typeof operatingSystems)[number]

/** The copy-paste prompt shown on every tool page. */
export function agentPrompt(tool: Tool, os: OperatingSystem) {
  const action = tool.library ? `set up ${tool.name} in a new project folder` : `install ${tool.name}`
  return `Help me ${action} on my ${os} computer. Use ONLY the official instructions at ${tool.officialLink}. First check my system meets the requirements. Tell me each command and what it does BEFORE you run it, and wait for me to say yes. Don't download from anywhere except the official site, and don't run anything as administrator without asking me. When finished, show me how to check it worked.`
}

/** A best guess, used only to choose which tab opens first. */
export function guessOperatingSystem(): OperatingSystem {
  if (typeof navigator === "undefined") return "Windows"
  const platform = `${navigator.platform} ${navigator.userAgent}`
  if (/Mac/i.test(platform) && !/iPhone|iPad/i.test(platform)) return "macOS"
  if (/Linux|X11/i.test(platform) && !/Android/i.test(platform)) return "Linux"
  return "Windows"
}
