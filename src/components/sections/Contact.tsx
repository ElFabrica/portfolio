import { ArrowUp, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";

export function Contact() {
  return (
    <section id="contato" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse 50% 60% at 50% 100%, rgba(0,245,212,0.15), transparent 70%)",
        }}
      />

      <div className="mx-auto max-w-6xl px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block font-mono text-xs uppercase tracking-widest text-dim">
            06 / contato
          </span>

          <h2 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            {profile.contact.heading}
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted">
            {profile.contact.body}
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-accent px-6 py-3 text-sm font-medium text-background transition hover:bg-accent/90"
          >
            <Mail className="h-4 w-4" aria-hidden />
            {profile.email}
          </a>

          <ul className="mt-10 flex flex-wrap items-center justify-center gap-6 font-mono text-xs">
            <li>
              <a
                href={profile.github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-muted transition hover:text-foreground"
              >
                <GithubIcon className="h-4 w-4" />
                github.com/{profile.github.handle}
              </a>
            </li>
            <li>
              <a
                href={profile.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-muted transition hover:text-foreground"
              >
                <LinkedinIcon className="h-4 w-4" />
                linkedin.com/in/{profile.linkedin.handle}
              </a>
            </li>
            <li>
              <a
                href="#top"
                className="inline-flex items-center gap-2 text-muted transition hover:text-foreground"
              >
                <ArrowUp className="h-4 w-4" aria-hidden />
                voltar ao topo
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
