type ProficiencyBarProps = {
  value: number; // 0..5
  max?: number;
};

export function ProficiencyBar({ value, max = 5 }: ProficiencyBarProps) {
  return (
    <div
      className="flex gap-1"
      role="meter"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
    >
      {Array.from({ length: max }).map((_, i) => (
        <span
          key={i}
          className={
            i < value
              ? "h-1.5 w-6 rounded-full bg-accent"
              : "h-1.5 w-6 rounded-full bg-line"
          }
        />
      ))}
    </div>
  );
}
