import type { Metadata } from "next";

import { Badge } from "@/components/ui/badge";
import { courseOutline } from "@/lib/course-outline";

export const metadata: Metadata = {
  title: "Roadmap",
  description: "All 6 phases, 12 months, modules and projects of the AI Engineering course.",
};

export default function RoadmapPage() {
  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="text-3xl font-bold tracking-tight">Roadmap</h1>
      <p className="mt-2 max-w-prose text-muted-foreground">
        Twelve months, six phases. Finish each module&apos;s gate quiz with 70% or more to unlock
        the next one.
      </p>

      <ol className="mt-10 space-y-12">
        {courseOutline.map((phase) => (
          <li key={phase.slug} id={phase.slug} className="scroll-mt-20">
            <div className="flex flex-wrap items-center gap-2">
              <span className="grid size-9 place-items-center rounded-full bg-brand-yellow font-bold text-brand-yellow-foreground">
                {phase.number}
              </span>
              <h2 className="text-2xl font-semibold">{phase.title}</h2>
              <Badge variant="secondary">{phase.months}</Badge>
            </div>
            <p className="mt-2 max-w-prose text-muted-foreground">{phase.goal}</p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {phase.modules.map((mod) => (
                <section
                  key={mod.slug}
                  id={`module-${mod.slug}`}
                  aria-labelledby={`h-${mod.slug}`}
                  className="scroll-mt-20 rounded-xl border bg-card p-4 target:ring-2 target:ring-[var(--ring)]"
                >
                  <h3 id={`h-${mod.slug}`} className="font-semibold">
                    <span className="mr-2 font-mono text-sm text-primary">{mod.code}</span>
                    {mod.title}
                  </h3>
                  <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
                    {mod.topics.map((t) => (
                      <li key={t} className="flex gap-2">
                        <span aria-hidden>•</span>
                        {t}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-xs">
                    <span className="font-medium">Gate:</span>{" "}
                    <span className="text-muted-foreground">module quiz ≥ 70%</span>
                  </p>
                </section>
              ))}
            </div>

            <div className="mt-5">
              <h3 className="text-sm font-semibold">
                {phase.number === 6 ? "Capstone options" : "Projects"}
              </h3>
              <ul className="mt-2 flex flex-wrap gap-2">
                {phase.projects.map((p) => (
                  <li key={p}>
                    <Badge variant="outline">{p}</Badge>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
