import Link from "next/link";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("flex items-center gap-2 rounded-md font-semibold tracking-tight", className)}
    >
      <span
        aria-hidden
        className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-[#3776ab] to-[#6aa9e0] font-mono text-sm font-bold text-white shadow-sm"
      >
        <span>
          A<span className="text-brand-yellow">i</span>
        </span>
      </span>
      <span className="truncate">{siteConfig.name}</span>
    </Link>
  );
}
