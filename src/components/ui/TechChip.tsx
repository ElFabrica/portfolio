type TechChipProps = {
  label: string;
};

export function TechChip({ label }: TechChipProps) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-muted transition hover:border-accent/40 hover:text-foreground">
      <span className="h-1.5 w-1.5 rounded-full bg-accent/60" aria-hidden />
      {label}
    </span>
  );
}
