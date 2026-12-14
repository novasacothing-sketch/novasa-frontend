import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Inbox,
  Settings,
  BarChart3,
  LogOut,
  ExternalLink,
  MessageSquareQuote,
  ListChecks,
  Menu,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { clearAdminToken } from "@/lib/admin-auth";
import { cn } from "@/lib/utils";
import { useState } from "react";

const nav = [
  { to: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/reports", label: "Reports", icon: BarChart3 },
  { to: "/admin/products", label: "Products", icon: Package },
  { to: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { to: "/admin/reviews", label: "Review queue", icon: MessageSquareQuote },
  { to: "/admin/manage-reviews", label: "Manage reviews", icon: ListChecks },
  { to: "/admin/submissions", label: "Form submissions", icon: Inbox },
  { to: "/admin/settings", label: "Site settings", icon: Settings },
] as const;

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [sidebarOpen, setSidebarOpen] = useState(false);

  function logout() {
    clearAdminToken();
    window.location.href = "/admin/login";
  }

  return (
    <div className="min-h-screen bg-secondary text-foreground">
      {/* Mobile header */}
      <div className="flex items-center justify-between border-b border-border bg-background px-4 py-4 lg:hidden">
        <div>
          <p className="text-xs tracking-[.24em] text-accent">NOVASA</p>
          <h1 className="font-display text-lg">Admin</h1>
        </div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="rounded-md p-2 hover:bg-muted"
        >
          {sidebarOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <div className="mx-auto flex min-h-screen max-w-[1400px] flex-col lg:flex-row">
        {/* Sidebar */}
        <aside
          className={cn(
            "border-b border-border bg-background lg:w-64 lg:border-b-0 lg:border-r",
            "absolute inset-x-0 top-20 z-40 max-h-[calc(100vh-80px)] overflow-y-auto transition-all lg:static lg:top-auto lg:max-h-none",
            sidebarOpen ? "block px-4 py-4" : "hidden lg:block lg:px-5 lg:py-6"
          )}
        >
          <div className="hidden lg:block">
            <p className="text-xs tracking-[.24em] text-accent">NOVASA</p>
            <h1 className="font-display text-2xl">Admin</h1>
          </div>

          <nav className={cn("space-y-1", sidebarOpen ? "mt-4" : "lg:mt-8")}>
            {nav.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition hover:bg-muted",
                  pathname.startsWith(to) && "bg-muted font-medium"
                )}
              >
                <Icon className="size-5 shrink-0" />
                <span>{label}</span>
              </Link>
            ))}
          </nav>

          <div className={cn("space-y-2 border-t border-border pt-6", sidebarOpen ? "mt-6" : "lg:mt-8")}>
            <Button
              asChild
              variant="outline"
              size="sm"
              className="w-full justify-start text-xs sm:text-sm"
            >
              <a href="/" target="_blank" rel="noreferrer">
                <ExternalLink className="size-4 shrink-0" />
                <span>View storefront</span>
              </a>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-start text-xs sm:text-sm"
              onClick={logout}
            >
              <LogOut className="size-4 shrink-0" />
              <span>Sign out</span>
            </Button>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 px-4 py-6 sm:px-6 md:px-8 lg:px-10">
          {children}
        </main>
      </div>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}
