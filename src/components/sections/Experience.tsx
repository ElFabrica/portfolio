import { experience } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TimelineItem } from "@/components/ui/TimelineItem";

export function Experience() {
  return (
    <section id="experiencia" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
        <SectionHeading
          index="04 / trajetória"
          title="onde tenho colocado código em produção"
          subtitle="Experiência profissional"
        />

        <div className="max-w-3xl space-y-12">
          {experience.map((item) => (
            <TimelineItem key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
