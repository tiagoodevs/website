import type { ReactNode } from "react";

import { DitherMark, DitherRule, ProjectPreview } from "@/components/dither";
import { Hero } from "@/components/hero";
import { LocalTime } from "@/components/local-time";
import { DitherReveal } from "@/components/reveal";
import { ThemeToggle } from "@/components/theme-toggle";
import { projects, roles } from "@/lib/projects";

const nav = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const linkClass =
  "underline decoration-muted underline-offset-4 transition-colors hover:text-accent hover:decoration-accent";

function SectionHeading({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <DitherReveal>
      <p className="font-mono text-[10.5px] text-muted">
        {number} — {title}
      </p>
      <h2 className="mt-3 max-w-[26ch] text-[26px] leading-[1.12] tracking-[-0.035em] sm:text-[30px]">
        {children}
      </h2>
    </DitherReveal>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header
        id="top"
        className="mx-auto w-full max-w-2xl px-5 pt-6 sm:px-8 sm:pt-8"
      >
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <a
            href="#top"
            aria-label="tiagodevs, back to top"
            className="mr-auto font-mono text-[11px] font-medium tracking-tight"
          >
            tiagodevs
          </a>

          <nav
            aria-label="Primary"
            className="order-4 w-full sm:order-none sm:w-auto"
          >
            <ul className="flex w-full items-center justify-between gap-4 font-mono text-[10.5px] text-muted sm:w-auto sm:justify-start sm:gap-5">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    className="transition-colors hover:text-accent"
                    href={item.href}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <LocalTime />
          <ThemeToggle />
        </div>
      </header>

      <main id="main">
        <Hero />

        <div className="mx-auto w-full max-w-2xl px-5 sm:px-8">
          <DitherRule />

          <section id="work" className="py-14 sm:py-20">
            <SectionHeading number="01" title="Selected work">
              Things I&apos;ve built and shipped.
            </SectionHeading>

            <p className="mt-5 max-w-[54ch] text-[15px] leading-7 text-muted">
              SaaS products, open-source tools, bots, and systems, from the
              first sketch to something people can actually use.
            </p>

            <ol className="mt-10 border-t border-rule">
              {projects.map((project, index) => (
                <li key={project.name} className="border-b border-rule">
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group block py-5 focus-visible:outline-offset-4"
                  >
                    <div className="grid grid-cols-[1.6rem_minmax(0,1fr)_auto] items-start gap-3 transition-transform duration-200 ease-out group-hover:translate-x-1 group-focus-visible:translate-x-1 motion-reduce:transform-none sm:grid-cols-[1.6rem_minmax(0,1fr)_7rem_auto] sm:gap-5">
                      <span className="pt-1 font-mono text-[10.5px] tabular-nums text-muted">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="min-w-0">
                        <span className="block text-[17px] tracking-[-0.02em]">
                          {project.name}
                        </span>
                        <span className="mt-1 block max-w-[42ch] text-[13.5px] leading-6 text-muted">
                          {project.description}
                        </span>
                        <span className="mt-2 block font-mono text-[10px] leading-5 text-muted">
                          {project.stack.join(" · ")}
                        </span>
                      </span>

                      <span className="hidden self-center opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 sm:block">
                        <ProjectPreview variant={project.variant} />
                      </span>

                      <span className="flex flex-col items-end gap-2 pt-1">
                        <span className="font-mono text-[10.5px] tabular-nums text-muted">
                          {project.year}
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-[13px] text-muted transition-colors group-hover:text-accent"
                        >
                          ↗
                        </span>
                      </span>
                    </div>
                  </a>
                </li>
              ))}
            </ol>

            <p className="mt-5 font-mono text-[10.5px]">
              <a
                className={linkClass}
                href="https://github.com/tiagoodevs"
                target="_blank"
                rel="noreferrer"
              >
                More on GitHub ↗
              </a>
            </p>
          </section>

          <DitherRule />

          <section id="about" className="py-14 sm:py-20">
            <SectionHeading number="02" title="About">
              A developer&apos;s eye. A product brain.
            </SectionHeading>

            <div className="mt-8 flex items-start gap-5 sm:gap-6">
              <DitherMark />
              <div className="max-w-[54ch] space-y-4 text-[15px] leading-7 text-muted">
                <p>
                  I&apos;m a full-stack developer and multimedia student who
                  ships modern web products end to end: polished interfaces,
                  solid APIs, and reliable deployments.
                </p>
                <p>
                  I like working where product design and engineering meet,
                  close enough to the details to care and close enough to the
                  outcome to ship.
                </p>
                <p>
                  Outside of work I keep building personal projects, listening
                  to music, or out with friends. I&apos;m always up for a
                  conversation about an interesting idea.
                </p>
              </div>
            </div>

            <dl className="mt-8 space-y-2 font-mono text-[10.5px] leading-5">
              <div className="flex flex-wrap gap-x-4">
                <dt className="w-20 shrink-0 text-muted">Currently</dt>
                <dd>
                  COO,{" "}
                  <a className={linkClass} href="https://paddlewheel.org">
                    Paddlewheel Inc.
                  </a>{" "}
                  · Director,{" "}
                  <a className={linkClass} href="https://monitry.net">
                    Monitry Ltd.
                  </a>
                </dd>
              </div>
              <div className="flex flex-wrap gap-x-4">
                <dt className="w-20 shrink-0 text-muted">Open to</dt>
                <dd>Interesting side projects</dd>
              </div>
            </dl>
          </section>

          <DitherRule />

          <section id="stack" className="py-14 sm:py-20">
            <SectionHeading number="03" title="Stack">
              The tools I reach for.
            </SectionHeading>
            <p className="mt-6 font-mono text-[11px] leading-7 text-muted">
              TypeScript / React / Next.js / Tailwind CSS / Node.js / Postgres /
              Docker / Rust
            </p>
          </section>

          <DitherRule />

          <section id="experience" className="py-14 sm:py-20">
            <SectionHeading number="04" title="Experience">
              Where I&apos;ve worked. Where I still show up.
            </SectionHeading>

            <ol className="mt-8 border-t border-rule">
              {roles.map((role) => (
                <li
                  key={`${role.company}-${role.title}`}
                  className="grid gap-2 border-b border-rule py-5 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-5"
                >
                  <span className="font-mono text-[10px] leading-5 text-muted">
                    {role.dates}
                  </span>
                  <div>
                    <h3 className="text-[15px] tracking-[-0.015em]">
                      {role.title}
                    </h3>
                    <p className="mt-0.5 font-mono text-[10.5px]">
                      <a
                        className={linkClass}
                        href={role.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {role.company}
                      </a>
                    </p>
                    <p className="mt-2 max-w-[52ch] text-[13.5px] leading-6 text-muted">
                      {role.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <DitherRule />

          <section id="contact" className="py-14 sm:py-20">
            <SectionHeading number="05" title="Contact">
              Got a project in mind?
            </SectionHeading>

            <p className="mt-5 max-w-[52ch] text-[15px] leading-7 text-muted">
              I&apos;m currently working full-time, but I&apos;m always happy to
              chat about interesting ideas, collaborations, or side projects.
              Discord is the fastest way to reach me.
            </p>

            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[10.5px]">
              <li>
                <a
                  className={linkClass}
                  href="https://discord.com/users/901562525294927932"
                  target="_blank"
                  rel="noreferrer"
                >
                  Discord (fastest)
                </a>
              </li>
              <li>
                <a className={linkClass} href="mailto:hello@breaddevv.cc">
                  hello@breaddevv.cc
                </a>
              </li>
              <li>
                <a
                  className={linkClass}
                  href="https://www.linkedin.com/in/tiago-santos-b72b463ba/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  className={linkClass}
                  href="https://github.com/tiagoodevs"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </section>
        </div>
      </main>

      <footer className="mx-auto w-full max-w-2xl px-5 pb-10 pt-4 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-muted">
          <span>Made in Portugal</span>
          <span>© 2026 Tiago Santos</span>
        </div>
      </footer>
    </>
  );
}
