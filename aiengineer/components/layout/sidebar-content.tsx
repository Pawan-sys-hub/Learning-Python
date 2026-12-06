"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { CourseTree } from "@/components/layout/course-tree";
import { mainNav } from "@/lib/navigation";
import { cn } from "@/lib/utils";

/** Shared by the desktop sidebar and the mobile drawer. */
export function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <div className="flex flex-col gap-6">
      <nav aria-label="Main" className="space-y-0.5">
        {mainNav.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-2.5 rounded-md px-2 py-1.5 text-sm font-medium outline-none hover:bg-sidebar-accent focus-visible:ring-2 focus-visible:ring-ring",
                active && "bg-sidebar-accent text-sidebar-primary",
              )}
            >
              <Icon aria-hidden className="size-4" />
              {label}
            </Link>
          );
        })}
      </nav>
      <div>
        <p className="mb-2 px-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
          Course
        </p>
        <CourseTree onNavigate={onNavigate} />
      </div>
    </div>
  );
}
