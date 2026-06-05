import { skillCategories } from "@/lib/skills";

export function SkillGrid() {
  return (
    <section
      id="about"
      className="border-b-2 border-border-sharp bg-surface"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 leading-comfortable md:py-24">
        <div className="mb-12 max-w-3xl">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-accent">
            Core Capabilities
          </p>
          <h2 className="mt-3 text-3xl font-black uppercase tracking-tight text-foreground md:text-4xl">
            Technical Skill Matrix
          </h2>
          <p className="mt-4 text-muted">
            3+ years designing and deploying enterprise-grade AI applications,
            multi-step workflow automations, and cloud-native microservices
            across AWS and GCP environments.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {skillCategories.map((category) => (
            <article
              key={category.id}
              className="group panel-border-subtle bg-surface-elevated p-6 transition-colors hover:border-accent"
            >
              <div className="mb-4 flex items-start justify-between gap-3">
                <h3 className="text-base font-bold uppercase tracking-wide text-foreground">
                  {category.title}
                </h3>
                <span
                  className="mt-1 h-2 w-2 shrink-0 bg-accent opacity-0 transition-opacity group-hover:opacity-100"
                  aria-hidden="true"
                />
              </div>

              <ul className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <li key={skill}>
                    <span className="inline-block border border-border-sharp bg-background px-2.5 py-1 text-xs font-medium text-muted transition-colors group-hover:border-accent/40 group-hover:text-foreground">
                      {skill}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
