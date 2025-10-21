import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";
import { Package, Home as HomeIcon, FileText, Settings } from "lucide-react";
import Home from "@/pages/home";
import Catalog from "@/pages/catalog";
import Configurator from "@/pages/configurator";
import Orders from "@/pages/orders";
import Admin from "@/pages/admin";
import NotFound from "@/pages/not-found";

function Header() {
  const [location] = useLocation();
  
  const isActive = (path: string) => location === path;
  
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/">
              <span className="flex items-center gap-2 font-bold text-xl text-foreground hover:text-primary transition-colors cursor-pointer" data-testid="link-logo">
                <Package className="h-6 w-6 text-primary" />
                <span>Doorwin</span>
              </span>
            </Link>
            
            <nav className="hidden md:flex items-center gap-1">
              <Button
                variant={isActive("/") ? "secondary" : "ghost"}
                size="sm"
                asChild
              >
                <Link href="/" data-testid="nav-home">
                  <HomeIcon className="mr-2 h-4 w-4" />
                  Home
                </Link>
              </Button>
              <Button
                variant={isActive("/catalog") || isActive("/configurator") ? "secondary" : "ghost"}
                size="sm"
                asChild
              >
                <Link href="/catalog" data-testid="nav-catalog">
                  <Package className="mr-2 h-4 w-4" />
                  Catalog
                </Link>
              </Button>
              <Button
                variant={isActive("/orders") ? "secondary" : "ghost"}
                size="sm"
                asChild
              >
                <Link href="/orders" data-testid="nav-orders">
                  <FileText className="mr-2 h-4 w-4" />
                  Orders
                </Link>
              </Button>
              <Button
                variant={isActive("/admin") ? "secondary" : "ghost"}
                size="sm"
                asChild
              >
                <Link href="/admin" data-testid="nav-admin">
                  <Settings className="mr-2 h-4 w-4" />
                  Admin
                </Link>
              </Button>
            </nav>
          </div>
          
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/catalog" component={Catalog} />
      <Route path="/configurator" component={Configurator} />
      <Route path="/orders" component={Orders} />
      <Route path="/admin" component={Admin} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background">
          <Header />
          <Router />
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
