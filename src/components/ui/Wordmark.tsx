import { business } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * Interim typographic wordmark. Replace with the approved logo files once supplied
 * (tracked in docs/ASSET-MANIFEST.md — "Approved logo: missing").
 */
export function Wordmark({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("inline-flex flex-col leading-none", className)}>
      <span className="font-serif text-[1.55rem] tracking-[-0.01em]">{business.wordmark.primary}</span>
      {!compact && <span className="mt-1 text-[0.5625rem] font-semibold uppercase tracking-[0.42em] opacity-80">{business.wordmark.secondary}</span>}
    </span>
  );
}
