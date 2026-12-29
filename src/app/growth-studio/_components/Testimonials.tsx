import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion";

const STARTUPS = [
  {
    name: "Heylist",
    sector: "Creative Tech",
    href: "https://www.heylist.com/",
    quote: "I'm definitely using this in my marketing work.",
    by: "Emely Rodriguez (Community Manager)",
    logo: { src: "/growth-studio/startup-logo-free-for-founders.png", width: 1881, height: 987, className: "h-28 -ml-[3.4rem] brightness-0 invert" },
  },
  {
    name: "Aerocellutions",
    sector: "Climate Tech",
    href: "https://aerocellutions.com/",
    quote: "Working with Growth Studio was a game-changer.",
    by: "Carolyn Denton (Founder)",
    logo: { src: "/growth-studio/startup-logo-hands-on-execution.png", width: 200, height: 200, className: "h-20 rounded-lg" },
  },
  {
    name: "MyPip",
    sector: "AI SaaS",
    href: "https://mypipdev.com/",
    quote: "The [Growth Studio consultants] surfaced a lot of ideas I hadn't thought of yet",
    by: "Misha Stastna (Founder)",
    logo: { src: "/growth-studio/startup-logo-generic.png", width: 200, height: 200, className: "h-20" },
  },
];

export function Testimonials() {
  return (
    <ul className="grid gap-6 md:grid-cols-3 lg:gap-8">
      {STARTUPS.map(({ name, sector, href, quote, by, logo }, i) => (
        <Reveal as="li" key={name} delay={i * 120}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-[border-color,background-color,translate] duration-300 ease-out hover:-translate-y-1 hover:border-white/50 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-300 motion-reduce:translate-none!"
          >
            <span className="flex h-24 items-center">
              <Image src={logo.src} alt="" width={logo.width} height={logo.height} className={`w-auto object-contain ${logo.className}`} />
            </span>
            <blockquote className="mt-6 mb-8">
              <p className="font-heading text-xl leading-snug text-pretty">&ldquo;{quote}&rdquo;</p>
              <footer className="mt-4 font-body text-purple-100/80">{by}</footer>
            </blockquote>
            <span className="mt-auto flex items-end justify-between gap-4 border-t border-white/15 pt-4">
              <span>
                <span className="block font-display text-lg">{name}</span>
                <span className="block font-body text-sm text-purple-100/80">{sector}</span>
              </span>
              <ArrowUpRight aria-hidden className="size-5 shrink-0 text-white/50 transition-[color,translate] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              <span className="sr-only">(opens in a new tab)</span>
            </span>
          </a>
        </Reveal>
      ))}
    </ul>
  );
}
