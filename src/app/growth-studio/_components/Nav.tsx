import Image from "next/image";
import Navigation from "@/components/Navigation";
import type { NavLink } from "@/types";

const LINKS: NavLink[] = [
  { href: "/growth-studio/startups", label: "For Founders" },
  { href: "/growth-studio/funding", label: "Funding Tool" },
  { href: "/growth-studio/team", label: "Team" },
  { href: "/growth-studio/partners", label: "Partners" },
  { href: "/growth-studio/careers", label: "Careers" },
];

const BACK: NavLink = { href: "/", label: "Back to McGill Ventures" };

/** The main site's floating bar, carrying Growth Studio's name and pages. */
export default function Nav({
  current,
  lightHero,
  contactHref = "#contact",
}: {
  current?: string;
  lightHero?: boolean;
  /** For pages whose closing section doesn't show the email address. */
  contactHref?: string;
}) {
  return (
    <Navigation
      currentPage={current}
      lightHero={lightHero}
      links={[...LINKS, BACK]}
      menuLinks={[...LINKS, { href: contactHref, label: "Contact" }, BACK]}
      contactHref={contactHref}
      brand={{
        href: "/growth-studio",
        mark: (
          <span className="flex items-center gap-2">
            <Image src="/growth-studio/logo-mark.webp" alt="" width={88} height={85} className="size-9 object-contain" priority />
            <span className="font-display text-[min(1.125rem,4.8vw)] whitespace-nowrap text-purple-950 transition-colors duration-500 ease-out group-data-on-dark/nav:text-white max-md:transition-none xl:text-xl">
              Growth Studio
            </span>
          </span>
        ),
      }}
    />
  );
}
