import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useState } from "react";
import { tools, categories } from "@/lib/tools";
import { ToolCard } from "@/components/tool-card";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/tools/")({
  head: () => ({
    meta: [
      { title: "All Tools — DailyTools" },
      { name: "description", content: "Browse all free online tools on DailyTools. Calculators, generators, text tools, developer utilities and more." },
      { property: "og:title", content: "All Tools — DailyTools" },
      { property: "og:description", content: "Browse 100+ free online tools." },
      { property: "og:url", content: "/tools" },
    ],
    links: [{ rel: "canonical", href: "/tools" }],
  }),
  component: ToolsIndex,
});

function ToolsIndex() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("All");

  const filtered = tools.filter(t => {
    const matchQ = !q || t.title.toLowerCase().includes(q.toLowerCase()) || t.description.toLowerCase().includes(q.toLowerCase());
    const matchC = cat === "All" || t.category === cat;
    return matchQ && matchC;
  });

  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">All Tools</h1>
        <p className="mt-3 text-muted-foreground">Explore our entire library of free online utilities.</p>
      </div>

      <div className="mt-8 max-w-xl mx-auto relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input value={q} onChange={e => setQ(e.target.value)} placeholder="Search tools..." className="pl-11 h-12 rounded-full bg-card" />
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {["All", ...categories.map(c => c.name)].map(c => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              cat === c ? "bg-gradient-primary text-primary-foreground shadow-elegant" : "bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map(t => <ToolCard key={t.slug} tool={t} />)}
      </div>
      {filtered.length === 0 && <p className="text-center mt-12 text-muted-foreground">No tools match your search.</p>}
    </div>
  );
}
