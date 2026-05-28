import { ArrowDown, MessageCircle } from "lucide-react";
import { profile } from "@/data/profile";
import { Terminal } from "@/components/ui/Terminal";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-line"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 80% 0%, rgba(124,58,237,0.25), transparent 60%), radial-gradient(ellipse 50% 40% at 0% 30%, rgba(0,245,212,0.15), transparent 70%)",
        }}
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.05fr_1fr] lg:py-28">
        <div className="flex flex-col gap-8">
          <span className="inline-flex w-fit items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
            <span className="h-px w-8 bg-muted" aria-hidden />
            {profile.hero.eyebrow}
          </span>

          <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            {profile.name}{" "}
            <span className="bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-transparent">
              {profile.surname}
            </span>
            <span
              className="cursor-blink ml-1 inline-block h-[0.9em] w-[3px] -translate-y-1 bg-accent align-middle"
              aria-hidden
            />
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {profile.lede}
          </p>

          <dl className="grid max-w-xl grid-cols-2 gap-x-6 gap-y-4 border-y border-line py-5 font-mono text-xs">
            {profile.hero.meta.map((entry) => (
              <div key={entry.label} className="flex flex-col gap-1">
                <dt className="text-dim uppercase tracking-widest">
                  {entry.label}
                </dt>
                <dd className="text-foreground">{entry.value}</dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#projetos"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-background transition hover:bg-accent/90"
            >
              Ver projetos
              <ArrowDown className="h-4 w-4" aria-hidden />
            </a>
            <a
              href="#contato"
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm text-foreground transition hover:border-accent/40 hover:text-accent"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              Falar comigo
            </a>
          </div>
        </div>

        <div className="lg:pl-6">
          <Terminal />
        </div>
      </div>
    </section>
  );
}
