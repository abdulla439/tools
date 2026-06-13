import { createFileRoute, Link } from "@tanstack/react-router";
import { categories, tools } from "@/lib/tools";

export const Route = createFileRoute("/categories")({
  head: () => ({
    meta: [
      { title: "Tool Categories — DailyTools" },
      { name: "description", content: "Browse DailyTools by category: calculators, text tools, generators, SEO and developer tools." },
      { property: "og:title", content: "Tool Categories — DailyTools" },
      { property: "og:url", content: "/categories" },
    ],
    links: [{ rel: "canonical", href: "/categories" }],
  }),
  component: Categories,
});

function Categories() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Categories</h1>
        <p className="mt-3 text-muted-foreground">Browse our tools organized by what they do.</p>
      </div>

      <div className="mt-12 space-y-12">
        {categories.map(c => {
          const list = tools.filter(t => t.category === c.name);
          return (
            <section key={c.name}>
              <div className="flex items-center gap-3 mb-5">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${c.color} text-white shadow-elegant`}>
                  <c.icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">{c.name}</h2>
                  <p className="text-sm text-muted-foreground">{c.description}</p>
                </div>
              </div>
              {list.length > 0 ? (
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {list.map(t => (
                    <Link key={t.slug} to="/tools/$slug" params={{ slug: t.slug }} className="flex items-center gap-3 rounded-xl border bg-card p-4 hover:shadow-elegant hover:-translate-y-0.5 transition">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-mesh text-primary">
                        <t.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="font-medium text-sm">{t.title}</div>
                        <div className="text-xs text-muted-foreground line-clamp-1">{t.description}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">Tools coming soon.</p>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
