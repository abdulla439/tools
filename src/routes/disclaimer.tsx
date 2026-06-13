import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/disclaimer")({
  head: () => ({
    meta: [
      { title: "Disclaimer — DailyTools" },
      { name: "description", content: "Important disclaimer about results from DailyTools utilities." },
      { property: "og:url", content: "/disclaimer" },
    ],
    links: [{ rel: "canonical", href: "/disclaimer" }],
  }),
  component: () => (
    <article className="container mx-auto px-4 py-16 max-w-3xl prose dark:prose-invert">
      <h1>Disclaimer</h1>
      <p>DailyTools provides informational utilities. Results are estimates and should not replace professional medical, legal or financial advice.</p>
    </article>
  ),
});
