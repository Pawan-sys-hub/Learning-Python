"use client";

import { BookOpen, Compass, Home, Layers } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { courseOutline } from "@/lib/course-outline";
import { moduleHref } from "@/lib/navigation";

type Props = { open: boolean; onOpenChange: (open: boolean) => void };

/**
 * Ctrl+K / ⌘K palette. For now it jumps to pages, phases and modules.
 * Full-text search (lessons, glossary, questions, projects) arrives in build-phase 8.
 */
export function CommandPalette({ open, onOpenChange }: Props) {
  const router = useRouter();

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  function go(href: string) {
    onOpenChange(false);
    router.push(href);
  }

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Search the course"
      description="Jump to a page, phase or module"
    >
      <CommandInput placeholder="Search phases and modules…" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Pages">
          <CommandItem onSelect={() => go("/")}>
            <Home aria-hidden /> Home
          </CommandItem>
          <CommandItem onSelect={() => go("/roadmap")}>
            <Compass aria-hidden /> Roadmap
          </CommandItem>
        </CommandGroup>
        {courseOutline.map((phase) => (
          <CommandGroup key={phase.slug} heading={`Phase ${phase.number}: ${phase.title}`}>
            <CommandItem
              value={`phase ${phase.number} ${phase.title}`}
              onSelect={() => go(`/roadmap#${phase.slug}`)}
            >
              <Layers aria-hidden /> {phase.title}
              <span className="ml-auto text-xs text-muted-foreground">{phase.months}</span>
            </CommandItem>
            {phase.modules.map((mod) => (
              <CommandItem
                key={mod.slug}
                value={`${mod.code} ${mod.title} ${mod.topics.join(" ")}`}
                onSelect={() => go(moduleHref(mod.slug))}
              >
                <BookOpen aria-hidden />
                <span className="font-mono text-xs opacity-70">{mod.code}</span> {mod.title}
              </CommandItem>
            ))}
          </CommandGroup>
        ))}
      </CommandList>
    </CommandDialog>
  );
}
