import { profile } from "@/data/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 font-mono text-xs text-dim sm:flex-row sm:items-center">
        <div className="flex items-center gap-2">
          <span
            className="status-pulse h-1.5 w-1.5 rounded-full bg-accent"
            aria-hidden
          />
          <span>
            online · {profile.location} · {profile.timezone}
          </span>
        </div>
        <span>
          {profile.name} {profile.surname} · portfolio v1 · {year}
        </span>
      </div>
    </footer>
  );
}
