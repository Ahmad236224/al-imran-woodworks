import { cn } from "@/lib/cn";

/**
 * Splits a headline into a plain lead and an italic accent:
 * "The threshold, considered." → "The threshold, " + <em>considered.</em>
 * Falls back to italicising the final word.
 */
export function splitHeadline(text: string): [string, string] {
  const comma = text.lastIndexOf(", ");
  if (comma > 0) return [text.slice(0, comma + 2), text.slice(comma + 2)];
  const space = text.lastIndexOf(" ");
  if (space > 0) return [text.slice(0, space + 1), text.slice(space + 1)];
  return ["", text];
}

export function AccentHeadline({ text, tone = "light", className }: { text: string; tone?: "light" | "dark"; className?: string }) {
  const [lead, accent] = splitHeadline(text);
  return (
    <span className={className}>
      {lead}
      <em className={cn("italic", tone === "dark" ? "text-bronze-light" : "text-walnut")}>{accent}</em>
    </span>
  );
}
