import { useState } from "react";
import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageSquare, ArrowUp, MessageCircle, User, Flame } from "lucide-react";

type Post = {
  id: string;
  title: string;
  author: string;
  time: string;
  flair: string;
  flairColor: string;
  upvotes: number;
  comments: number;
  content: string;
};

const MOCK_POSTS: Post[] = [
  {
    id: "p1",
    title: "Episode 7 Discussion - The Shrine Opens [SPOILERS]",
    author: "NeonMod",
    time: "2h ago",
    flair: "Episode Discussion",
    flairColor: "bg-primary/20 text-primary",
    upvotes: 1420,
    comments: 385,
    content: "What did everyone think about the cliffhanger? I knew the courier was hiding something...",
  },
  {
    id: "p2",
    title: "[Theory] The glitches aren't bugs, they're messages",
    author: "DataMiner99",
    time: "5h ago",
    flair: "Theory",
    flairColor: "bg-accent/20 text-accent",
    upvotes: 850,
    comments: 120,
    content: "If you pause at 12:04, the hex code translates to 'WAKE UP'.",
  },
  {
    id: "p3",
    title: "Fanart of Mina in her new gear",
    author: "ArtStationer",
    time: "8h ago",
    flair: "Fan Art",
    flairColor: "bg-amber-500/20 text-amber-500",
    upvotes: 2100,
    comments: 56,
    content: "(Image placeholder)",
  },
];

export default function Forum() {
  const [posts, setPosts] = useState(MOCK_POSTS);

  return (
    <div className="space-y-6" data-testid="page-forum">
      <div className="surface rounded-3xl p-6" data-testid="header-forum">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-display text-2xl font-semibold" data-testid="text-forum-title">
              Community Forum
            </h1>
            <p className="mt-1 text-sm text-muted-foreground" data-testid="text-forum-subtitle">
              Discuss episodes, theories, and fan art.
            </p>
          </div>
          <Button className="rounded-xl" data-testid="button-create-post">
            <MessageSquare size={16} className="mr-2" />
            Create Post
          </Button>
        </div>

        <div className="mt-6 flex gap-2 overflow-x-auto pb-2" data-testid="tabs-forum">
          <Button variant="secondary" className="rounded-full bg-card/60" data-testid="tab-hot">
            <Flame size={16} className="mr-2 text-orange-500" />
            Hot
          </Button>
          <Button variant="ghost" className="rounded-full hover:bg-card/40" data-testid="tab-new">
            New
          </Button>
          <Button variant="ghost" className="rounded-full hover:bg-card/40" data-testid="tab-top">
            Top
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
        <div className="space-y-4" data-testid="list-posts">
          {posts.map((post) => (
            <div
              key={post.id}
              className="surface card-hover flex gap-4 rounded-2xl p-4 transition-all"
              data-testid={`card-post-${post.id}`}
            >
              <div className="flex flex-col items-center gap-1 rounded-xl bg-background/30 p-2 text-center">
                <button className="text-muted-foreground hover:text-primary" aria-label="upvote">
                  <ArrowUp size={20} />
                </button>
                <span className="text-sm font-bold">{post.upvotes}</span>
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Badge variant="secondary" className={`rounded-full border-0 ${post.flairColor}`}>
                    {post.flair}
                  </Badge>
                  <span>• Posted by u/{post.author}</span>
                  <span>• {post.time}</span>
                </div>
                <h3 className="mt-2 text-lg font-semibold leading-tight" data-testid={`text-post-title-${post.id}`}>
                  {post.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                  {post.content}
                </p>
                <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
                  <button className="flex items-center gap-1 hover:text-foreground">
                    <MessageCircle size={16} />
                    {post.comments} Comments
                  </button>
                  <button className="flex items-center gap-1 hover:text-foreground">
                    Share
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="surface rounded-2xl p-5" data-testid="card-sidebar-about">
            <h3 className="font-semibold">About Community</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              The official mock community for AniFlix. Be kind and respectful.
            </p>
            <div className="mt-4 flex items-center gap-2 text-sm">
              <div className="h-2 w-2 rounded-full bg-green-500" />
              <span>1.2k Online</span>
            </div>
            <Separator className="my-4" />
            <div className="space-y-2">
               <div className="flex justify-between text-sm">
                 <span>Created</span>
                 <span className="text-muted-foreground">Feb 3, 2026</span>
               </div>
            </div>
          </div>

          <div className="surface rounded-2xl p-5" data-testid="card-sidebar-rules">
             <h3 className="font-semibold">Rules</h3>
             <ol className="mt-3 list-decimal space-y-2 pl-4 text-sm text-muted-foreground">
               <li>No spoilers in titles</li>
               <li>Be respectful</li>
               <li>Source your fan art</li>
             </ol>
          </div>
        </div>
      </div>
    </div>
  );
}

function Separator({ className }: { className?: string }) {
  return <div className={`h-[1px] w-full bg-border/60 ${className}`} />;
}
