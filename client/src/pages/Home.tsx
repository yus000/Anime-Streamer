import { Link } from "wouter";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnimeCard } from "@/components/AnimeCard";
import { animeCatalog, genreRows } from "@/lib/mockData";
import { useMode } from "@/lib/modeContext";
import { PlayCircle, Sparkles, Star, BookOpen } from "lucide-react";

export default function Home() {
  const { mode } = useMode();

  // Filter content based on mode
  const filteredCatalog = animeCatalog.filter((a) => a.type === mode);
  const hero = filteredCatalog[0] || animeCatalog[0];

  return (
    <div className="space-y-8">
      <motion.section
        key={mode} // Re-animate on mode switch
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="surface neon-ring overflow-hidden rounded-3xl"
        data-testid="section-hero"
      >
        <div className="relative p-6 md:p-10">
          <div className="absolute inset-0 opacity-70" style={{ background: mode === "anime" ? "radial-gradient(700px 320px at 15% 20%, hsl(195 95% 55% / .28), transparent 60%), radial-gradient(820px 360px at 85% 10%, hsl(284 92% 62% / .22), transparent 55%), radial-gradient(700px 340px at 70% 90%, hsl(40 94% 58% / .12), transparent 60%)" : "radial-gradient(700px 320px at 15% 20%, hsl(40 95% 55% / .28), transparent 60%), radial-gradient(820px 360px at 85% 10%, hsl(10 92% 62% / .22), transparent 55%)" }} />
          <div className="relative grid gap-6 md:grid-cols-[1.25fr_0.9fr] md:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="rounded-full" data-testid="badge-hero-exclusive">
                  <Sparkles size={14} />
                  Exclusive Drop
                </Badge>
                <Badge variant="secondary" className="rounded-full bg-background/40" data-testid="badge-hero-quality">
                  {mode === "anime" ? "Ultra HD" : "High Res"}
                </Badge>
                <Badge variant="secondary" className="rounded-full bg-background/40" data-testid="badge-hero-subdub">
                  {mode === "anime" ? "Sub & Dub" : "Official Trans"}
                </Badge>
              </div>

              <h1 className="text-display mt-4 text-3xl font-semibold leading-tight md:text-5xl" data-testid="text-hero-title">
                {hero.title}
              </h1>
              <p className="mt-3 max-w-xl text-base text-muted-foreground md:text-lg" data-testid="text-hero-tagline">
                {hero.tagline}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Button asChild className="rounded-xl" data-testid="button-hero-play">
                   <Link href={`/watch?id=${hero.id}`}>
                    {mode === "anime" ? <PlayCircle size={18} /> : <BookOpen size={18} />}
                    {mode === "anime" ? "Start watching" : "Start reading"}
                   </Link>
                </Button>
                <Link href="/browse">
                  <a className="rounded-xl px-3 py-2 text-sm text-muted-foreground hover:bg-card/50 hover:text-foreground focus-neon" data-testid="link-hero-browse">
                    Browse library
                  </a>
                </Link>
                <div className="ml-1 flex items-center gap-2 text-sm text-muted-foreground" data-testid="text-hero-rating">
                  <Star size={16} className="text-amber-300" />
                  {hero.rating.toFixed(1)} • {hero.year} • {hero.episodes} {mode === "anime" ? "eps" : "chaps"}
                </div>
              </div>
            </div>

            <div className="relative">
              <div
                className="aspect-[4/5] w-full overflow-hidden rounded-3xl border border-border/60 bg-card/30"
                data-testid="card-hero-poster"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-primary/10 to-transparent" />
                <div className="absolute inset-0 opacity-80" style={{ background: "radial-gradient(520px 240px at 30% 30%, rgba(255,255,255,.10), transparent 55%), radial-gradient(520px 240px at 70% 80%, rgba(0,0,0,.55), transparent 60%)" }} />
                <div className="absolute bottom-4 left-4 right-4" data-testid="card-continue-watching">
                  <div className="surface rounded-2xl p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-display text-base font-semibold" data-testid="text-continue-title">
                          Continue {mode === "anime" ? "watching" : "reading"}
                        </div>
                        <div className="mt-1 text-sm text-muted-foreground" data-testid="text-continue-subtitle">
                          {mode === "anime" ? 'Neon Shrine • Episode 7' : 'Ink Drifter • Chapter 4'}
                        </div>
                      </div>
                      <Button
                        size="sm"
                        className="h-9 rounded-xl"
                        data-testid="button-continue-play"
                      >
                        {mode === "anime" ? <PlayCircle size={16} /> : <BookOpen size={16} />}
                        {mode === "anime" ? "Play" : "Read"}
                      </Button>
                    </div>

                    <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-background/40" data-testid="progress-continue">
                      <div className="h-full w-[62%] rounded-full bg-primary" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {genreRows.map((row) => {
        const items = filteredCatalog.filter(row.filter);
        if (items.length === 0) return null;
        
        return (
          <section key={row.id} className="space-y-3" data-testid={`section-row-${row.id}`}>
            <div className="flex items-end justify-between gap-3">
              <h2 className="text-display text-lg font-semibold" data-testid={`text-row-title-${row.id}`}>
                {row.title}
              </h2>
              <Link href="/browse">
                <a className="text-sm text-muted-foreground hover:text-foreground" data-testid={`link-row-more-${row.id}`}>
                  See all
                </a>
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((a) => (
                <AnimeCard key={a.id} anime={a} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
