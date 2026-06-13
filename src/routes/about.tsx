import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — DailyTools" },
      { name: "description", content: "DailyTools makes professional-quality online utilities free for everyone." },
      { property: "og:title", content: "About — DailyTools" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: () => (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <h1 className="text-4xl md:text-5xl font-bold">About DailyTools</h1>
      <p className="mt-5 text-lg text-muted-foreground">
        DailyTools is a curated collection of free, fast, privacy-friendly online utilities. We believe great tools should be available to everyone — no signups, no paywalls, no nonsense.
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <div className="rounded-2xl border bg-card p-6">
          <h2 className="font-semibold">Our mission</h2>
          <p className="mt-2 text-sm text-muted-foreground">Make everyday computing simpler with beautifully designed, reliable tools.</p>
        </div>
        <div className="rounded-2xl border bg-card p-6">
          <h2 className="font-semibold">Privacy first</h2>
          <p className="mt-2 text-sm text-muted-foreground">All calculations run in your browser. Your data stays on your device.</p>
        </div>
      </div>
    </div>
  ),
});
