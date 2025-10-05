import { Switch, Route, Link, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect, useState } from "react";
import { initTelegramWebApp, getTelegramUser } from "@/lib/telegram";
import { Hash, Send, Users, LayoutDashboard, MessageCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Dashboard from "@/pages/Dashboard";
import ChannelParsing from "@/pages/ChannelParsing";
import GroupParsing from "@/pages/GroupParsing";
import Broadcasting from "@/pages/Broadcasting";
import AudienceParsing from "@/pages/AudienceParsing";
import Instructions from "@/pages/Instructions";
import { useTranslate } from "@/i18n";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/channels" component={ChannelParsing} />
      <Route path="/groups" component={GroupParsing} />
      <Route path="/broadcast" component={Broadcasting} />
      <Route path="/audience" component={AudienceParsing} />
      <Route path="/instructions" component={Instructions} />
      <Route component={Dashboard} />
    </Switch>
  );
}

function App() {
  const [location] = useLocation();
  const [user, setUser] = useState<any>(null);
  const { t } = useTranslate();

  useEffect(() => {
    const tg = initTelegramWebApp();
    if (tg) {
      const tgUser = getTelegramUser();
      setUser(tgUser);
    }
  }, []);

  const navItems = [
    { path: "/", label: t.nav.dashboard, icon: LayoutDashboard },
    { path: "/channels", label: t.nav.channelParsing, icon: Hash },
    { path: "/groups", label: t.nav.groupParsing, icon: MessageCircle },
    { path: "/audience", label: t.nav.audience, icon: Users },
    { path: "/broadcast", label: t.nav.broadcasting, icon: Send },
  ];

  const NavLink = ({ path, label, icon: Icon }: any) => {
    const isActive = location === path;
    
    return (
      <Link 
        href={path}
        className="flex flex-col items-center justify-center gap-1.5 flex-1 min-w-0 py-2"
        data-testid={`link-${label.toLowerCase().replace(/\s+/g, '-')}`}
      >
        <Icon className={`w-6 h-6 flex-shrink-0 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
        <span className={`text-[10px] leading-tight text-center ${isActive ? "text-primary font-medium" : "text-muted-foreground"}`}>
          {label}
        </span>
      </Link>
    );
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background flex flex-col">
          <header className="sticky top-0 z-50 bg-background pt-3 px-4">
            <Link href="/instructions">
              <button 
                className="w-full frosted-glass-nav h-12 rounded-2xl flex items-center justify-center gap-2.5 border-[1.5px] border-border/40 hover:border-primary/40 transition-colors"
                data-testid="button-instructions"
              >
                <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
                  <Send className="w-4 h-4 text-primary-foreground" />
                </div>
                <h1 className="text-base font-semibold" data-testid="text-app-title">{t.app.title}</h1>
              </button>
            </Link>
          </header>

          <main className="flex-1 pb-16">
            <Router />
          </main>

          <nav className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 safe-area-bottom">
            <div className="frosted-glass-nav flex items-stretch h-16 max-w-screen-lg mx-auto">
              {navItems.map((item) => (
                <NavLink key={item.path} {...item} />
              ))}
            </div>
          </nav>
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
