import { useMemo, useState } from "react";
import { Link, useLocation } from "wouter";
import { animeCatalog } from "@/lib/mockData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { ChevronLeft, MessageSquare, PlayCircle, Star } from "lucide-react";

type WatchComment = {
  id: string;
  name: string;
  handle: string;
  minutesAgo: number;
  text: string;
  likes: number;
};

function makeEpisodes(count: number) {
  return Array.from({ length: Math.max(1, count) }).map((_, idx) => {
    const n = idx + 1;
    return {
      id: String(n),
      number: n,
      title:
        n === 1
          ? "First Light"
          : n === 2
            ? "A Quiet Glitch"
            : n === 3
              ? "Night Market Protocol"
              : n === 4
                ? "Signals in the Rain"
                : n === 5
                  ? "Ghost Firmware"
                  : n === 6
                    ? "The Shrine Opens"
                    : n === 7
                      ? "Signal in the Shrine"
                      : n === 8
                        ? "Neon Pilgrims"
                        : n === 9
                          ? "The Static Choir"
                          : n === 10
                            ? "Afterimage"
                            : `Episode ${n}`,
      duration: n % 3 === 0 ? "26m" : n % 2 === 0 ? "24m" : "25m",
      watched: n <= 6,
    };
  });
}

function accentGrad(accent: "cyan" | "violet" | "amber") {
  switch (accent) {
    case "cyan":
      return "from-primary/40 via-primary/10 to-transparent";
    case "violet":
      return "from-accent/40 via-accent/10 to-transparent";
    case "amber":
      return "from-amber-400/30 via-amber-400/10 to-transparent";
    default:
      return "from-primary/40 via-primary/10 to-transparent";
  }
}

export default function Watch() {
  const [location, navigate] = useLocation();
  const params = useMemo(() => new URLSearchParams(location.split("?")[1] ?? ""), [location]);
  const animeId = params.get("id") ?? "neon-shrine";

  const anime = useMemo(() => animeCatalog.find((a) => a.id === animeId) ?? animeCatalog[0], [animeId]);

  const episodes = useMemo(() => makeEpisodes(anime.episodes), [anime.episodes]);
  const [selectedEpisode, setSelectedEpisode] = useState(() => Math.min(7, Math.max(1, anime.episodes)));
  const selected = episodes.find((e) => e.number === selectedEpisode) ?? episodes[0];

  const [comments, setComments] = useState<WatchComment[]>([{
    id: "c1",
    name: "Mina",
    handle: "@mina",
    minutesAgo: 18,
    text: "That transition into the shrine scene was insane. The sound design is doing SO much work.",
    likes: 42,
  }, {
    id: "c2",
    name: "Kaito",
    handle: "@kaito",
    minutesAgo: 54,
    text: "Episode 7 finally connects the mystery threads. I’m obsessed.",
    likes: 17,
  }, {
    id: "c3",
    name: "Rin",
    handle: "@rin",
    minutesAgo: 123,
    text: "Subtle detail: the neon glyphs match the courier map from ep 2.",
    likes: 9,
  }]);

  const [commentText, setCommentText] = useState("");

  return (
    <div className="space-y-6" data-testid="page-watch">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            className="rounded-xl"
            onClick={() => navigate("/browse")}
            data-testid="button-back"
          >
            <ChevronLeft size={16} />
            Back
          </Button>

          <Link href="/browse">
            <a className="text-sm text-muted-foreground hover:text-foreground" data-testid="link-breadcrumb-browse">
              Browse
            </a>
          </Link>
          <span className="text-sm text-muted-foreground" aria-hidden>
            / 
          </span>
          <span className="text-sm" data-testid="text-breadcrumb-title">
            {anime.title}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2" data-testid="group-watch-badges">
          <Badge variant="secondary" className="rounded-full bg-card/40" data-testid="badge-watch-maturity">
            {anime.maturity}
          </Badge>
          <Badge variant="secondary" className="rounded-full bg-card/40" data-testid="badge-watch-year">
            {anime.year}
          </Badge>
          <Badge variant="secondary" className="rounded-full bg-card/40" data-testid="badge-watch-episodes">
            {anime.episodes} eps
          </Badge>
        </div>
      </div>

      <section className="surface neon-ring overflow-hidden rounded-3xl" data-testid="section-watch-hero">
        <div className="relative p-6 md:p-8">
          <div
            className={"absolute inset-0 opacity-70 bg-gradient-to-br " + accentGrad(anime.accent)}
            aria-hidden
          />
          <div
            className="absolute inset-0 opacity-70"
            style={{
              background:
                "radial-gradient(760px 320px at 18% 20%, rgba(255,255,255,.10), transparent 55%), radial-gradient(820px 380px at 88% 78%, rgba(0,0,0,.45), transparent 60%)",
            }}
            aria-hidden
          />

          <div className="relative grid gap-6 lg:grid-cols-[1.25fr_0.9fr] lg:items-start">
            <div>
              <h1 className="text-display text-2xl font-semibold md:text-4xl" data-testid="text-watch-title">
                {anime.title}
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-muted-foreground md:text-base" data-testid="text-watch-tagline">
                {anime.tagline}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2" data-testid="group-watch-genres">
                {anime.genres.map((g) => (
                  <span
                    key={g}
                    className="rounded-full border border-border/60 bg-background/30 px-3 py-1 text-xs text-muted-foreground"
                    data-testid={`chip-genre-${g.toLowerCase().replace(/\s+/g, "-")}`}
                  >
                    {g}
                  </span>
                ))}
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2" data-testid="grid-watch-stats">
                <div className="surface rounded-2xl p-4" data-testid="card-watch-rating">
                  <div className="text-xs text-muted-foreground" data-testid="text-rating-label">
                    Community rating
                  </div>
                  <div className="mt-1 flex items-center gap-2" data-testid="row-rating">
                    <Star size={16} className="text-amber-300" />
                    <div className="text-display text-xl font-semibold" data-testid="text-rating-value">
                      {anime.rating.toFixed(1)}
                    </div>
                    <div className="text-sm text-muted-foreground" data-testid="text-rating-scale">
                      / 10
                    </div>
                  </div>
                  <div className="mt-2 text-xs text-muted-foreground" data-testid="text-rating-hint">
                    Based on fan reviews (mock)
                  </div>
                </div>

                <div className="surface rounded-2xl p-4" data-testid="card-watch-description">
                  <div className="text-xs text-muted-foreground" data-testid="text-description-label">
                    Description
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground" data-testid="text-description-body">
                    {anime.episodes <= 1
                      ? "A cinematic one‑shot that hits like a storm — sharp, stylish, and impossible to look away."
                      : "A slow-burn mystery with neon edges — each episode peels back the city’s myths, one signal at a time."}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div
                className="relative aspect-video overflow-hidden rounded-3xl border border-border/60 bg-background/30"
                data-testid="player-preview"
              >
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(650px 260px at 25% 20%, rgba(255,255,255,.10), transparent 55%), radial-gradient(820px 320px at 80% 80%, rgba(0,0,0,.55), transparent 60%)",
                  }}
                  aria-hidden
                />
                <div className="absolute inset-0 bg-gradient-to-br from-background/10 via-background/40 to-background/80" aria-hidden />

                <div className="relative flex h-full flex-col justify-between p-4">
                  <div className="flex items-center justify-between gap-2">
                    <Badge className="rounded-full" data-testid="badge-now-playing">
                      Now playing
                    </Badge>
                    <Badge variant="secondary" className="rounded-full bg-background/40" data-testid="badge-episode-selected">
                      Ep {selected.number} • {selected.duration}
                    </Badge>
                  </div>

                  <div>
                    <div className="text-display text-base font-semibold" data-testid="text-episode-title">
                      {selected.title}
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <Button className="rounded-xl" data-testid="button-play">
                        <PlayCircle size={18} />
                        Play
                      </Button>
                      <Button variant="secondary" className="rounded-xl" data-testid="button-trailer">
                        Trailer
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="surface rounded-3xl p-4" data-testid="card-episode-list">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-display text-base font-semibold" data-testid="text-episodes-title">
                      Episodes
                    </div>
                    <div className="mt-0.5 text-xs text-muted-foreground" data-testid="text-episodes-subtitle">
                      Select an episode to watch
                    </div>
                  </div>

                  <div className="w-[160px]">
                    <Input
                      placeholder="Jump to…"
                      className="h-9 rounded-2xl bg-background/30"
                      inputMode="numeric"
                      value={String(selectedEpisode)}
                      onChange={(e) => {
                        const raw = e.target.value.replace(/[^0-9]/g, "");
                        const n = raw ? Number(raw) : 1;
                        const clamped = Math.min(anime.episodes, Math.max(1, n));
                        setSelectedEpisode(clamped);
                      }}
                      data-testid="input-episode-jump"
                    />
                  </div>
                </div>

                <Separator className="my-4" />

                <ScrollArea className="h-[320px] pr-3" data-testid="scroll-episodes">
                  <div className="space-y-2" data-testid="list-episodes">
                    {episodes.map((ep) => {
                      const active = ep.number === selectedEpisode;
                      return (
                        <button
                          key={ep.id}
                          className={
                            "w-full rounded-2xl border p-3 text-left transition-colors focus-neon " +
                            (active
                              ? "border-primary/40 bg-card/70"
                              : "border-border/60 bg-card/30 hover:bg-card/50")
                          }
                          onClick={() => setSelectedEpisode(ep.number)}
                          data-testid={`button-episode-${ep.number}`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-sm text-muted-foreground" data-testid={`text-episode-number-${ep.number}`}>
                                  Ep {ep.number}
                                </span>
                                {ep.watched ? (
                                  <span
                                    className="rounded-full border border-border/60 bg-background/30 px-2 py-0.5 text-[11px] text-muted-foreground"
                                    data-testid={`badge-watched-${ep.number}`}
                                  >
                                    Watched
                                  </span>
                                ) : null}
                              </div>
                              <div className="mt-1 truncate text-sm font-medium" data-testid={`text-episode-name-${ep.number}`}>
                                {ep.title}
                              </div>
                            </div>
                            <div className="text-xs text-muted-foreground" data-testid={`text-episode-duration-${ep.number}`}>
                              {ep.duration}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </ScrollArea>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="surface rounded-3xl p-5" data-testid="section-comments">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <MessageSquare size={18} className="text-muted-foreground" />
              <h2 className="text-display text-lg font-semibold" data-testid="text-comments-title">
                Comments
              </h2>
            </div>
            <p className="mt-1 text-sm text-muted-foreground" data-testid="text-comments-subtitle">
              Talk about the episode (mock comments)
            </p>
          </div>
          <Badge variant="secondary" className="rounded-full bg-card/40" data-testid="badge-comments-count">
            {comments.length}
          </Badge>
        </div>

        <div className="mt-4 grid gap-3" data-testid="form-comment">
          <Textarea
            placeholder="Add a comment…"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            className="min-h-[96px] rounded-2xl bg-background/30"
            data-testid="input-comment"
          />
          <div className="flex items-center justify-between gap-3">
            <div className="text-xs text-muted-foreground" data-testid="text-comment-hint">
              Be kind. No spoilers without a tag.
            </div>
            <Button
              className="rounded-xl"
              onClick={() => {
                const text = commentText.trim();
                if (!text) return;
                setComments((c) => [
                  {
                    id: `c-${Date.now()}`,
                    name: "You",
                    handle: "@you",
                    minutesAgo: 0,
                    text,
                    likes: 0,
                  },
                  ...c,
                ]);
                setCommentText("");
              }}
              data-testid="button-comment-submit"
            >
              Post
            </Button>
          </div>
        </div>

        <Separator className="my-5" />

        <div className="space-y-3" data-testid="list-comments">
          {comments.map((c) => (
            <div key={c.id} className="rounded-2xl border border-border/60 bg-card/30 p-4" data-testid={`card-comment-${c.id}`}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="text-sm font-medium" data-testid={`text-comment-name-${c.id}`}>
                      {c.name}
                    </div>
                    <div className="text-xs text-muted-foreground" data-testid={`text-comment-handle-${c.id}`}>
                      {c.handle}
                    </div>
                    <div className="text-xs text-muted-foreground" data-testid={`text-comment-time-${c.id}`}>
                      • {c.minutesAgo === 0 ? "just now" : `${c.minutesAgo}m ago`}
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground" data-testid={`text-comment-body-${c.id}`}>
                    {c.text}
                  </p>
                </div>

                <button
                  className="rounded-xl border border-border/60 bg-background/30 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground focus-neon"
                  onClick={() =>
                    setComments((all) =>
                      all.map((x) => (x.id === c.id ? { ...x, likes: x.likes + 1 } : x)),
                    )
                  }
                  data-testid={`button-like-${c.id}`}
                >
                  +1
                  <span className="ml-2" data-testid={`text-like-count-${c.id}`}>
                    {c.likes}
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
