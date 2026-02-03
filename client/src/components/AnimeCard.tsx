import { Link } from "wouter";
import { Anime } from "@/lib/mockData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Play, Plus, BookOpen } from "lucide-react";


function accentToGrad(accent: Anime["accent"]) {
  switch (accent) {
    case "cyan":
      return "from-primary/30 via-primary/10 to-transparent";
    case "violet":
      return "from-accent/30 via-accent/10 to-transparent";
    case "amber":
      return "from-amber-400/25 via-amber-400/10 to-transparent";
    default:
      return "from-primary/30 via-primary/10 to-transparent";
  }
}

export function AnimeCard({ anime }: { anime: Anime }) {
  return (
    <div
      className="surface card-hover overflow-hidden rounded-2xl"
      data-testid={`card-anime-${anime.id}`}
    >
      <div className="relative">
        <div
          className={
            "relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border/60 bg-card/30"
          }
        >
          <div
            className={
              "absolute inset-0 bg-gradient-to-br " + accentToGrad(anime.accent)
            }
          />
          <div className="absolute inset-0 opacity-70" style={{ background: "radial-gradient(600px 220px at 20% 20%, rgba(255,255,255,.10), transparent 50%), radial-gradient(520px 260px at 80% 70%, rgba(0,0,0,.35), transparent 55%)" }} />
          <div className="absolute bottom-3 left-3 right-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="rounded-full bg-background/40" data-testid={`badge-maturity-${anime.id}`}>
                {anime.maturity}
              </Badge>
              <Badge variant="secondary" className="rounded-full bg-background/40" data-testid={`badge-episodes-${anime.id}`}>
                {anime.episodes} {anime.type === "anime" ? "eps" : "chaps"}
              </Badge>
              <Badge variant="secondary" className="rounded-full bg-background/40" data-testid={`badge-rating-${anime.id}`}>
                {anime.rating.toFixed(1)}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-display text-base font-semibold" data-testid={`text-title-${anime.id}`}>
              {anime.title}
            </div>
            <div className="mt-1 text-sm text-muted-foreground" data-testid={`text-tagline-${anime.id}`}>
              {anime.tagline}
            </div>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {anime.genres.slice(0, 3).map((g) => (
            <span
              key={g}
              className="rounded-full border border-border/60 bg-card/30 px-2.5 py-1 text-xs text-muted-foreground"
              data-testid={`chip-genre-${anime.id}-${g.toLowerCase().replace(/\s+/g, "-")}`}
            >
              {g}
            </span>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-2">
          <Link href={`/watch?id=${anime.id}`}>
            <a
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:opacity-95 focus-neon"
              data-testid={`link-watch-${anime.id}`}
            >
              {anime.type === "anime" ? <Play size={16} /> : <BookOpen size={16} />}
              {anime.type === "anime" ? "Watch" : "Read"}
            </a>
          </Link>
          <Button variant="secondary" className="rounded-xl" data-testid={`button-add-${anime.id}`}>
            <Plus size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
}
