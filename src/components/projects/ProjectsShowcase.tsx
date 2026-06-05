import { featuredProjects } from "@/lib/projects";

export function ProjectsShowcase() {
  return (
    <section
      id="projects"
      className="border-b-2 border-border-sharp bg-surface"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 leading-comfortable md:py-24">
        <div className="mb-12 max-w-3xl">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-accent">
            Featured Work
          </p>
          <h2 className="mt-3 text-3xl font-black uppercase tracking-tight text-foreground md:text-4xl">
            Major Projects
          </h2>
          <p className="mt-4 text-muted">
            Production-oriented AI systems spanning agentic orchestration,
            voice interfaces, and multimodal retrieval pipelines.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <article
              key={project.id}
              className="group flex flex-col border-2 border-border-sharp bg-surface-elevated transition-all duration-300 hover:border-accent hover:shadow-[4px_4px_0_0_var(--accent)]"
            >
              <div className="border-b-2 border-border-sharp bg-background px-6 py-4 transition-colors group-hover:border-accent group-hover:bg-accent-muted">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-accent">
                  Project {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-lg font-bold uppercase leading-snug tracking-wide text-foreground">
                  {project.title}
                </h3>
              </div>

              <div className="flex flex-1 flex-col px-6 py-5">
                <p className="text-sm text-muted">{project.description}</p>

                <p className="mt-4 border-l-2 border-accent pl-3 text-sm text-foreground">
                  {project.impact}
                </p>

                <div className="mt-6 border-t-2 border-border-sharp pt-5">
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-foreground">
                    Tech Stack
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {project.stack.map((tool) => (
                      <li key={tool}>
                        <span className="inline-block border border-accent/30 bg-accent-muted px-2.5 py-1 text-xs font-semibold text-foreground transition-colors group-hover:border-accent group-hover:bg-accent/20">
                          {tool}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {project.githubUrl ? (
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold uppercase tracking-wide text-accent transition-colors hover:text-accent-hover"
                    >
                      View on GitHub →
                    </a>
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
