import { business } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * Interim typographic wordmark. Replace with the approved logo files once supplied
 * (tracked in docs/ASSET-MANIFEST.md — "Approved logo: missing").
 */
export function Wordmark({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("inline-flex items-baseline gap-[0.45em] whitespace-nowrap text-[0.9375rem] uppercase leading-none tracking-[0.02em]", className)}>
      <span className="font-semibold">{business.wordmark.primary}</span>
      {!compact && <span className="font-normal opacity-80">{business.wordmark.secondary}</span>}
    </span>
  );
}
