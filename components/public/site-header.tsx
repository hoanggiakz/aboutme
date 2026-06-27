import Link from "next/link";
import { Download, LayoutDashboard } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";

const nav = [
  { href: "/#about", label: "About" },
  { href: "/#projects", label: "Projects" },
  { href: "/#skills", label: "Skills" },
  { href: "/#timeline", label: "Timeline" },
];

export function SiteHeader({ resumeUrl }: { resumeUrl?: string | null }) {
  return (
    <header className="glass-nav sticky top-0 z-50 border-b">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="text-sm font-semibold">
          Hoang Gia
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <Button key={item.href} asChild variant="ghost" size="sm">
              <Link href={item.href}>{item.label}</Link>
            </Button>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          {resumeUrl ? (
            <Button asChild variant="ghost" size="icon" title="Download resume">
              <a href={resumeUrl} target="_blank" rel="noreferrer">
                <Download className="h-4 w-4" />
              </a>
            </Button>
          ) : null}
          <Button asChild variant="ghost" size="icon" title="Admin">
            <Link href="/admin/dashboard">
              <LayoutDashboard className="h-4 w-4" />
            </Link>
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
