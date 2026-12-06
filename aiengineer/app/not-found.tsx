import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-dvh place-items-center px-4 text-center">
      <div className="max-w-md">
        <p className="font-mono text-sm">
          <span className="text-destructive">KeyError</span>: page not found
        </p>
        <h1 className="mt-2 text-4xl font-bold">404</h1>
        <p className="mt-2 text-muted-foreground">
          We looked everywhere in the dictionary, but this page does not exist.
        </p>
        <div className="mt-6 flex justify-center gap-2">
          <Button asChild>
            <Link href="/">Go home</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/roadmap">See the roadmap</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
