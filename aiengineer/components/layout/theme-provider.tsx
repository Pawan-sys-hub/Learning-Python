"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

/** Dark-first theme. The user's choice is saved in localStorage by next-themes. */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}
