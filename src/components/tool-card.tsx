import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Tool } from "@/lib/tools";

export function ToolCard({ tool }: { tool: Tool }) {
  const Icon = tool.icon;
  return (
    <Link
      to="/tools/$slug"
      params={{ slug: tool.slug }}
      className="group relative flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 shadow-soft hover-lift hover:-translate-y-1 hover:shadow-elegant transition-all"
    >
      <div className="flex items-start justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-mesh text-primary group-hover:scale-110 transition-transform">
          <Icon className="h-5 w-5" />
        </div>
        <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition" />
      </div>
      <div>
        <h3 className="font-semibold text-base">{tool.title}</h3>
        <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{tool.description}</p>
      </div>
      {tool.trending && (
        <span className="absolute top-3 right-12 text-[10px] font-medium px-2 py-0.5 rounded-full bg-primary/10 text-primary">
          Trending
        </span>
      )}
    </Link>
  );
}
