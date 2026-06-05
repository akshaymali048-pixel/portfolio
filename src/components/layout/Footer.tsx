import Link from "next/link";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { navLinks, siteConfig } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t-2 border-border-sharp bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-10 leading-comfortable">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-accent">
              {siteConfig.name}
            </p>
            <p className="mt-3 max-w-sm text-sm text-muted">
              {siteConfig.title} building enterprise-grade multi-agent systems
              and RAG pipelines.
            </p>
            <SocialLinks className="mt-5" />
          </div>

          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-foreground">
              Navigate
            </p>
            <ul className="mt-3 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted">
              Questions about a role or project?{" "}
              <Link href="#contact" className="text-accent hover:underline">
                Head to contact
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t-2 border-border-sharp pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="font-mono uppercase tracking-widest">
            Built with Next.js &amp; Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
}
