import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Film, Search, Sparkles, User2, MessageSquare, BookOpen, Tv } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useMode } from "@/lib/modeContext";
import { Switch } from "@/components/ui/switch";

export function AniFlixShell({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const { mode, toggleMode } = useMode();

  const nav = [
    { href: "/", label: "Home", icon: Film },
    { href: "/browse", label: "Browse", icon: Search },
    { href: "/forum", label: "Forum", icon: MessageSquare },
    { href: "/account", label: "Account", icon: User2 },
  ];

  return (
    <div className={`min-h-screen app-bg ${mode === "manga" ? "theme-manga" : ""}`}>
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/40 backdrop-blur supports-[backdrop-filter]:bg-background/30">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <Link href="/">
            <a
              className="group flex items-center gap-2 rounded-xl px-2 py-1 focus-neon"
              data-testid="link-brand"
            >
              <span className="relative grid h-9 w-9 place-items-center rounded-xl border border-border/70 bg-card/40 shadow-sm">
                <span className="absolute inset-0 rounded-xl opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100" style={{ background: mode === "anime" ? "radial-gradient(circle at 30% 20%, hsl(195 95% 55% / .45), transparent 60%), radial-gradient(circle at 80% 70%, hsl(284 92% 62% / .35), transparent 55%)" : "radial-gradient(circle at 30% 20%, hsl(40 95% 55% / .45), transparent 60%), radial-gradient(circle at 80% 70%, hsl(10 92% 62% / .35), transparent 55%)" }} />
                <Sparkles className="relative" size={18} />
              </span>
              <div className="leading-tight">
                <div className="text-display text-[14px] font-semibold tracking-tight">AniFlix</div>
                <div className="text-xs text-muted-foreground">{mode === "anime" ? "Anime Streaming" : "Manga Reader"}</div>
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

          <div className="flex items-center gap-4">
             <div className="hidden items-center gap-2 sm:flex" data-testid="toggle-mode-container">
               <span className={`text-xs ${mode === "anime" ? "text-foreground font-medium" : "text-muted-foreground"}`}>Anime</span>
               <Switch 
                 checked={mode === "manga"} 
                 onCheckedChange={toggleMode}
                 className="data-[state=checked]:bg-amber-500"
                 data-testid="switch-mode"
               />
               <span className={`text-xs ${mode === "manga" ? "text-foreground font-medium" : "text-muted-foreground"}`}>Manga</span>
             </div>

            <div className="flex items-center gap-2">
              <Button asChild variant="secondary" className="rounded-xl" data-testid="button-header-login">
                <Link href="/auth/login" data-testid="link-header-login">Log in</Link>
              </Button>
              <Button asChild className="rounded-xl" data-testid="button-header-signup">
                <Link href="/auth/signup" data-testid="link-header-signup">Sign up</Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="mx-auto block w-full max-w-6xl px-4 pb-3 md:hidden">
          <div className="mb-3 flex items-center justify-center gap-3">
             <span className={`text-xs ${mode === "anime" ? "text-foreground font-medium" : "text-muted-foreground"}`}>Anime</span>
             <Switch 
               checked={mode === "manga"} 
               onCheckedChange={toggleMode}
               className="data-[state=checked]:bg-amber-500"
             />
             <span className={`text-xs ${mode === "manga" ? "text-foreground font-medium" : "text-muted-foreground"}`}>Manga</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {nav.map((n) => {
              const active = location === n.href;
              const Icon = n.icon;
              return (
                <Link key={n.href} href={n.href}>
                  <a
                    className={
                      "flex flex-col items-center justify-center gap-1 rounded-xl border px-2 py-2 text-[10px] sm:text-sm focus-neon " +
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
              Built for {mode === "anime" ? "anime" : "manga"} lovers.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
