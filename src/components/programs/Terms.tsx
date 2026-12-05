import Image from "next/image";
import type { ReactNode } from "react";
import type { Program } from "@/app/programs/page";

/** The program's terms as a spec list. Lay it out with `className`. */
export function Terms({ program, className }: { program: Program; className?: string }) {
  const { closed, reopens, length, hours, seats, where, sponsors } = program;
  const terms: [string, ReactNode][] = [
    ["Applications", closed ? "Closed" : reopens ? `Reopens ${reopens}` : <span key="a" className="text-purple-200">Open</span>],
    ["Length", length],
    ["Time", `${hours} a week`],
  ];
  if (seats) terms.push(["Seats", seats]);
  if (where) terms.push(["Where", where]);
  if (sponsors?.length) {
    terms.push([
      "Backed by",
      <span key="s" className="mt-1 flex flex-col items-start gap-4">
        {sponsors.map((sponsor) => (
          <a key={sponsor.name} href={sponsor.href} target="_blank" rel="noopener noreferrer" className="block max-w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-400">
            {/* Dark on an opaque white box: invert and brighten it, then screen away the black. */}
            <Image
              src={sponsor.logo}
              alt={sponsor.name}
              className={`h-9 w-auto max-w-full object-contain object-left opacity-90 transition-opacity hover:opacity-100 ${sponsor.light ? "" : "mix-blend-screen [filter:invert(1)_brightness(1.6)]"}`}
            />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        ))}
      </span>,
    ]);
  }

  return (
    <dl className={className}>
      {terms.map(([term, value]) => (
        <div key={term} className="border-t border-white/15 pt-3">
          <dt className="font-heading text-sm text-white/50">{term}</dt>
          <dd className="mt-1 font-heading text-lg text-white">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
