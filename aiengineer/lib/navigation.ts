import { Compass, Home, type LucideIcon } from "lucide-react";

export type NavItem = { href: string; label: string; icon: LucideIcon };

/**
 * Main links shown above the course tree. Each build phase adds its pages here
 * (dashboard, quiz, projects, glossary...) once the page actually exists.
 */
export const mainNav: NavItem[] = [
  { href: "/", label: "Home", icon: Home },
  { href: "/roadmap", label: "Roadmap", icon: Compass },
];

export function moduleHref(moduleSlug: string) {
  return `/roadmap#module-${moduleSlug}`;
}
