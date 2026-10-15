import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Plate } from "@/components/ui/Plate";

export default function NotFound() {
  return (
    <section data-tone="dark" className="on-dark relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ebony pb-16 pt-[calc(var(--header-h)+4rem)] text-ivory">
      <div className="absolute inset-y-0 right-0 -z-10 w-full opacity-40 md:w-1/2 md:opacity-100" aria-hidden="true">
        <Plate media="door-corridor" fill sizes="50vw" hideLabel />
        <div className="absolute inset-0 bg-gradient-to-r from-ebony via-ebony/70 to-ebony/10" />
      </div>
      <div className="shell">
        <p className="eyebrow text-bronze-light">Error 404</p>
        <h1 className="display-xl mt-6 max-w-[12ch]">
          This door <em className="text-bronze-light">leads nowhere.</em>
        </h1>
        <p className="lead mt-8 max-w-md text-mist">The page you were looking for has moved or never existed. Let us show you back in.</p>
        <div className="mt-10 flex flex-col gap-3 xs:flex-row">
          <Link href="/" className="btn btn-light">
            Return home <ArrowRight className="size-4" strokeWidth={1.25} aria-hidden="true" />
          </Link>
          <Link href="/collections" className="btn btn-ghost">
            Browse collections
          </Link>
        </div>
      </div>
    </section>
  );
}
