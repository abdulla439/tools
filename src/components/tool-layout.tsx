import { Link } from "@tanstack/react-router";
import { ChevronRight, Home } from "lucide-react";
import type { ReactNode } from "react";
import { getRelatedTools, getToolBySlug } from "@/lib/tools";
import { ToolCard } from "./tool-card";
import { AdSlot } from "./ad-slot";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";

interface ToolLayoutProps {
  slug: string;
  children: ReactNode;
  instructions: string[];
  faqs: { q: string; a: string }[];
}

export function ToolLayout({ slug, children, instructions, faqs }: ToolLayoutProps) {
  const tool = getToolBySlug(slug)!;
  const related = getRelatedTools(slug);
  const Icon = tool.icon;

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <nav className="flex items-center gap-1.5 text-sm text-muted-foreground mb-6">
        <Link to="/" className="hover:text-foreground"><Home className="h-3.5 w-3.5" /></Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link to="/tools" className="hover:text-foreground">Tools</Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="text-foreground">{tool.title}</span>
      </nav>

      <header className="flex items-start gap-4 mb-8">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-primary shadow-elegant">
          <Icon className="h-7 w-7 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{tool.title}</h1>
          <p className="mt-2 text-muted-foreground max-w-2xl">{tool.description}</p>
        </div>
      </header>

      <AdSlot label="Sponsored — Banner Ad (728×90)" className="mb-8" />

      <div className="grid gap-8 lg:grid-cols-3">
        <main className="lg:col-span-2 space-y-8">
          <section className="rounded-2xl border bg-card p-6 md:p-8 shadow-soft">
            {children}
          </section>

          <AdSlot label="In-content Ad" />

          <section>
            <h2 className="text-xl font-semibold mb-4">How to use</h2>
            <ol className="space-y-3">
              {instructions.map((step, i) => (
                <li key={i} className="flex gap-3 text-sm">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-semibold">{i + 1}</span>
                  <span className="text-muted-foreground pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4">Frequently asked questions</h2>
            <Accordion type="single" collapsible className="rounded-2xl border bg-card">
              {faqs.map((f, i) => (
                <AccordionItem key={i} value={`f-${i}`} className="px-5 border-border">
                  <AccordionTrigger className="text-left text-sm font-medium">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        </main>

        <aside className="space-y-6">
          <AdSlot label="Sidebar Ad (300×250)" className="py-20" />
          <div>
            <h3 className="font-semibold mb-3">Related tools</h3>
            <div className="space-y-3">
              {related.map(t => <ToolCard key={t.slug} tool={t} />)}
            </div>
          </div>
          <div className="rounded-2xl border bg-gradient-mesh p-5">
            <h4 className="font-semibold">Affiliate Partner</h4>
            <p className="mt-1 text-xs text-muted-foreground">Recommended product slot for affiliate banners.</p>
          </div>
        </aside>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map(f => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
    </div>
  );
}
