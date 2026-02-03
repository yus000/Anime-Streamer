import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ModeProvider } from "@/lib/modeContext";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Browse from "@/pages/Browse";
import Watch from "@/pages/Watch";
import Forum from "@/pages/Forum";
import Account from "@/pages/Account";
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";
import { AniFlixShell } from "@/components/AniFlixShell";

function Router() {
  return (
    <Switch>
      <Route path="/">
        <AniFlixShell>
          <Home />
        </AniFlixShell>
      </Route>

      <Route path="/browse">
        <AniFlixShell>
          <Browse />
        </AniFlixShell>
      </Route>

      <Route path="/watch">
        <AniFlixShell>
          <Watch />
        </AniFlixShell>
      </Route>

      <Route path="/forum">
        <AniFlixShell>
          <Forum />
        </AniFlixShell>
      </Route>

      <Route path="/account">
        <AniFlixShell>
          <Account />
        </AniFlixShell>
      </Route>

      <Route path="/auth/login">
        <AniFlixShell>
          <Login />
        </AniFlixShell>
      </Route>

      <Route path="/auth/signup">
        <AniFlixShell>
          <Signup />
        </AniFlixShell>
      </Route>

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ModeProvider>
          <Toaster />
          <Router />
        </ModeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
