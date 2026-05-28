import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/ui/ProjectCard";

export function Projects() {
  return (
    <section id="projetos" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <SectionHeading
          index="03 / projetos"
          title={`open source · github.com/${profile.github.handle}`}
          subtitle="Projetos em destaque"
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <a
          href={profile.github.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 flex items-center justify-between rounded-xl border border-dashed border-line bg-surface/30 px-6 py-5 transition hover:border-accent/40 hover:bg-surface/60"
        >
          <div>
            <p className="text-sm text-foreground">
              Veja todos os repositórios no GitHub
            </p>
            <p className="font-mono text-xs text-dim">
              labs, clones de UI e experimentos
            </p>
          </div>
          <ArrowUpRight
            className="h-5 w-5 text-muted transition group-hover:text-accent"
            aria-hidden
          />
        </a>
      </div>
    </section>
  );
}
