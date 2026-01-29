import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { setMockUser } from "@/lib/authMock";
import { toast } from "sonner";

const schema = z.object({
  name: z.string().min(2, "Enter your name"),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(4, "Password must be at least 4 characters"),
});

type FormValues = z.infer<typeof schema>;

export default function Signup() {
  const [, navigate] = useLocation();
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", password: "" },
  });

  return (
    <div className="mx-auto max-w-xl">
      <div className="surface neon-ring overflow-hidden rounded-3xl" data-testid="card-signup">
        <div className="p-6 md:p-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-display text-2xl font-semibold" data-testid="text-signup-title">
                Create your account
              </h1>
              <p className="mt-1 text-sm text-muted-foreground" data-testid="text-signup-subtitle">
                Start your anime-only stream (mock).
              </p>
            </div>
            <Badge className="rounded-full" data-testid="badge-signup">
              AniFlix
            </Badge>
          </div>

          <form
            className="mt-6 space-y-4"
            onSubmit={form.handleSubmit((values) => {
              setMockUser({
                name: values.name,
                email: values.email,
                plan: "Free",
                avatarSeed: values.email,
              });
              toast("Account created");
              navigate("/account");
            })}
            data-testid="form-signup"
          >
            <div>
              <label className="mb-1 block text-sm text-muted-foreground" htmlFor="signup-name">
                Name
              </label>
              <Input
                id="signup-name"
                placeholder="Your name"
                className="h-11 rounded-2xl bg-background/30"
                {...form.register("name")}
                data-testid="input-name"
              />
              {form.formState.errors.name?.message ? (
                <div className="mt-1 text-sm text-destructive" data-testid="error-name">
                  {form.formState.errors.name?.message}
                </div>
              ) : null}
            </div>

            <div>
              <label className="mb-1 block text-sm text-muted-foreground" htmlFor="signup-email">
                Email
              </label>
              <Input
                id="signup-email"
                type="email"
                placeholder="you@domain.com"
                className="h-11 rounded-2xl bg-background/30"
                {...form.register("email")}
                data-testid="input-email"
              />
              {form.formState.errors.email?.message ? (
                <div className="mt-1 text-sm text-destructive" data-testid="error-email">
                  {form.formState.errors.email?.message}
                </div>
              ) : null}
            </div>

            <div>
              <label className="mb-1 block text-sm text-muted-foreground" htmlFor="signup-password">
                Password
              </label>
              <Input
                id="signup-password"
                type="password"
                placeholder="••••••••"
                className="h-11 rounded-2xl bg-background/30"
                {...form.register("password")}
                data-testid="input-password"
              />
              {form.formState.errors.password?.message ? (
                <div className="mt-1 text-sm text-destructive" data-testid="error-password">
                  {form.formState.errors.password?.message}
                </div>
              ) : null}
            </div>

            <Button type="submit" className="h-11 w-full rounded-2xl" data-testid="button-submit">
              Sign up
            </Button>
          </form>

          <div className="mt-5 flex items-center justify-between text-sm">
            <span className="text-muted-foreground" data-testid="text-signup-switch">
              Already have an account?
            </span>
            <Link href="/auth/login">
              <a className="text-sm text-primary hover:opacity-90" data-testid="link-login">
                Log in
              </a>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
