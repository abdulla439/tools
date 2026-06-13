import { Link } from "@tanstack/react-router";
import { Wrench, Github, Twitter, Linkedin } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted/30 mt-24">
      <div className="container mx-auto px-4 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-primary">
                <Wrench className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-display text-xl font-bold">Daily<span className="text-gradient">Tools</span></span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground max-w-xs">
              Smart tools for everyday tasks. 100+ free utilities, no signup required.
            </p>
            <div className="mt-5 flex gap-2">
              <a href="#" aria-label="Twitter" className="p-2 rounded-lg bg-card border hover:bg-muted transition"><Twitter className="h-4 w-4" /></a>
              <a href="#" aria-label="GitHub" className="p-2 rounded-lg bg-card border hover:bg-muted transition"><Github className="h-4 w-4" /></a>
              <a href="#" aria-label="LinkedIn" className="p-2 rounded-lg bg-card border hover:bg-muted transition"><Linkedin className="h-4 w-4" /></a>
            </div>
          </div>

          <FooterCol title="Product" links={[
            { to: "/tools", label: "All Tools" },
            { to: "/categories", label: "Categories" },
            { to: "/tools/qr-code-generator", label: "QR Generator" },
            { to: "/tools/password-generator", label: "Password Generator" },
          ]} />
          <FooterCol title="Company" links={[
            { to: "/about", label: "About" },
            { to: "/contact", label: "Contact" },
            { to: "/sitemap.xml", label: "Sitemap" },
          ]} />
          <FooterCol title="Legal" links={[
            { to: "/privacy", label: "Privacy Policy" },
            { to: "/terms", label: "Terms of Service" },
            { to: "/disclaimer", label: "Disclaimer" },
          ]} />
        </div>
        <div className="mt-10 pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} DailyTools. All rights reserved.</p>
          <p>Built with ❤ for productive people.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { to: string; label: string }[] }) {
  return (
    <div>
      <h4 className="font-semibold mb-4 text-sm">{title}</h4>
      <ul className="space-y-2.5 text-sm">
        {links.map(l => (
          <li key={l.to}>
            {l.to.startsWith("/") && !l.to.includes(".xml") ? (
              <Link to={l.to} className="text-muted-foreground hover:text-foreground transition">{l.label}</Link>
            ) : (
              <a href={l.to} className="text-muted-foreground hover:text-foreground transition">{l.label}</a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
