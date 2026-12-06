import {
  ArrowRight,
  BookOpenText,
  Brain,
  FolderGit2,
  Headphones,
  PlayCircle,
  Terminal,
} from "lucide-react";
import Link from "next/link";

import { Logo } from "@/components/layout/logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { PhaseTimeline } from "@/components/roadmap/phase-timeline";
import { Button } from "@/components/ui/button";
import { courseOutline, totalModules, totalProjects, totalTopics } from "@/lib/course-outline";
import { siteConfig } from "@/lib/site";

const features = [
  {
    icon: BookOpenText,
    title: "Read",
    text: "Short lessons in simple English, with small examples and common mistakes.",
  },
  {
    icon: PlayCircle,
    title: "Watch",
    text: "A video for each lesson, with chapters and playback speed.",
  },
  {
    icon: Headphones,
    title: "Listen",
    text: "Have any lesson read aloud while the current paragraph is highlighted.",
  },
  {
    icon: Terminal,
    title: "Run code",
    text: "Run Python right in the browser and solve exercises with hidden tests.",
  },
  {
    icon: Brain,
    title: "Remember",
    text: "Quizzes and spaced repetition bring back questions just before you forget.",
  },
  {
    icon: FolderGit2,
    title: "Build",
    text: "Real projects with milestones, rubrics and a GitHub link for your portfolio.",
  },
];

export default function LandingPage() {
  const stats = [
    { value: courseOutline.length, label: "phases" },
    { value: totalModules, label: "modules" },
    { value: totalTopics, label: "lessons" },
    { value: totalProjects, label: "projects" },
  ];

  return (
    <div className="min-h-dvh">
      <header className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6">
        <Logo />
        <nav aria-label="Main" className="ml-auto flex items-center gap-1">
          <Button asChild variant="ghost">
            <Link href="/roadmap">Roadmap</Link>
          </Button>
          <ThemeToggle />
        </nav>
      </header>

      <main id="main">
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 -top-40 -z-10 mx-auto h-96 max-w-3xl rounded-full bg-[#3776ab]/25 blur-3xl"
          />
          <div className="mx-auto max-w-4xl px-4 pt-16 pb-20 text-center sm:px-6 sm:pt-24">
            <p className="mx-auto inline-flex rounded-full border border-[#ffd43b]/40 bg-brand-yellow/15 px-3 py-1 text-xs font-medium text-foreground">
              12-month plan · 6 phases · built for self-learners
            </p>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-balance sm:text-6xl">
              From <span className="text-primary">Python</span> to{" "}
              <span className="relative whitespace-nowrap">
                AI Engineer
                <span
                  aria-hidden
                  className="absolute inset-x-0 -bottom-1 h-1.5 rounded-full bg-brand-yellow"
                />
              </span>{" "}
              in 12 months
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-pretty text-muted-foreground">
              {siteConfig.description}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" className="h-11 px-5 text-base">
                <Link href="/roadmap">
                  Start learning <ArrowRight aria-hidden />
                </Link>
              </Button>
            </div>
            <dl className="mx-auto mt-14 grid max-w-xl grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="rounded-xl border bg-card px-3 py-4">
                  <dt className="text-xs text-muted-foreground uppercase">{s.label}</dt>
                  <dd className="mt-1 text-2xl font-semibold">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section aria-labelledby="roadmap-heading" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 id="roadmap-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">
            The roadmap
          </h2>
          <p className="mt-2 mb-8 max-w-prose text-muted-foreground">
            Six phases. Each one builds on the last. Pick a phase to see what is inside.
          </p>
          <PhaseTimeline />
        </section>

        <section
          aria-labelledby="features-heading"
          className="mx-auto max-w-6xl px-4 py-16 sm:px-6"
        >
          <h2 id="features-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">
            Every topic, five ways to learn it
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-xl border bg-card p-5">
                <Icon className="size-6 text-primary" aria-hidden />
                <h3 className="mt-3 font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl border-t px-4 py-8 text-sm text-muted-foreground sm:px-6">
        © {new Date().getFullYear()} {siteConfig.name}
      </footer>
    </div>
  );
}
