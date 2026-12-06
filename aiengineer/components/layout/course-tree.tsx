"use client";

import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { courseOutline } from "@/lib/course-outline";
import { moduleHref } from "@/lib/navigation";
import { cn } from "@/lib/utils";

/** Phase → Module tree. Lessons and progress ticks are added in build-phase 3. */
export function CourseTree({ onNavigate }: { onNavigate?: () => void }) {
  // Phase 1 starts open; the rest are collapsed to keep the tree short.
  const [open, setOpen] = useState<Record<string, boolean>>({
    [courseOutline[0].slug]: true,
  });

  return (
    <nav aria-label="Course" className="space-y-1">
      {courseOutline.map((phase) => {
        const isOpen = open[phase.slug] ?? false;
        const listId = `tree-${phase.slug}`;
        return (
          <div key={phase.slug}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={listId}
              onClick={() => setOpen((s) => ({ ...s, [phase.slug]: !isOpen }))}
              className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm font-medium outline-none hover:bg-sidebar-accent focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ChevronRight
                aria-hidden
                className={cn(
                  "size-4 shrink-0 text-muted-foreground transition-transform",
                  isOpen && "rotate-90",
                )}
              />
              <span className="grid size-5 shrink-0 place-items-center rounded bg-primary/15 text-xs font-semibold text-primary">
                {phase.number}
              </span>
              <span className="truncate">{phase.title}</span>
            </button>
            {isOpen && (
              <ul
                id={listId}
                className="mt-0.5 mb-2 ml-4 space-y-0.5 border-l border-sidebar-border pl-3"
              >
                {phase.modules.map((mod) => (
                  <li key={mod.slug}>
                    <Link
                      href={moduleHref(mod.slug)}
                      onClick={onNavigate}
                      className="flex items-center gap-2 rounded-md px-2 py-1 text-sm text-muted-foreground outline-none hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span className="font-mono text-xs opacity-70">{mod.code}</span>
                      <span className="truncate">{mod.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </nav>
  );
}
