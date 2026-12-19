import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { at2x } from "@/lib/photoSizes";
import { PixelFill, Reveal } from "@/components/motion";

const REASONS = [
  {
    title: "Ambition is contagious",
    description:
      "You become the people you spend your time around. Here that is founders, investors and students who are all building\u00a0something.",
    photo: "/events/northstar_2026/ns26_02.jpg",
    href: "/team",
    cta: "Meet the team",
  },
  {
    title: "You're in the room",
    description:
      "Close enough to how decisions actually get made that it stops being\u00a0abstract.",
    photo: "/events/scarlet_pitch_2026/sp26_02.jpg",
    href: "/events",
    cta: "See our events",
  },
  {
    title: "A network that travels",
    description:
      "Members and alumni in Montreal, Toronto, New York and San Francisco who keep showing up for each\u00a0other.",
    photo: "/community/members_group.jpg",
    href: "/about",
    cta: "Read our story",
  },
];

const flipOnHover =
  "transition-colors duration-200 can-hover:group-hover:delay-200 can-hover:group-focus-visible:delay-200";

function ArrowBox() {
  return (
    <span
      className={`relative grid size-8 place-items-center overflow-hidden rounded-md border border-white/30 ${flipOnHover} can-hover:group-hover:border-purple-950 can-hover:group-hover:bg-purple-950 can-hover:group-hover:text-white can-hover:group-focus-visible:border-purple-950 can-hover:group-focus-visible:bg-purple-950 can-hover:group-focus-visible:text-white`}
    >
      <ArrowUpRight
        aria-hidden
        className="col-start-1 row-start-1 size-4 transition-transform duration-200 ease-out group-hover:translate-x-[150%] group-hover:-translate-y-[150%] group-hover:duration-300 group-focus-visible:translate-x-[150%] group-focus-visible:-translate-y-[150%] motion-reduce:transition-none"
      />
      <ArrowUpRight
        aria-hidden
        className="col-start-1 row-start-1 size-4 -translate-x-[150%] translate-y-[150%] transition-transform duration-200 ease-out group-hover:translate-0 group-hover:delay-[40ms] group-hover:duration-300 group-focus-visible:translate-0 motion-reduce:transition-none"
      />
    </span>
  );
}

export function WhyReasons() {
  return (
    <ul className="grid gap-6 md:grid-cols-3 lg:gap-8">
      {REASONS.map((reason, i) => (
        <Reveal as="li" key={reason.title} delay={150 + i * 120} className="max-md:[--reveal-delay:0ms]!">
          <Link
            href={reason.href}
            className="group relative isolate flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-[border-color,translate] duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-300 can-hover:hover:-translate-y-1 can-hover:hover:border-white can-hover:hover:duration-300 can-hover:focus-visible:border-white motion-reduce:translate-none!"
          >
            <PixelFill color="white" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-white/5">
              <Image
                src={reason.photo}
                alt=""
                fill
                sizes={at2x("(max-width: 767px) 100vw, 33vw")}
                className="object-cover"
              />
            </div>
            <div className="flex grow flex-col px-2 pt-6 pb-2">
              <h3 className={`font-display text-2xl leading-tight ${flipOnHover} can-hover:group-hover:text-purple-950 can-hover:group-focus-visible:text-purple-950`}>
                {reason.title}
              </h3>
              <p className={`mt-3 max-w-md font-body text-purple-100/75 ${flipOnHover} can-hover:group-hover:text-purple-950/75 can-hover:group-focus-visible:text-purple-950/75`}>
                {reason.description}
              </p>
              <span className={`mt-auto flex items-center gap-3 pt-6 font-body text-sm font-semibold ${flipOnHover} can-hover:group-hover:text-purple-950 can-hover:group-focus-visible:text-purple-950`}>
                {reason.cta}
                <ArrowBox />
              </span>
            </div>
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}
