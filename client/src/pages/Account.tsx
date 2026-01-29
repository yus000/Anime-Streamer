import { useEffect, useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { getMockUser, setMockUser, MockUser } from "@/lib/authMock";
import { animeCatalog } from "@/lib/mockData";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import { Play, Plus, Settings } from "lucide-react";

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

function accentToGrad(accent: "cyan" | "violet" | "amber") {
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

function MyListCard({
  anime,
  inList,
  onToggle,
}: {
  anime: (typeof animeCatalog)[number];
  inList: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={cn(
        "group relative h-full overflow-hidden rounded-2xl border border-border/60 bg-card/25",
        "card-hover"
      )}
      data-testid={`card-mylist-${anime.id}`}
    >
      <div className="relative aspect-[16/9] w-full">
        <div className={"absolute inset-0 bg-gradient-to-br " + accentToGrad(anime.accent)} />
        <div
          className="absolute inset-0 opacity-80"
          style={{
            background:
              "radial-gradient(520px 220px at 20% 25%, rgba(255,255,255,.10), transparent 55%), radial-gradient(520px 240px at 80% 80%, rgba(0,0,0,.55), transparent 60%)",
          }}
        />

        <div className="absolute left-3 top-3 flex items-center gap-2">
          <Badge
            variant="secondary"
            className="rounded-full bg-background/40"
            data-testid={`badge-mylist-rating-${anime.id}`}
          >
            {anime.rating.toFixed(1)}
          </Badge>
          <Badge
            variant="secondary"
            className="rounded-full bg-background/40"
            data-testid={`badge-mylist-episodes-${anime.id}`}
          >
            {anime.episodes} eps
          </Badge>
        </div>

        <div
          className={cn(
            "pointer-events-none absolute inset-x-0 bottom-0 h-20",
            "bg-gradient-to-t from-background/80 to-transparent"
          )}
        />

        <div
          className={cn(
            "absolute bottom-3 left-3 right-3",
            "translate-y-2 opacity-0 transition-all duration-200",
            "group-hover:translate-y-0 group-hover:opacity-100"
          )}
        >
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              className="h-9 rounded-xl"
              data-testid={`button-mylist-play-${anime.id}`}
              onClick={() => toast(`Playing ${anime.title} (mock)`) }
            >
              <Play size={16} />
              Play
            </Button>
            <Button
              size="sm"
              variant="secondary"
              className="h-9 rounded-xl"
              data-testid={`button-mylist-toggle-${anime.id}`}
              onClick={onToggle}
            >
              <Plus size={16} className={inList ? "rotate-45" : ""} />
              {inList ? "Remove" : "My List"}
            </Button>
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="text-display text-base font-semibold" data-testid={`text-mylist-title-${anime.id}`}>
          {anime.title}
        </div>
        <div className="mt-1 line-clamp-2 text-sm text-muted-foreground" data-testid={`text-mylist-tagline-${anime.id}`}>
          {anime.tagline}
        </div>
      </div>
    </div>
  );
}

export default function Account() {
  const [user, setUser] = useState<MockUser | null>(null);
  const [myListIds, setMyListIds] = useState<string[]>(["neon-shrine", "midnight-bento", "crimson-arc", "iron-sakura"]);

  useEffect(() => {
    const existing = getMockUser();
    if (existing) {
      setUser(existing);
      return;
    }

    const seeded: MockUser = {
      name: "Kairo",
      email: "kairo@aniflix.com",
      plan: "Premium",
      avatarSeed: "kairo@aniflix.com",
    };

    setMockUser(seeded);
    setUser(seeded);
  }, []);

  const avatarText = useMemo(() => {
    if (!user) return "?";
    return initials(user.name) || "U";
  }, [user]);

  const myList = useMemo(() => {
    const map = new Map(animeCatalog.map((a) => [a.id, a] as const));
    return myListIds
      .map((id) => map.get(id))
      .filter(Boolean) as (typeof animeCatalog)[number][];
  }, [myListIds]);

  const toggleList = (id: string) => {
    setMyListIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((x) => x !== id) : [id, ...prev];
      toast(exists ? "Removed from My List" : "Added to My List");
      return next;
    });
  };

  if (!user) {
    return null;
  }

  return (
    <div className="space-y-6">
      <section className="surface neon-ring overflow-hidden rounded-3xl" data-testid="section-account-hero">
        <div className="relative p-6 md:p-8">
          <div
            className="absolute inset-0 opacity-70"
            style={{
              background:
                "radial-gradient(700px 320px at 12% 10%, hsl(195 95% 55% / .22), transparent 60%), radial-gradient(760px 320px at 88% 15%, hsl(284 92% 62% / .20), transparent 55%), radial-gradient(700px 340px at 70% 120%, hsl(40 94% 58% / .10), transparent 60%)",
            }}
          />

          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <div
                className="grid h-14 w-14 place-items-center rounded-2xl border border-border/60 bg-background/30 text-display text-lg font-semibold"
                data-testid="img-avatar"
              >
                {avatarText}
              </div>
              <div>
                <div className="text-display text-2xl font-semibold" data-testid="text-username">
                  {user.name}
                </div>
                <div className="mt-1 text-sm text-muted-foreground" data-testid="text-email">
                  {user.email}
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <Badge className="rounded-full" data-testid="badge-plan">
                    {user.plan}
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="rounded-full bg-background/40"
                    data-testid="badge-profile-active"
                  >
                    Profile: Active
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="rounded-full bg-background/40"
                    data-testid="badge-recently-watched"
                  >
                    Recently watched: 3
                  </Badge>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="secondary"
                className="rounded-xl"
                data-testid="button-manage-profiles"
                onClick={() => toast("Manage profiles (mock)")}
              >
                <Settings size={16} />
                Manage profiles
              </Button>
              <Button
                className="rounded-xl"
                data-testid="button-continue-watching"
                onClick={() => toast("Continuing: Neon Shrine • Ep 7 (mock)")}
              >
                <Play size={16} />
                Continue watching
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="surface rounded-3xl p-6" data-testid="section-account-settings">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-display text-lg font-semibold" data-testid="text-settings-title">
              Profile settings
            </h2>
            <p className="mt-1 text-sm text-muted-foreground" data-testid="text-settings-subtitle">
              Netflix-inspired: quick edits and a clean, confident layout.
            </p>
          </div>
          <Badge
            variant="secondary"
            className="rounded-full bg-background/40"
            data-testid="badge-security"
          >
            Secure sign-in (mock)
          </Badge>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <label className="block" data-testid="field-display-name">
            <div className="mb-1 text-sm text-muted-foreground">Display name</div>
            <Input
              defaultValue={user.name}
              className="h-11 rounded-2xl bg-background/30"
              data-testid="input-display-name"
              onBlur={(e) => {
                const next = { ...user, name: e.target.value };
                setMockUser(next);
                setUser(next);
                toast("Saved");
              }}
            />
          </label>

          <div className="rounded-2xl border border-border/60 bg-card/30 p-4" data-testid="card-plan">
            <div className="text-sm text-muted-foreground" data-testid="text-plan-label">
              Plan
            </div>
            <div className="mt-1 flex items-center justify-between gap-3">
              <div className="text-display text-base font-semibold" data-testid="text-plan-name">
                Premium
              </div>
              <Button
                size="sm"
                variant="secondary"
                className="h-9 rounded-xl"
                data-testid="button-change-plan"
                onClick={() => toast("Change plan (mock)")}
              >
                Change
              </Button>
            </div>
            <div className="mt-2 text-xs text-muted-foreground" data-testid="text-plan-detail">
              Ultra HD • 4 screens • Downloads
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-3" data-testid="section-mylist">
        <div className="flex items-end justify-between gap-3">
          <div>
            <h2 className="text-display text-lg font-semibold" data-testid="text-mylist-title">
              My List
            </h2>
            <p className="mt-1 text-sm text-muted-foreground" data-testid="text-mylist-subtitle">
              Hover a title for quick actions. Scroll sideways like Netflix.
            </p>
          </div>
          <Badge
            variant="secondary"
            className="rounded-full bg-card/40"
            data-testid="badge-mylist-count"
          >
            {myList.length} title{myList.length === 1 ? "" : "s"}
          </Badge>
        </div>

        <div className="relative" data-testid="carousel-mylist">
          <Carousel
            opts={{ align: "start", dragFree: true }}
            className="px-12"
            data-testid="carousel-container-mylist"
          >
            <CarouselContent className="-ml-3" data-testid="carousel-content-mylist">
              {myList.map((a) => (
                <CarouselItem
                  key={a.id}
                  className="basis-[86%] pl-3 sm:basis-[52%] lg:basis-[34%]"
                  data-testid={`carousel-item-mylist-${a.id}`}
                >
                  <MyListCard
                    anime={a}
                    inList={myListIds.includes(a.id)}
                    onToggle={() => toggleList(a.id)}
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious
              variant="secondary"
              className="-left-1 h-10 w-10 rounded-2xl bg-background/50 backdrop-blur"
              data-testid="button-carousel-prev"
            />
            <CarouselNext
              variant="secondary"
              className="-right-1 h-10 w-10 rounded-2xl bg-background/50 backdrop-blur"
              data-testid="button-carousel-next"
            />
          </Carousel>
        </div>
      </section>
    </div>
  );
}
