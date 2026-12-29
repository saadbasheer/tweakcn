"use client";

import Logo from "@/assets/logo.svg";
import { Separator } from "@/components/ui/separator";
import { ThemeToggle } from "@/components/theme-toggle";
import Link from "next/link";

export function Header() {
  return (
    <header className="border-b">
      <div className="flex items-center justify-between gap-2 p-4">
        <div className="flex items-center gap-1">
          <Link href="/" className="flex items-center gap-2">
            <Logo className="size-6" title="AI UI Studio" />
            <span className="hidden font-bold md:block">AI UI Studio</span>
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/editor/theme"
            className="text-muted-foreground hover:text-foreground text-sm transition-colors"
          >
            Editor
          </Link>
          <Separator orientation="vertical" className="h-4" />
          <Link
            href="/ai"
            className="text-muted-foreground hover:text-foreground text-sm transition-colors"
          >
            AI Generate
          </Link>
          <Separator orientation="vertical" className="h-4" />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
