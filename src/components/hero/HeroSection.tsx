import { AgentTerminal } from "@/components/hero/AgentTerminal";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { siteConfig } from "@/lib/site";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b-2 border-border-sharp"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #e50914 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
        aria-hidden="true"
      />

      <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 bg-accent/10 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-20 leading-comfortable lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-28">
        <div className="flex flex-col gap-6">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.35em] text-accent">
            Generative AI Engineer
          </p>

          <h1 className="text-5xl font-black uppercase tracking-tight text-foreground md:text-6xl lg:text-7xl">
            AKSHAY MALI
          </h1>

          <p className="max-w-xl text-lg text-muted md:text-xl">
            {siteConfig.tagline}
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#projects"
              className="border-2 border-accent bg-accent px-6 py-3 text-sm font-semibold uppercase tracking-wide text-foreground transition-colors hover:border-accent-hover hover:bg-accent-hover"
            >
              Explore Projects
            </a>
            <a
              href="#contact"
              className="panel-border-subtle px-6 py-3 text-sm font-semibold uppercase tracking-wide text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              Get In Touch
            </a>
          </div>

          <SocialLinks className="pt-2" />
        </div>

        <div>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-muted">
            System Boot Sequence
          </p>
          <AgentTerminal />
        </div>
      </div>
    </section>
  );
}
