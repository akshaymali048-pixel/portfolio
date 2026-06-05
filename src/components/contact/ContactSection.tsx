"use client";

import { FormEvent, useState } from "react";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { siteConfig } from "@/lib/site";

type FormState = {
  name: string;
  email: string;
  message: string;
};

const initialFormState: FormState = {
  name: "",
  email: "",
  message: "",
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(initialFormState);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("idle");
    setErrorMessage("");

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("error");
      setErrorMessage("Please fill in all fields.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    const subject = `Work / Project Inquiry from ${form.name.trim()}`;
    const body = [
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      "",
      form.message.trim(),
    ].join("\n");

    const mailtoLink = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
    setStatus("success");
    setForm(initialFormState);
  };

  return (
    <section id="contact" className="bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-20 leading-comfortable md:py-24">
        <div className="mb-12 max-w-3xl">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-accent">
            Get In Touch
          </p>
          <h2 className="mt-3 text-3xl font-black uppercase tracking-tight text-foreground md:text-4xl">
            Let&apos;s Connect
          </h2>
          <p className="mt-4 text-muted">
            Open to full-time roles, contract work, and AI engineering
            collaborations. Reach me directly below or download my resume.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div className="panel-border-subtle bg-surface-elevated p-6 md:p-8">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-foreground">
              Direct Contact
            </p>

            <ul className="mt-6 space-y-4 text-sm">
              <li>
                <span className="font-mono text-xs uppercase tracking-[0.15em] text-muted">
                  Email
                </span>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="mt-1 block text-foreground transition-colors hover:text-accent"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <span className="font-mono text-xs uppercase tracking-[0.15em] text-muted">
                  Phone
                </span>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="mt-1 block text-foreground transition-colors hover:text-accent"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <span className="font-mono text-xs uppercase tracking-[0.15em] text-muted">
                  Location
                </span>
                <p className="mt-1 text-foreground">{siteConfig.location}</p>
              </li>
            </ul>

            <a
              href={siteConfig.resumePath}
              download
              className="mt-8 inline-block border-2 border-accent bg-accent px-6 py-3 text-sm font-semibold uppercase tracking-wide text-foreground transition-colors hover:border-accent-hover hover:bg-accent-hover"
            >
              Download Resume
            </a>

            <SocialLinks className="mt-6" />
          </div>

          <form
            onSubmit={handleSubmit}
            className="panel-border bg-surface-elevated p-6 md:p-8"
            noValidate
          >
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Work &amp; Project Inquiries
            </p>
            <h3 className="mt-2 text-xl font-bold uppercase tracking-wide text-foreground">
              Discuss a Role or Project
            </h3>
            <p className="mt-2 text-sm text-muted">
              Hiring for a Gen AI role, exploring a freelance build, or planning
              an agentic AI project? Share the details here.
            </p>

            <div className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="font-mono text-xs uppercase tracking-[0.15em] text-muted"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, name: event.target.value }))
                  }
                  className="mt-2 w-full border-2 border-border-sharp bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-accent"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="font-mono text-xs uppercase tracking-[0.15em] text-muted"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, email: event.target.value }))
                  }
                  className="mt-2 w-full border-2 border-border-sharp bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-accent"
                  placeholder="you@company.com"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="font-mono text-xs uppercase tracking-[0.15em] text-muted"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={(event) =>
                    setForm((prev) => ({
                      ...prev,
                      message: event.target.value,
                    }))
                  }
                  className="mt-2 w-full resize-y border-2 border-border-sharp bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-accent"
                  placeholder="Role, project scope, timeline, or collaboration idea..."
                />
              </div>
            </div>

            {status === "error" ? (
              <p className="mt-4 text-sm text-accent" role="alert">
                {errorMessage}
              </p>
            ) : null}

            {status === "success" ? (
              <p className="mt-4 text-sm text-foreground" role="status">
                Opening your email client with your inquiry. If it does not open,
                email me directly at {siteConfig.email}.
              </p>
            ) : null}

            <button
              type="submit"
              className="mt-6 w-full border-2 border-accent bg-accent px-6 py-3 text-sm font-semibold uppercase tracking-wide text-foreground transition-colors hover:border-accent-hover hover:bg-accent-hover"
            >
              Send Inquiry
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
