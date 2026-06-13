import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — DailyTools" },
      { name: "description", content: "Get in touch with the DailyTools team. We'd love to hear from you." },
      { property: "og:title", content: "Contact — DailyTools" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-xl">
      <h1 className="text-4xl md:text-5xl font-bold text-center">Contact us</h1>
      <p className="mt-3 text-center text-muted-foreground">Questions, feedback or tool suggestions — drop us a line.</p>
      <form
        onSubmit={(e) => { e.preventDefault(); (e.currentTarget as HTMLFormElement).reset(); toast.success("Message sent — we'll be in touch!"); }}
        className="mt-10 space-y-4 rounded-2xl border bg-card p-6 shadow-soft"
      >
        <Input required placeholder="Your name" />
        <Input required type="email" placeholder="Email address" />
        <Textarea required placeholder="Your message" rows={5} />
        <Button type="submit" className="w-full bg-gradient-primary border-0 shadow-elegant hover:opacity-90">Send message</Button>
      </form>
    </div>
  );
}
