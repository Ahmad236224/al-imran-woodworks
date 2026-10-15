import { cn } from "@/lib/cn";

/** Visible label for layout-demonstration projects. Always shown on sample cards and pages. */
export function SampleBadge({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  return (
    <span
      className={cn(
        "eyebrow inline-flex items-center gap-2 px-3 py-2",
        tone === "light" ? "bg-ivory text-charcoal" : "border border-bronze-light/50 text-bronze-light",
        className,
      )}
    >
      <span aria-hidden="true" className="inline-block size-1.5 bg-current" />
      Sample layout
    </span>
  );
}
