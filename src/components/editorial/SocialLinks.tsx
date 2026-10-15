import { ArrowUpRight } from "lucide-react";
import { business } from "@/config/site";
import { cn } from "@/lib/cn";

/** Instagram and Facebook as large editorial links. */
export function SocialLinks({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  const dark = tone === "dark";
  const links = [business.social.instagram, business.social.facebook];
  return (
    <ul className={cn("border-t", dark ? "border-ivory/15" : "border-charcoal/15", className)}>
      {links.map((s) => (
        <li key={s.url} className={cn("border-b", dark ? "border-ivory/15" : "border-charcoal/15")}>
          <a href={s.url} target="_blank" rel="noopener noreferrer" className="group flex min-h-[4.5rem] items-center justify-between gap-6 py-5">
            <span>
              <span className="display-s block">{s.label}</span>
              <span className={cn("meta mt-1 block break-all", dark ? "text-mist" : "text-stone-ink")}>{s.handle}</span>
            </span>
            <ArrowUpRight
              className="size-6 shrink-0 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
              strokeWidth={1}
              aria-hidden="true"
            />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
