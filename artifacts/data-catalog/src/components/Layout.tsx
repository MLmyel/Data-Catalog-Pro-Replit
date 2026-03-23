import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import {
  Database,
  FilePlus,
  MessageSquare,
  LayoutDashboard,
  Shield,
  ChevronRight,
} from "lucide-react";
import { useRole } from "@/lib/roleContext";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  {
    label: "Catalog",
    path: "/",
    icon: LayoutDashboard,
    description: "Browse & search data",
  },
  {
    label: "New Query",
    path: "/new-query",
    icon: FilePlus,
    description: "Ingest SQL queries",
  },
  {
    label: "AI Assistant",
    path: "/chat",
    icon: MessageSquare,
    description: "Ask questions",
  },
];

function Sidebar() {
  const [location] = useLocation();
  const { isManager } = useRole();

  return (
    <aside className="w-64 flex-shrink-0 flex flex-col h-full bg-sidebar text-sidebar-foreground border-r border-sidebar-border">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-sidebar-border">
        <div className="w-9 h-9 rounded-lg bg-sidebar-primary flex items-center justify-center shadow-sm">
          <Database className="w-5 h-5 text-sidebar-primary-foreground" />
        </div>
        <div>
          <p className="text-sm font-semibold text-sidebar-foreground leading-tight">Data Catalog</p>
          <p className="text-xs text-sidebar-foreground/50 leading-tight">Automated</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        <p className="px-2 mb-2 text-xs font-semibold uppercase tracking-wider text-sidebar-foreground/40">
          Navigation
        </p>
        {NAV_ITEMS.map(({ label, path, icon: Icon, description }) => {
          const isActive = location === path;
          return (
            <Link key={path} href={path}>
              <button
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all duration-150",
                  isActive
                    ? "bg-sidebar-primary/20 text-sidebar-primary border border-sidebar-primary/30"
                    : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
              >
                <Icon className={cn("w-4.5 h-4.5 flex-shrink-0", isActive ? "text-sidebar-primary" : "")} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium leading-tight">{label}</p>
                  <p className="text-xs leading-tight opacity-60 truncate">{description}</p>
                </div>
                {isActive && <ChevronRight className="w-3.5 h-3.5 opacity-60 flex-shrink-0" />}
              </button>
            </Link>
          );
        })}
      </nav>

      {/* Role indicator at bottom */}
      <div className="px-4 py-4 border-t border-sidebar-border">
        <div className={cn(
          "flex items-center gap-2 px-3 py-2 rounded-lg text-xs",
          isManager
            ? "bg-amber-500/15 text-amber-300 border border-amber-500/20"
            : "bg-sidebar-accent/60 text-sidebar-foreground/60"
        )}>
          <Shield className="w-3.5 h-3.5 flex-shrink-0" />
          <div>
            <p className="font-semibold capitalize">{isManager ? "Manager" : "User"} Mode</p>
            <p className="opacity-70">{isManager ? "Full admin access" : "Read-only view"}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

function Header() {
  const { role, setRole } = useRole();

  return (
    <header className="h-14 flex items-center justify-between px-6 bg-white border-b border-border flex-shrink-0">
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground">Simulate View:</span>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1 bg-muted rounded-lg p-1">
          <button
            onClick={() => setRole("user")}
            className={cn(
              "px-4 py-1.5 rounded-md text-sm font-medium transition-all duration-150",
              role === "user"
                ? "bg-white text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            User
          </button>
          <button
            onClick={() => setRole("manager")}
            className={cn(
              "px-4 py-1.5 rounded-md text-sm font-medium transition-all duration-150",
              role === "manager"
                ? "bg-amber-500 text-white shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Manager
          </button>
        </div>
        <div className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center text-primary font-semibold text-sm">
          {role === "manager" ? "M" : "U"}
        </div>
      </div>
    </header>
  );
}

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
