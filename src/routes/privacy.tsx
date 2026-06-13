import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — DailyTools" },
      { name: "description", content: "How DailyTools protects your privacy." },
      { property: "og:url", content: "/privacy" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: () => (
    <article className="container mx-auto px-4 py-16 max-w-3xl prose dark:prose-invert">
      <h1>Privacy Policy</h1>
      <p>All tools on DailyTools run client-side in your browser. We do not collect, store, or transmit your inputs. We use minimal analytics to understand site usage and may serve ads via third-party networks (e.g., Google AdSense) which may set their own cookies.</p>
      <h2>What we collect</h2>
      <p>Aggregated, anonymized analytics: page views, device type, country. No personal information.</p>
      <h2>Contact</h2>
      <p>Questions? Reach us via the contact page.</p>
    </article>
  ),
});
