import { useEffect } from "react"
import { Link, NavLink, Outlet, useLocation } from "react-router-dom"

import { ThemeToggle } from "@/components/theme-toggle"
import { Separator } from "@/components/ui/separator"
import { checkedOn, formatMonth } from "@/data"
import { cn } from "@/lib/utils"

function navClass({ isActive }: { isActive: boolean }) {
  return cn(
    "inline-flex min-h-10 items-center rounded-sm text-sm underline-offset-4 outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50",
    isActive ? "font-semibold text-foreground underline" : "text-muted-foreground",
  )
}

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/tools", label: "All tools" },
  { to: "/guides", label: "Guides" },
  { to: "/learn", label: "Explainer" },
]

function SiteHeader() {
  return (
    <header className="border-b">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-3 px-4 py-4">
        <div className="flex items-start justify-between gap-3">
          <Link to="/" className="w-fit rounded-sm leading-tight">
            <span className="block font-semibold">
              Open-Source Research and Digital Curation
            </span>
            <span className="block text-sm text-muted-foreground">A Student Guide</span>
          </Link>
          <ThemeToggle />
        </div>
        <nav aria-label="Main" className="-my-1 flex flex-wrap gap-x-5">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={navClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

function SiteFooter() {
  return (
    <footer className="mx-auto w-full max-w-4xl px-4 pb-6">
      <Separator className="mb-4" />
      <div className="space-y-2 text-sm text-muted-foreground">
        <p data-testid="checked-on">
          I last checked every tool in {formatMonth(checkedOn)}. A tool counts as maintained if
          it was updated in the 12 months before that check. Check the official page for the
          newest version.
        </p>
        <p>
          Every link goes to a tool's official repo or site. Check the official page before you
          install anything.
        </p>
      </div>
    </footer>
  )
}

export function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-svh flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}
