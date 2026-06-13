import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Search, Sparkles, ShieldCheck, Zap, Smartphone, RefreshCw, CheckCircle2, ArrowRight, TrendingUp } from "lucide-react";
import { useState } from "react";
import { tools, categories } from "@/lib/tools";
import { ToolCard } from "@/components/tool-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AdSlot } from "@/components/ad-slot";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DailyTools — 100+ Free Online Tools for Everyday Tasks" },
      { name: "description", content: "Calculate, convert, generate and optimize with 100+ free online tools. No signup. Fast, secure and mobile-friendly." },
      { property: "og:title", content: "DailyTools — 100+ Free Online Tools" },
      { property: "og:description", content: "Free online calculators, generators and text tools for everyday tasks." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const popular = tools.filter(t => t.popular).slice(0, 12);
const featured = tools.filter(t => t.featured);
const trending = tools.filter(t => t.trending);

const benefits = [
  { icon: CheckCircle2, title: "100% Free", desc: "Every tool is completely free, forever." },
  { icon: ShieldCheck, title: "No Registration", desc: "Use any tool instantly without an account." },
  { icon: Zap, title: "Fast & Secure", desc: "Runs in your browser. Your data never leaves." },
  { icon: Smartphone, title: "Mobile Friendly", desc: "Beautifully responsive on every device." },
  { icon: Sparkles, title: "Accurate Results", desc: "Battle-tested algorithms you can trust." },
  { icon: RefreshCw, title: "Daily Updated", desc: "New tools and improvements every week." },
];

const stats = [
  { value: "120+", label: "Tools Available" },
  { value: "2.4M+", label: "Monthly Users" },
  { value: "58M+", label: "Calculations Performed" },
  { value: "4.9★", label: "Average Rating" },
];

const faqs = [
  { q: "Are all DailyTools really free?", a: "Yes — every tool is 100% free, with no hidden fees or premium tiers." },
  { q: "Do I need to create an account?", a: "No account is required. Just open any tool and use it instantly." },
  { q: "Is my data private?", a: "All calculations run locally in your browser. We don't store or transmit your inputs." },
  { q: "Can I use DailyTools on mobile?", a: "Absolutely. Every tool is fully responsive and optimized for phones and tablets." },
  { q: "How often are new tools added?", a: "We add and refine tools weekly based on user requests and trending needs." },
];

function Home() {
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const filtered = q ? tools.filter(t => t.title.toLowerCase().includes(q.toLowerCase())).slice(0, 6) : [];

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="container mx-auto px-4 pt-16 pb-20 md:pt-24 md:pb-28">
          <div className="mx-auto max-w-3xl text-center animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-xs font-medium text-muted-foreground mb-6">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              New tools added every week
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]">
              100+ Free Online Tools <br className="hidden md:block" />
              for <span className="text-gradient">Everyday Tasks</span>
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto">
              Calculate, convert, generate and optimize with powerful free tools. No signup. No friction.
            </p>

            <form
              onSubmit={(e) => { e.preventDefault(); if (filtered[0]) navigate({ to: "/tools/$slug", params: { slug: filtered[0].slug } }); }}
              className="mt-8 mx-auto max-w-xl relative"
            >
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  value={q}
                  onChange={e => setQ(e.target.value)}
                  placeholder="Search 100+ tools — try ‘QR code’ or ‘BMI’"
                  className="pl-11 pr-4 h-14 rounded-full shadow-soft border-border/80 bg-card text-base"
                />
              </div>
              {filtered.length > 0 && (
                <div className="absolute top-full mt-2 left-0 right-0 rounded-2xl border bg-popover shadow-elegant overflow-hidden text-left z-10">
                  {filtered.map(t => (
                    <Link key={t.slug} to="/tools/$slug" params={{ slug: t.slug }} className="flex items-center gap-3 px-4 py-3 hover:bg-muted transition">
                      <t.icon className="h-4 w-4 text-primary" />
                      <div>
                        <div className="text-sm font-medium">{t.title}</div>
                        <div className="text-xs text-muted-foreground">{t.category}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </form>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" className="bg-gradient-primary shadow-elegant border-0 hover:opacity-90">
                <Link to="/tools">Explore Tools <ArrowRight className="ml-1.5 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/categories">Browse Categories</Link>
              </Button>
            </div>
          </div>

          {/* Dashboard preview */}
          <div className="mt-16 mx-auto max-w-5xl relative animate-fade-up">
            <div className="absolute -inset-4 bg-gradient-primary opacity-20 blur-3xl rounded-3xl" />
            <div className="relative rounded-2xl glass shadow-elegant p-4 md:p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {featured.slice(0, 4).map(t => (
                  <Link key={t.slug} to="/tools/$slug" params={{ slug: t.slug }} className="rounded-xl bg-card border p-4 hover-lift hover:-translate-y-1 hover:shadow-elegant transition">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-mesh text-primary mb-3">
                      <t.icon className="h-5 w-5" />
                    </div>
                    <div className="text-sm font-semibold">{t.title}</div>
                    <div className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{t.description}</div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* POPULAR TOOLS */}
      <section className="container mx-auto px-4 py-20">
        <SectionHeading eyebrow="Popular" title="Most-loved tools today" desc="A handpicked selection of our most-used utilities." />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {popular.map(t => <ToolCard key={t.slug} tool={t} />)}
        </div>
      </section>

      <div className="container mx-auto px-4"><AdSlot label="Sponsored — Leaderboard (970×90)" /></div>

      {/* CATEGORIES */}
      <section className="container mx-auto px-4 py-20">
        <SectionHeading eyebrow="Categories" title="Find the right tool, fast" desc="Browse by category to discover what you need." />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map(c => (
            <Link key={c.name} to="/categories" className="group relative overflow-hidden rounded-2xl border bg-card p-6 hover-lift hover:-translate-y-1 hover:shadow-elegant transition">
              <div className={`absolute -top-10 -right-10 h-32 w-32 rounded-full bg-gradient-to-br ${c.color} opacity-15 group-hover:opacity-25 transition`} />
              <div className={`relative inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${c.color} text-white shadow-elegant`}>
                <c.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-semibold text-lg">{c.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{c.description}</p>
              <div className="mt-4 flex items-center gap-1 text-sm font-medium text-primary">
                Explore <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="bg-gradient-mesh py-20">
        <div className="container mx-auto px-4">
          <SectionHeading eyebrow="Featured" title="Hand-picked highlights" desc="The tools we use ourselves, every day." />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map(t => <ToolCard key={t.slug} tool={t} />)}
          </div>
        </div>
      </section>

      {/* TRENDING */}
      {trending.length > 0 && (
        <section className="container mx-auto px-4 py-20">
          <div className="flex items-center gap-2 justify-center">
            <TrendingUp className="h-4 w-4 text-primary" />
            <span className="text-xs uppercase tracking-widest text-primary font-semibold">Trending Now</span>
          </div>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-center">What people are using this week</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {trending.map(t => <ToolCard key={t.slug} tool={t} />)}
          </div>
        </section>
      )}

      {/* WHY */}
      <section className="container mx-auto px-4 py-20">
        <SectionHeading eyebrow="Why DailyTools" title="Built for speed, clarity and trust" desc="Everything you need, nothing you don't." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map(b => (
            <div key={b.title} className="rounded-2xl border bg-card p-6 shadow-soft hover-lift hover:shadow-elegant transition">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <b.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-semibold">{b.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="container mx-auto px-4 py-12">
        <div className="rounded-3xl bg-gradient-primary p-10 md:p-14 shadow-elegant text-primary-foreground">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map(s => (
              <div key={s.label}>
                <div className="text-4xl md:text-5xl font-bold tracking-tight">{s.value}</div>
                <div className="mt-2 text-sm opacity-90">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container mx-auto px-4 py-20 max-w-3xl">
        <SectionHeading eyebrow="FAQ" title="Frequently asked questions" desc="Everything you wanted to know about DailyTools." />
        <Accordion type="single" collapsible className="mt-10 rounded-2xl border bg-card">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`f-${i}`} className="px-5">
              <AccordionTrigger className="text-left font-medium">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            }),
          }}
        />
      </section>

      {/* NEWSLETTER */}
      <section className="container mx-auto px-4 pb-20">
        <div className="relative overflow-hidden rounded-3xl border bg-card p-10 md:p-14 text-center shadow-soft">
          <div className="absolute inset-0 bg-gradient-mesh opacity-60" />
          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-bold">Get new tools in your inbox</h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              One short email when we launch something useful. Unsubscribe any time.
            </p>
            <form
              onSubmit={(e) => { e.preventDefault(); const f = e.currentTarget as HTMLFormElement; f.reset(); import("sonner").then(({ toast }) => toast.success("You're on the list! 🎉")); }}
              className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <Input type="email" required placeholder="you@example.com" className="h-12 rounded-full bg-background" />
              <Button type="submit" size="lg" className="rounded-full bg-gradient-primary border-0 shadow-elegant hover:opacity-90">Subscribe</Button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

function SectionHeading({ eyebrow, title, desc }: { eyebrow: string; title: string; desc: string }) {
  return (
    <div className="text-center max-w-2xl mx-auto">
      <span className="text-xs uppercase tracking-widest text-primary font-semibold">{eyebrow}</span>
      <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">{title}</h2>
      <p className="mt-3 text-muted-foreground">{desc}</p>
    </div>
  );
}
