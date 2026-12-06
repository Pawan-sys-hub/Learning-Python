"use client";

import { RotateCcw } from "lucide-react";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Shows up in the browser console to help debugging. No secrets are in `error`.
    console.error(error);
  }, [error]);

  return (
    <div className="grid min-h-[60vh] place-items-center px-4 text-center">
      <div className="max-w-md">
        <p className="font-mono text-sm text-destructive">Something went wrong</p>
        <h1 className="mt-2 text-2xl font-bold">This page hit an error</h1>
        <p className="mt-2 text-muted-foreground">
          It is not your fault. Try again, and if it keeps happening, check the terminal where{" "}
          <code className="font-mono">npm run dev</code> is running.
        </p>
        {error.digest && (
          <p className="mt-2 font-mono text-xs text-muted-foreground">Error id: {error.digest}</p>
        )}
        <Button onClick={reset} className="mt-6">
          <RotateCcw aria-hidden /> Try again
        </Button>
      </div>
    </div>
  );
}
