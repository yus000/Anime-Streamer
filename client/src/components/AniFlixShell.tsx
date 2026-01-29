import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Film, Search, Sparkles, User2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AniFlixShell({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  const nav = [
    { href: "/", label: "Home", icon: Film },
    { href: "/browse", label: "Browse", icon: Search },
    { href: "/account", label: "Account", icon: User2 },
  ];

  return (
    <div className="min-h-screen app-bg">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/40 backdrop-blur supports-[backdrop-filter]:bg-background/30">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <Link href="/">
            <a
              className="group flex items-center gap-2 rounded-xl px-2 py-1 focus-neon"
              data-testid="link-brand"
            >
              <span className="relative grid h-9 w-9 place-items-center rounded-xl border border-border/70 bg-card/40 shadow-sm">
                <span className="absolute inset-0 rounded-xl opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100" style={{ background: "radial-gradient(circle at 30% 20%, hsl(195 95% 55% / .45), transparent 60%), radial-gradient(circle at 80% 70%, hsl(284 92% 62% / .35), transparent 55%)" }} />
                <Sparkles className="relative" size={18} />
              </span>
              <div className="leading-tight">
                <div className="text-display text-[14px] font-semibold tracking-tight">AniFlix</div>
                <div className="text-xs text-muted-foreground">Anime streaming</div>
              </div>
            </a>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {nav.map((n) => {
              const active = location === n.href;
              const Icon = n.icon;
              return (
                <Link key={n.href} href={n.href}>
                  <a
                    className={
                      "group flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition-colors focus-neon " +
                      (active
                        ? "bg-card/60 text-foreground"
                        : "text-muted-foreground hover:bg-card/50 hover:text-foreground")
                    }
                    data-testid={`link-nav-${n.label.toLowerCase()}`}
                  >
                    <Icon size={16} className={active ? "text-primary" : "text-muted-foreground group-hover:text-foreground"} />
                    {n.label}
                  </a>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/auth/login">
              <a data-testid="link-header-login">
                <Button variant="secondary" className="rounded-xl" data-testid="button-header-login">
                  Log in
                </Button>
              </a>
            </Link>
            <Link href="/auth/signup">
              <a data-testid="link-header-signup">
                <Button className="rounded-xl" data-testid="button-header-signup">
                  Sign up
                </Button>
              </a>
            </Link>
          </div>
        </div>

        <div className="mx-auto block w-full max-w-6xl px-4 pb-3 md:hidden">
          <div className="grid grid-cols-3 gap-2">
            {nav.map((n) => {
              const active = location === n.href;
              const Icon = n.icon;
              return (
                <Link key={n.href} href={n.href}>
                  <a
                    className={
                      "flex items-center justify-center gap-2 rounded-xl border px-3 py-2 text-sm focus-neon " +
                      (active
                        ? "border-primary/40 bg-card/70 text-foreground"
                        : "border-border/60 bg-card/40 text-muted-foreground")
                    }
                    data-testid={`link-bottom-${n.label.toLowerCase()}`}
                  >
                    <Icon size={16} className={active ? "text-primary" : "text-muted-foreground"} />
                    {n.label}
                  </a>
                </Link>
              );
            })}
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 py-8">
        {children}
      </main>

      <footer className="mx-auto w-full max-w-6xl px-4 pb-10">
        <div className="flex flex-col items-start justify-between gap-3 border-t border-border/60 pt-6 md:flex-row md:items-center">
          <div className="text-sm text-muted-foreground" data-testid="text-footer-copy">
            AniFlix is a frontend-only prototype.
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1" data-testid="text-footer-tagline">
              <Film size={14} />
              Built for anime lovers.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
