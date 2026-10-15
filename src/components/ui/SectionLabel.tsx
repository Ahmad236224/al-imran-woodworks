import { cn } from "@/lib/cn";

/** Editorial section marker: "02 — The Philosophy of Craft". */
export function SectionLabel({ index, children, className }: { index?: string; children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("eyebrow flex items-center gap-3", className)}>
      {index && <span className="numeral text-[0.8rem] tracking-normal normal-case">{index}</span>}
      {index && <span aria-hidden="true" className="inline-block h-px w-8 bg-current opacity-40" />}
      <span>{children}</span>
    </p>
  );
}
