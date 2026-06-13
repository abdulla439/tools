import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service — DailyTools" },
      { name: "description", content: "Terms governing your use of DailyTools." },
      { property: "og:url", content: "/terms" },
    ],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
  component: () => (
    <article className="container mx-auto px-4 py-16 max-w-3xl prose dark:prose-invert">
      <h1>Terms of Service</h1>
      <p>By using DailyTools you agree to use our tools responsibly and at your own risk. We provide them "as is" without warranty of any kind.</p>
    </article>
  ),
});
