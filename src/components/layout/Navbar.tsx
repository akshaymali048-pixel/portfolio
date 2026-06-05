"use client";

import Link from "next/link";
import { useState } from "react";
import { navLinks, siteConfig } from "@/lib/site";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-border-sharp bg-background/90 backdrop-blur-md">
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 leading-comfortable"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          onClick={closeMobile}
          className="group flex items-center gap-2 font-mono text-sm font-bold uppercase tracking-[0.2em] text-foreground transition-colors hover:text-accent"
        >
          <span
            className="inline-block h-2 w-2 bg-accent"
            aria-hidden="true"
          />
          AM
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="border-2 border-transparent px-3 py-2 text-sm font-medium text-muted transition-colors hover:border-border-sharp hover:text-foreground"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={siteConfig.resumePath}
            download
            className="hidden border-2 border-accent bg-accent px-4 py-2 text-sm font-semibold uppercase tracking-wide text-foreground transition-colors hover:border-accent-hover hover:bg-accent-hover sm:inline-block"
          >
            Resume
          </a>

          <button
            type="button"
            className="inline-flex h-10 w-10 flex-col items-center justify-center gap-1.5 border-2 border-border-sharp lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((open) => !open)}
          >
            <span
              className={`block h-0.5 w-5 bg-foreground transition-transform ${
                mobileOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-5 bg-foreground transition-opacity ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-5 bg-foreground transition-transform ${
                mobileOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {mobileOpen ? (
        <div
          id="mobile-nav"
          className="border-t-2 border-border-sharp bg-background lg:hidden"
        >
          <ul className="mx-auto flex max-w-6xl flex-col px-6 py-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={closeMobile}
                  className="block border-b border-border-sharp py-3 text-sm font-medium text-muted transition-colors hover:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </header>
  );
}
