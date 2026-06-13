import { Link } from "@tanstack/react-router";
import { Moon, Sun, Wrench, Menu, X } from "lucide-react";
import { useState } from "react";
import { useTheme } from "./theme-provider";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);

  const nav = [
    { to: "/", label: "Home" },
    { to: "/tools", label: "All Tools" },
    { to: "/categories", label: "Categories" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
  ] as const;

  return (
    <header className="sticky top-0 z-50 w-full glass border-b border-border/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-primary shadow-elegant group-hover:scale-105 transition-transform">
            <Wrench className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-display text-xl font-bold">
            Daily<span className="text-gradient">Tools</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {nav.map(n => (
            <Link
              key={n.to}
              to={n.to}
              className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-muted"
              activeProps={{ className: "text-foreground bg-muted" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {/* Premium Theme Switcher */}
          <div className="relative inline-flex items-center bg-secondary/80 p-0.5 rounded-full border border-border/40 shadow-soft w-[110px] h-[34px]">
            <div
              className="absolute top-0.5 bottom-0.5 rounded-full bg-gradient-primary shadow-elegant transition-all duration-300 ease-out"
              style={{
                left: theme === "light" ? "2px" : "54px",
                width: "54px",
              }}
            />
            
            <button
              onClick={() => theme === "dark" && toggle()}
              className={`relative z-10 flex-1 flex items-center justify-center gap-1.5 h-full rounded-full text-[11px] font-semibold tracking-wide transition-colors duration-200 cursor-pointer ${
                theme === "light" ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
              aria-label="Light mode"
            >
              <Sun className="h-3.5 w-3.5" />
            </button>

            <button
              onClick={() => theme === "light" && toggle()}
              className={`relative z-10 flex-1 flex items-center justify-center gap-1.5 h-full rounded-full text-[11px] font-semibold tracking-wide transition-colors duration-200 cursor-pointer ${
                theme === "dark" ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
              aria-label="Dark mode"
            >
              <Moon className="h-3.5 w-3.5" />
            </button>
          </div>

          <Button asChild className="hidden md:inline-flex bg-gradient-primary shadow-elegant hover:opacity-90 border-0">
            <Link to="/tools">Explore Tools</Link>
          </Button>
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setOpen(v => !v)} aria-label="Menu">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>
      
      {open && (
        <div className="md:hidden border-t border-border/60 bg-background/95 backdrop-blur">
          <nav className="container mx-auto flex flex-col px-4 py-3 gap-1">
            {nav.map(n => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-muted">
                {n.label}
              </Link>
            ))}
            <div className="border-t border-border/60 my-2 pt-3 px-3 flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">Theme</span>
              <div className="relative inline-flex items-center bg-secondary/80 p-0.5 rounded-full border border-border/40 shadow-soft w-[110px] h-[34px]">
                <div
                  className="absolute top-0.5 bottom-0.5 rounded-full bg-gradient-primary shadow-elegant transition-all duration-300 ease-out"
                  style={{
                    left: theme === "light" ? "2px" : "54px",
                    width: "54px",
                  }}
                />
                
                <button
                  onClick={() => theme === "dark" && toggle()}
                  className={`relative z-10 flex-1 flex items-center justify-center gap-1.5 h-full rounded-full text-[11px] font-semibold tracking-wide transition-colors duration-200 cursor-pointer ${
                    theme === "light" ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                  aria-label="Light mode"
                >
                  <Sun className="h-3.5 w-3.5" />
                </button>

                <button
                  onClick={() => theme === "light" && toggle()}
                  className={`relative z-10 flex-1 flex items-center justify-center gap-1.5 h-full rounded-full text-[11px] font-semibold tracking-wide transition-colors duration-200 cursor-pointer ${
                    theme === "dark" ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                  aria-label="Dark mode"
                >
                  <Moon className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
