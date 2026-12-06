"use client";

import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { courseOutline } from "@/lib/course-outline";
import { cn } from "@/lib/utils";

/** Interactive 6-phase timeline: pick a phase to see its modules and projects. */
export function PhaseTimeline() {
  const [active, setActive] = useState(0);
  const phase = courseOutline[active];

  return (
    // reducedMotion="user" turns animations off for people who ask the OS for less motion.
    <MotionConfig reducedMotion="user">
      <div className="grid gap-6 lg:grid-cols-[18rem_1fr]">
        <ol role="tablist" aria-label="Course phases" className="relative space-y-1">
          {courseOutline.map((p, i) => {
            const selected = i === active;
            return (
              <li key={p.slug} role="presentation">
                <button
                  type="button"
                  role="tab"
                  id={`tab-${p.slug}`}
                  aria-selected={selected}
                  aria-controls="phase-panel"
                  onClick={() => setActive(i)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    selected ? "bg-accent" : "hover:bg-muted",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-8 shrink-0 place-items-center rounded-full border text-sm font-semibold",
                      selected
                        ? "border-transparent bg-brand-yellow text-brand-yellow-foreground"
                        : "text-muted-foreground",
                    )}
                  >
                    {p.number}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium">{p.title}</span>
                    <span className="block text-xs text-muted-foreground">{p.months}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <div
          id="phase-panel"
          role="tabpanel"
          aria-labelledby={`tab-${phase.slug}`}
          className="min-h-80 rounded-xl border bg-card p-5 sm:p-6"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={phase.slug}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <p className="text-sm font-medium text-primary">
                Phase {phase.number} · {phase.months}
              </p>
              <h3 className="mt-1 text-xl font-semibold">{phase.title}</h3>
              <p className="mt-2 max-w-prose text-muted-foreground">{phase.goal}</p>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <h4 className="mb-2 text-sm font-semibold">Modules</h4>
                  <ul className="space-y-1.5 text-sm">
                    {phase.modules.map((m) => (
                      <li key={m.slug} className="flex gap-2">
                        <span className="font-mono text-xs leading-5 text-muted-foreground">
                          {m.code}
                        </span>
                        {m.title}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="mb-2 text-sm font-semibold">Projects</h4>
                  <ul className="space-y-1.5 text-sm">
                    {phase.projects.map((p) => (
                      <li key={p} className="flex gap-2">
                        <span aria-hidden className="text-brand-yellow">
                          ▸
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <Link
                href={`/roadmap#${phase.slug}`}
                className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
              >
                See the full plan for phase {phase.number}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  );
}
