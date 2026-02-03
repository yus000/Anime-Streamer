import { useMemo, useState } from "react";
import { Link, useLocation } from "wouter";
import { animeCatalog } from "@/lib/mockData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { useMode } from "@/lib/modeContext";
import { ChevronLeft, MessageSquare, PlayCircle, Star, BookOpen, Send, User } from "lucide-react";

type WatchComment = {
  id: string;
  name: string;
  handle: string;
  minutesAgo: number;
  text: string;
  likes: number;
};

type ChatMessage = {
  id: string;
  user: string;
  text: string;
  color: string;
};

function makeEpisodes(count: number, type: "anime" | "manga") {
  return Array.from({ length: Math.max(1, count) }).map((_, idx) => {
    const n = idx + 1;
    return {
      id: String(n),
      number: n,
      title: type === "anime" ? `Episode ${n}` : `Chapter ${n}`,
      duration: type === "anime" ? (n % 3 === 0 ? "26m" : "24m") : (n % 2 === 0 ? "18 pages" : "22 pages"),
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
  const { mode } = useMode();
  const params = useMemo(() => new URLSearchParams(location.split("?")[1] ?? ""), [location]);
  const animeId = params.get("id") ?? (mode === "anime" ? "neon-shrine" : "ink-drifter");

  const anime = useMemo(() => animeCatalog.find((a) => a.id === animeId) ?? animeCatalog[0], [animeId]);

  const episodes = useMemo(() => makeEpisodes(anime.episodes, anime.type), [anime.episodes, anime.type]);
  const [selectedEpisode, setSelectedEpisode] = useState(() => Math.min(7, Math.max(1, anime.episodes)));
  const selected = episodes.find((e) => e.number === selectedEpisode) ?? episodes[0];

  const [comments, setComments] = useState<WatchComment[]>([
    {
      id: "c1",
      name: "Mina",
      handle: "@mina",
      minutesAgo: 18,
      text: "That transition into the shrine scene was insane. The sound design is doing SO much work.",
      likes: 42,
    },
    {
      id: "c2",
      name: "Kaito",
      handle: "@kaito",
      minutesAgo: 54,
      text: "Episode 7 finally connects the mystery threads. I’m obsessed.",
      likes: 17,
    },
  ]);

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { id: "1", user: "NeonFan", text: "OMG THE OPENING!!!", color: "text-primary" },
    { id: "2", user: "GamerGirl", text: "First time watcher here", color: "text-amber-400" },
    { id: "3", user: "ShadowX", text: "Wait for the drop...", color: "text-cyan-400" },
    { id: "4", user: "Kira", text: "This animation budget is insane", color: "text-violet-400" },
  ]);

  const [commentText, setCommentText] = useState("");
  const [chatInput, setChatInput] = useState("");

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const newMessage = {
      id: Date.now().toString(),
      user: "You",
      text: chatInput,
      color: "text-foreground",
    };
    setChatMessages((prev) => [...prev, newMessage]);
    setChatInput("");
  };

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
            {anime.episodes} {anime.type === "anime" ? "eps" : "chaps"}
          </Badge>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          <section className="surface neon-ring overflow-hidden rounded-3xl" data-testid="section-watch-player">
             {anime.type === "anime" ? (
              <div className="relative aspect-video w-full bg-black">
                {/* Mock Video Player */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                     <PlayCircle size={64} className="mx-auto text-white/50" />
                     <p className="mt-4 text-white/50">Video Player Mockup</p>
                  </div>
                </div>
                 <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                    <h2 className="text-lg font-semibold text-white">{selected.title}</h2>
                 </div>
              </div>
             ) : (
               <div className="relative min-h-[600px] w-full bg-card/20 p-4">
                 {/* Mock Manga Reader */}
                 <div className="mx-auto max-w-2xl space-y-4">
                   <div className="aspect-[2/3] w-full rounded bg-white/5" />
                   <div className="aspect-[2/3] w-full rounded bg-white/5" />
                   <div className="text-center text-muted-foreground">End of Chapter Preview</div>
                 </div>
               </div>
             )}
          </section>

          <div className="surface rounded-3xl p-6" data-testid="card-episode-details">
             <h1 className="text-2xl font-semibold">{anime.title}</h1>
             <p className="mt-2 text-muted-foreground">{anime.tagline}</p>
             <div className="mt-4 flex flex-wrap gap-2">
               {anime.genres.map(g => (
                 <Badge key={g} variant="outline" className="border-border/60 bg-background/20">{g}</Badge>
               ))}
             </div>
          </div>

          <section className="surface rounded-3xl p-5" data-testid="section-comments">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <MessageSquare size={18} className="text-muted-foreground" />
                  <h2 className="text-display text-lg font-semibold" data-testid="text-comments-title">
                    Comments
                  </h2>
                </div>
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
              <div className="flex justify-end">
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
                   <div className="flex items-center gap-2">
                      <div className="font-semibold">{c.name}</div>
                      <div className="text-xs text-muted-foreground">{c.handle}</div>
                   </div>
                   <p className="mt-2 text-sm text-muted-foreground">{c.text}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar: Episode List & Chat */}
        <div className="space-y-6">
           {anime.type === "anime" && (
             <div className="surface rounded-3xl p-4 flex h-[400px] flex-col" data-testid="card-live-chat">
               <div className="flex items-center gap-2 border-b border-border/60 pb-3">
                 <div className="relative h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                 <span className="font-semibold">Live Chat</span>
                 <span className="ml-auto text-xs text-muted-foreground">1.5k online</span>
               </div>
               
               <ScrollArea className="flex-1 py-4">
                 <div className="space-y-3 pr-3">
                   {chatMessages.map(msg => (
                     <div key={msg.id} className="text-sm">
                       <span className={`font-bold ${msg.color}`}>{msg.user}: </span>
                       <span className="text-muted-foreground">{msg.text}</span>
                     </div>
                   ))}
                 </div>
               </ScrollArea>

               <form onSubmit={handleChatSubmit} className="mt-2 flex gap-2">
                 <Input 
                   value={chatInput}
                   onChange={e => setChatInput(e.target.value)}
                   placeholder="Say something..."
                   className="h-9 bg-background/40"
                 />
                 <Button size="icon" className="h-9 w-9 shrink-0">
                   <Send size={14} />
                 </Button>
               </form>
             </div>
           )}

           <div className="surface rounded-3xl p-4" data-testid="card-episode-list">
              <div className="mb-4 font-semibold">{anime.type === "anime" ? "Episodes" : "Chapters"}</div>
              <ScrollArea className="h-[300px] pr-3">
                  <div className="space-y-2">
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
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">{ep.title}</span>
                            <span className="text-xs text-muted-foreground">{ep.duration}</span>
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
  );
}
