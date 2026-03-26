import { ReactNode, useState } from "react";
import { Link, useLocation } from "wouter";
import {
  FilePlus,
  MessageSquare,
  LayoutDashboard,
  Shield,
  ChevronRight,
  Pin,
  PinOff,
} from "lucide-react";
import { useRole } from "@/lib/roleContext";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  {
    label: "Catálogo",
    path: "/",
    icon: LayoutDashboard,
    description: "Explorar e pesquisar dados",
  },
  {
    label: "Nova Consulta",
    path: "/nova-consulta",
    icon: FilePlus,
    description: "Catalogar consultas SQL",
  },
  {
    label: "Assistente IA",
    path: "/chat",
    icon: MessageSquare,
    description: "Fazer perguntas ao catálogo",
  },
];

function OracleLogo({ expanded }: { expanded: boolean }) {
  return (
    <div className="flex items-center gap-2.5 overflow-hidden">
      <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center">
        <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
          <ellipse cx="16" cy="16" rx="15" ry="15" fill="none" stroke="#C74634" strokeWidth="3.5"/>
          <ellipse cx="16" cy="16" rx="8.5" ry="8.5" fill="none" stroke="#C74634" strokeWidth="3.5"/>
        </svg>
      </div>
      <div
        className={cn(
          "overflow-hidden transition-all duration-300 ease-in-out",
          expanded ? "w-36 opacity-100" : "w-0 opacity-0"
        )}
      >
        <svg viewBox="0 0 116 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-5 w-auto">
          <text
            x="0" y="19"
            fontFamily="Arial, Helvetica, sans-serif"
            fontSize="20"
            fontWeight="700"
            fill="#C74634"
            letterSpacing="1.5"
          >
            ORACLE
          </text>
        </svg>
        <p className="text-[10px] text-sidebar-foreground/40 leading-none mt-0.5 whitespace-nowrap font-medium tracking-wide uppercase">
          Data Catalog
        </p>
      </div>
    </div>
  );
}

function Sidebar() {
  const [location] = useLocation();
  const { isManager } = useRole();
  const [pinned, setPinned] = useState(false);
  const [hovered, setHovered] = useState(false);

  const isExpanded = pinned || hovered;

  return (
    <aside
      className={cn(
        "relative flex-shrink-0 flex flex-col h-full bg-sidebar text-sidebar-foreground border-r border-sidebar-border",
        "transition-all duration-300 ease-in-out",
        isExpanded ? "w-60" : "w-[60px]"
      )}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Logo */}
      <div className={cn(
        "flex items-center border-b border-sidebar-border flex-shrink-0",
        "transition-all duration-300",
        isExpanded ? "px-4 py-4 gap-3" : "px-0 py-4 justify-center"
      )}>
        <OracleLogo expanded={isExpanded} />
      </div>

      {/* Nav */}
      <nav className="flex-1 py-3 space-y-0.5 overflow-hidden">
        {!isExpanded && (
          <div className="h-6" />
        )}
        {isExpanded && (
          <p className="px-4 mb-2 pt-1 text-[10px] font-semibold uppercase tracking-widest text-sidebar-foreground/35">
            Menu
          </p>
        )}
        {NAV_ITEMS.map(({ label, path, icon: Icon, description }) => {
          const isActive = location === path || (path !== "/" && location.startsWith(path));
          return (
            <Link key={path} href={path}>
              <button
                title={!isExpanded ? label : undefined}
                className={cn(
                  "w-full flex items-center text-left transition-all duration-150",
                  "relative group/item",
                  isExpanded
                    ? "px-3 mx-2 gap-3 py-2.5 rounded-lg w-[calc(100%-16px)]"
                    : "justify-center py-3 px-0 w-full rounded-none",
                  isActive
                    ? isExpanded
                      ? "bg-sidebar-primary/18 text-sidebar-primary border border-sidebar-primary/25"
                      : "text-sidebar-primary"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                )}
              >
                {/* Active indicator strip for collapsed */}
                {isActive && !isExpanded && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 bg-sidebar-primary rounded-r-full" />
                )}

                <Icon className={cn(
                  "flex-shrink-0 transition-colors",
                  isExpanded ? "w-4 h-4" : "w-5 h-5",
                  isActive ? "text-sidebar-primary" : ""
                )} />

                <div className={cn(
                  "overflow-hidden transition-all duration-300 ease-in-out flex-1 min-w-0",
                  isExpanded ? "opacity-100 w-auto" : "opacity-0 w-0"
                )}>
                  <p className="text-sm font-medium leading-tight whitespace-nowrap">{label}</p>
                  <p className="text-[11px] leading-tight opacity-55 truncate whitespace-nowrap">{description}</p>
                </div>

                {isActive && isExpanded && (
                  <ChevronRight className="w-3.5 h-3.5 opacity-50 flex-shrink-0" />
                )}
              </button>
            </Link>
          );
        })}
      </nav>

      {/* Footer: mode badge + pin button */}
      <div className={cn(
        "border-t border-sidebar-border flex-shrink-0 transition-all duration-300",
        isExpanded ? "px-3 py-3 space-y-2" : "py-3 px-0 flex flex-col items-center gap-2"
      )}>
        {/* Role badge */}
        <div className={cn(
          "flex items-center gap-2 rounded-lg text-xs",
          isExpanded ? "px-3 py-2" : "justify-center py-1.5 px-0 w-full",
          isManager
            ? "bg-orange-500/12 text-orange-300 border border-orange-500/20"
            : "bg-sidebar-accent/60 text-sidebar-foreground/55"
        )}>
          <Shield className="w-3.5 h-3.5 flex-shrink-0" />
          <div className={cn(
            "overflow-hidden transition-all duration-300",
            isExpanded ? "opacity-100 w-auto" : "opacity-0 w-0"
          )}>
            <p className="font-semibold whitespace-nowrap">{isManager ? "Modo Gestor" : "Modo Usuário"}</p>
            <p className="opacity-65 whitespace-nowrap">{isManager ? "Acesso administrativo" : "Somente leitura"}</p>
          </div>
        </div>

        {/* Pin toggle — only visible when hovered or pinned */}
        <button
          onClick={() => setPinned((p) => !p)}
          title={pinned ? "Desafixar barra lateral" : "Fixar barra lateral aberta"}
          className={cn(
            "flex items-center gap-2 rounded-lg text-xs text-sidebar-foreground/40 hover:text-sidebar-foreground/80 hover:bg-sidebar-accent transition-all duration-200",
            isExpanded ? "px-3 py-1.5 w-full" : "justify-center py-1.5 px-0 w-full",
            !isExpanded && !pinned && "opacity-0 pointer-events-none"
          )}
        >
          {pinned
            ? <PinOff className="w-3.5 h-3.5 flex-shrink-0" />
            : <Pin className="w-3.5 h-3.5 flex-shrink-0" />
          }
          <span className={cn(
            "overflow-hidden transition-all duration-300 whitespace-nowrap",
            isExpanded ? "opacity-100 w-auto" : "opacity-0 w-0"
          )}>
            {pinned ? "Desafixar" : "Fixar barra lateral"}
          </span>
        </button>
      </div>
    </aside>
  );
}

function Header() {
  const { role, setRole } = useRole();

  return (
    <header className="h-13 flex items-center justify-between px-6 bg-white border-b border-border flex-shrink-0">
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground font-medium">Simular Perfil:</span>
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
            Usuário
          </button>
          <button
            onClick={() => setRole("manager")}
            className={cn(
              "px-4 py-1.5 rounded-md text-sm font-medium transition-all duration-150",
              role === "manager"
                ? "bg-primary text-white shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Gestor
          </button>
        </div>
        <div className={cn(
          "w-8 h-8 rounded-full flex items-center justify-center font-semibold text-sm",
          role === "manager"
            ? "bg-primary/15 text-primary"
            : "bg-muted text-muted-foreground"
        )}>
          {role === "manager" ? "G" : "U"}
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
