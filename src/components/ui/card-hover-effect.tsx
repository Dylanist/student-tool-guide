// From Aceternity UI (ui.aceternity.com/components/card-hover-effect), adapted:
// - each card brings its own link, so a card can also hold a second link
// - takes shadcn cards as children instead of its own dark cards
// - fades in place instead of sliding, and loads a smaller part of Motion
// - stays still for anyone who has asked their device to reduce motion
import { useState, type ReactNode } from "react"
import { AnimatePresence, domAnimation, LazyMotion, m, useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"

export const HoverEffect = ({
  items,
  className,
}: {
  items: { key: string; children: ReactNode }[]
  className?: string
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const reduceMotion = useReducedMotion()
  const duration = reduceMotion ? 0 : 0.15

  return (
    <LazyMotion features={domAnimation} strict>
      <div className={cn("grid grid-cols-1 sm:grid-cols-2", className)}>
        {items.map((item, idx) => (
          <div
            key={item.key}
            className="relative h-full w-full rounded-2xl p-1.5"
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
            onFocusCapture={() => setHoveredIndex(idx)}
            onBlurCapture={() => setHoveredIndex(null)}
          >
            <AnimatePresence>
              {hoveredIndex === idx && (
                <m.span
                  aria-hidden="true"
                  className="absolute inset-0 block h-full w-full rounded-2xl bg-muted"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, transition: { duration } }}
                  exit={{ opacity: 0, transition: { duration } }}
                />
              )}
            </AnimatePresence>
            <div className="relative h-full">{item.children}</div>
          </div>
        ))}
      </div>
    </LazyMotion>
  )
}
