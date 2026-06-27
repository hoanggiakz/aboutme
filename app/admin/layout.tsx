import Link from "next/link";
import { LogOut } from "lucide-react";
import { getCurrentAdmin } from "@/lib/auth";
import { logoutAction } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

const nav = [
  ["Dashboard", "/admin/dashboard"],
  ["Hero", "/admin/hero"],
  ["About", "/admin/about"],
  ["Projects", "/admin/projects"],
  ["Skills", "/admin/skills"],
  ["Timeline", "/admin/timeline"],
  ["Resume", "/admin/resume"],
  ["SEO", "/admin/seo"],
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await getCurrentAdmin();

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="glass-nav sticky top-0 z-50 border-b">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
          <Link href="/" className="text-sm font-semibold">
            Portfolio CMS
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            {admin ? (
              <form action={logoutAction}>
                <Button type="submit" variant="ghost" size="icon" title="Sign out">
                  <LogOut className="h-4 w-4" />
                </Button>
              </form>
            ) : null}
          </div>
        </div>
      </header>
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 lg:grid-cols-[220px_1fr]">
        {admin ? (
          <aside className="h-fit rounded-lg border bg-card p-2">
            <nav className="grid gap-1">
              {nav.map(([label, href]) => (
                <Button key={href} asChild variant="ghost" className="justify-start">
                  <Link href={href}>{label}</Link>
                </Button>
              ))}
            </nav>
          </aside>
        ) : null}
        <div className={admin ? "" : "lg:col-span-2"}>{children}</div>
      </div>
    </div>
  );
}
