import { useMemo, useState } from "react";
import { animeCatalog } from "@/lib/mockData";
import { AnimeCard } from "@/components/AnimeCard";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function Browse() {
  const [query, setQuery] = useState("");

  const genres = useMemo(() => {
    const set = new Set<string>();
    animeCatalog.forEach((a) => a.genres.forEach((g) => set.add(g)));
    return Array.from(set).sort();
  }, []);

  const [activeGenre, setActiveGenre] = useState<string | "all">("all");
  const [activeType, setActiveType] = useState<"all" | "series" | "movie">("all");

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return animeCatalog.filter((a) => {
      const matchesQuery =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.tagline.toLowerCase().includes(q) ||
        a.genres.some((g) => g.toLowerCase().includes(q));

      const matchesGenre =
        activeGenre === "all" || a.genres.includes(activeGenre);

      const isMovie = a.episodes <= 1;
      const type: "movie" | "series" = isMovie ? "movie" : "series";
      const matchesType = activeType === "all" || activeType === type;

      return matchesQuery && matchesGenre && matchesType;
    });
  }, [query, activeGenre, activeType]);

  return (
    <div className="space-y-6">
      <div className="surface rounded-3xl p-5" data-testid="card-browse-header">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-display text-2xl font-semibold" data-testid="text-browse-title">
              Browse
            </h1>
            <p className="mt-1 text-sm text-muted-foreground" data-testid="text-browse-subtitle">
              Search titles, filter by genre, and jump into your next obsession.
            </p>
          </div>

          <div className="w-full md:w-[360px]">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search anime, genres, vibes…"
              className="h-11 rounded-2xl bg-background/30"
              data-testid="input-search"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2" data-testid="group-type">
            <button
              className={
                "rounded-full border px-3 py-1.5 text-sm transition-colors focus-neon " +
                (activeType === "all"
                  ? "border-primary/40 bg-card/70 text-foreground"
                  : "border-border/60 bg-card/30 text-muted-foreground hover:text-foreground")
              }
              onClick={() => setActiveType("all")}
              data-testid="button-type-all"
            >
              All
            </button>
            <button
              className={
                "rounded-full border px-3 py-1.5 text-sm transition-colors focus-neon " +
                (activeType === "series"
                  ? "border-primary/40 bg-card/70 text-foreground"
                  : "border-border/60 bg-card/30 text-muted-foreground hover:text-foreground")
              }
              onClick={() => setActiveType("series")}
              data-testid="button-type-series"
            >
              Series
            </button>
            <button
              className={
                "rounded-full border px-3 py-1.5 text-sm transition-colors focus-neon " +
                (activeType === "movie"
                  ? "border-primary/40 bg-card/70 text-foreground"
                  : "border-border/60 bg-card/30 text-muted-foreground hover:text-foreground")
              }
              onClick={() => setActiveType("movie")}
              data-testid="button-type-movie"
            >
              Movie
            </button>
          </div>

          <div className="flex flex-wrap gap-2" data-testid="group-genre">
            <button
              className={
                "rounded-full border px-3 py-1.5 text-sm transition-colors focus-neon " +
                (activeGenre === "all"
                  ? "border-primary/40 bg-card/70 text-foreground"
                  : "border-border/60 bg-card/30 text-muted-foreground hover:text-foreground")
              }
              onClick={() => setActiveGenre("all")}
              data-testid="button-genre-all"
            >
              All
            </button>

            {genres.map((g) => (
              <button
                key={g}
                className={
                  "rounded-full border px-3 py-1.5 text-sm transition-colors focus-neon " +
                  (activeGenre === g
                    ? "border-primary/40 bg-card/70 text-foreground"
                    : "border-border/60 bg-card/30 text-muted-foreground hover:text-foreground")
                }
                onClick={() => setActiveGenre(g)}
                data-testid={`button-genre-${g.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-sm text-muted-foreground" data-testid="text-browse-count">
          {items.length} title{items.length === 1 ? "" : "s"}
        </div>
        <Badge variant="secondary" className="rounded-full bg-card/40" data-testid="badge-browse-hint">
          Tip: try “mystery”
        </Badge>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((a) => (
          <AnimeCard key={a.id} anime={a} />
        ))}
      </div>
    </div>
  );
}
