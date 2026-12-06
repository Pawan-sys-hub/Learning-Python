"use client";

import { Menu, Search } from "lucide-react";
import { useState } from "react";

import { CommandPalette } from "@/components/layout/command-palette";
import { Logo } from "@/components/layout/logo";
import { SidebarContent } from "@/components/layout/sidebar-content";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

/**
 * Top bar: mobile menu, search, theme toggle.
 * The streak counter and avatar menu are added with auth in build-phase 2.
 */
export function Topbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b bg-background/80 px-3 backdrop-blur sm:px-4">
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden"
        aria-label="Open navigation menu"
        onClick={() => setDrawerOpen(true)}
      >
        <Menu className="size-5" aria-hidden />
      </Button>
      <Logo className="lg:hidden" />

      <Button
        variant="outline"
        onClick={() => setSearchOpen(true)}
        aria-label="Search the course (Ctrl+K)"
        className="ml-auto h-9 gap-2 px-3 font-normal text-muted-foreground sm:w-64 sm:justify-start lg:ml-0"
      >
        <Search className="size-4" aria-hidden />
        <span className="hidden sm:inline">Search…</span>
        <kbd className="ml-auto hidden rounded border bg-muted px-1.5 font-mono text-[10px] sm:inline">
          Ctrl K
        </kbd>
      </Button>

      <div className="flex items-center gap-1 lg:ml-auto">
        <ThemeToggle />
      </div>

      <CommandPalette open={searchOpen} onOpenChange={setSearchOpen} />

      <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
        <SheetContent side="left" className="w-[85vw] max-w-xs overflow-y-auto bg-sidebar p-4">
          <SheetHeader className="p-0">
            <SheetTitle>
              <Logo />
            </SheetTitle>
            <SheetDescription className="sr-only">Site and course navigation</SheetDescription>
          </SheetHeader>
          <SidebarContent onNavigate={() => setDrawerOpen(false)} />
        </SheetContent>
      </Sheet>
    </header>
  );
}
