type SectionHeadingProps = {
  index: string;
  title: string;
  subtitle?: string;
};

export function SectionHeading({ index, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-12 flex flex-col gap-3">
      <div className="flex items-baseline gap-3 font-mono text-xs tracking-widest text-dim">
        <span>{index}</span>
        <span className="h-px w-8 bg-line" aria-hidden />
        <span className="text-muted">{title}</span>
      </div>
      {subtitle && (
        <h2 className="text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
          {subtitle}
        </h2>
      )}
    </div>
  );
}
