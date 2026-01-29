import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getMockUser, setMockUser, clearMockUser, MockUser } from "@/lib/authMock";
import { toast } from "sonner";

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

export default function Account() {
  const [user, setUser] = useState<MockUser | null>(null);

  useEffect(() => {
    setUser(getMockUser());
  }, []);

  const avatarText = useMemo(() => {
    if (!user) return "?";
    return initials(user.name) || "U";
  }, [user]);

  return (
    <div className="space-y-6">
      <div className="surface rounded-3xl p-6" data-testid="card-account">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <h1 className="text-display text-2xl font-semibold" data-testid="text-account-title">
              Account
            </h1>
            <p className="mt-1 text-sm text-muted-foreground" data-testid="text-account-subtitle">
              Your profile, plan, and quick settings.
            </p>
          </div>

          {!user ? (
            <div className="flex items-center gap-2">
              <Link href="/auth/login">
                <a data-testid="link-account-login">
                  <Button variant="secondary" className="rounded-xl" data-testid="button-account-login">
                    Log in
                  </Button>
                </a>
              </Link>
              <Link href="/auth/signup">
                <a data-testid="link-account-signup">
                  <Button className="rounded-xl" data-testid="button-account-signup">
                    Sign up
                  </Button>
                </a>
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Button
                variant="secondary"
                className="rounded-xl"
                onClick={() => {
                  clearMockUser();
                  setUser(null);
                  toast("Logged out");
                }}
                data-testid="button-logout"
              >
                Log out
              </Button>
            </div>
          )}
        </div>

        {!user ? (
          <div className="mt-6 rounded-2xl border border-border/60 bg-card/30 p-5" data-testid="card-account-guest">
            <div className="text-display text-lg font-semibold" data-testid="text-guest-title">
              You’re browsing as a guest
            </div>
            <p className="mt-1 text-sm text-muted-foreground" data-testid="text-guest-subtitle">
              Log in to keep a watchlist and resume across devices (mocked).
            </p>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 md:grid-cols-[1fr_1.1fr]">
            <div className="surface rounded-2xl p-5" data-testid="card-profile">
              <div className="flex items-center gap-4">
                <div className="grid h-12 w-12 place-items-center rounded-2xl border border-border/60 bg-background/30 text-display text-base font-semibold" data-testid="img-avatar">
                  {avatarText}
                </div>
                <div>
                  <div className="text-display text-lg font-semibold" data-testid="text-username">
                    {user.name}
                  </div>
                  <div className="text-sm text-muted-foreground" data-testid="text-email">
                    {user.email}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <Badge className="rounded-full" data-testid="badge-plan">
                  {user.plan}
                </Badge>
                <Badge variant="secondary" className="rounded-full bg-background/40" data-testid="badge-status">
                  Active
                </Badge>
              </div>

              <div className="mt-5">
                <div className="text-sm text-muted-foreground" data-testid="text-member-since">
                  Member since: Jan 2026
                </div>
              </div>
            </div>

            <div className="surface rounded-2xl p-5" data-testid="card-settings">
              <div className="text-display text-lg font-semibold" data-testid="text-settings-title">
                Quick settings
              </div>
              <p className="mt-1 text-sm text-muted-foreground" data-testid="text-settings-subtitle">
                These are frontend-only toggles.
              </p>

              <div className="mt-4 space-y-3">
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
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="surface rounded-3xl p-5" data-testid="card-account-extra">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-display text-lg font-semibold" data-testid="text-watchlist-title">
              Watchlist (mock)
            </div>
            <div className="mt-1 text-sm text-muted-foreground" data-testid="text-watchlist-subtitle">
              In this prototype, adding titles doesn’t persist.
            </div>
          </div>
          <Badge variant="secondary" className="rounded-full bg-background/40" data-testid="badge-watchlist-count">
            0 items
          </Badge>
        </div>

        <div className="mt-4 rounded-2xl border border-border/60 bg-card/30 p-5 text-sm text-muted-foreground" data-testid="empty-watchlist">
          Your watchlist is empty.
        </div>
      </div>
    </div>
  );
}
