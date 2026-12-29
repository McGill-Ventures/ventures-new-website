import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Instagram, Linkedin, Mail, MapPin } from "lucide-react";
import { Reveal, SplitText } from "@/components/motion";
import { cn } from "@/lib/utils";
import { EMAIL } from "./links";

const COLUMNS = [
  {
    title: "Program",
    links: [
      { label: "How we help founders", href: "/growth-studio/startups" },
      { label: "Funding tool", href: "/growth-studio/funding" },
      { label: "Partner with us", href: "/growth-studio/partners" },
    ],
  },
  {
    title: "Team",
    links: [
      { label: "About us", href: "/growth-studio/team" },
      { label: "Careers", href: "/growth-studio/careers" },
    ],
  },
];

const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/mcgillvc/", Icon: Linkedin },
  { label: "Instagram", href: "https://www.instagram.com/mcgillvc/", Icon: Instagram },
];

const LINK = "font-body text-white/80 transition-colors hover:text-white";
const LABEL = "font-heading text-sm text-white/60";

export type FooterCta = {
  /** Anchor of the section. Older links point at these. */
  id?: string;
  title: string;
  body?: string;
  actions: ReactNode;
};

/** The main site's night-sky footer. A page's closing call to action goes on
 *  top in yellow, where the main site has "Join the team behind McGill's startup scene". */
export default function Footer({ cta }: { cta?: FooterCta }) {
  return (
    <div id="contact" className="-scroll-mt-20">
      {cta && (
        <section id={cta.id} className="gs-yellow px-6 py-24 md:px-12 lg:px-24 lg:py-32">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-12 lg:items-end lg:gap-x-6">
            <h2 className="section-heading lg:col-span-6">
              <SplitText text={cta.title} />
            </h2>
            <Reveal delay={200} className="lg:col-span-5 lg:col-start-8">
              {cta.body && <p className="max-w-xl font-body text-lg text-pretty text-purple-100/85">{cta.body}</p>}
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">{cta.actions}</div>
            </Reveal>
          </div>
        </section>
      )}
      <footer className="bg-grain relative overflow-hidden bg-black text-white">
        <div className="footer-sky px-6 md:px-12 lg:px-24">
          <span aria-hidden className="shooting-star" />
          <div className="relative z-10 mx-auto max-w-7xl pt-20 pb-24 lg:pb-32">
            <Reveal className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)_minmax(0,0.8fr)_minmax(0,1.6fr)]">
              <div>
                <Link href="/growth-studio" className="inline-flex items-center gap-3">
                  <Image src="/growth-studio/logo-mark.webp" alt="" width={88} height={85} className="size-11 object-contain" />
                  <span className="font-display text-2xl">Growth Studio</span>
                </Link>
                <p className="mt-5 max-w-xs font-body text-white/60">
                  The premier start-up consulting organization at McGill. Powered by McGill Ventures.
                </p>
                <ul className="mt-6 flex gap-3">
                  {SOCIALS.map(({ label, href, Icon }) => (
                    <li key={label}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${label} (opens in a new tab)`}
                        className="flex size-10 items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors duration-300 hover:border-white hover:bg-white hover:text-black"
                      >
                        <Icon className="size-4" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {COLUMNS.map(({ title, links }) => (
                <div key={title}>
                  <h3 className={LABEL}>{title}</h3>
                  <ul className="mt-4 space-y-3">
                    {links.map(({ label, href }) => (
                      <li key={href}>
                        <Link href={href} className={LINK}>
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <div>
                <h3 className={LABEL}>Contact</h3>
                <ul className="mt-4 space-y-3">
                  <li>
                    <a href={`mailto:${EMAIL}`} className={cn(LINK, "inline-flex items-center gap-2")}>
                      <Mail aria-hidden className="size-4 shrink-0 text-purple-300" />
                      <span>
                        hello.growthstudio@
                        <wbr />
                        gmail.com
                      </span>
                    </a>
                  </li>
                  <li className="flex items-center gap-2 font-body text-white/80">
                    <MapPin aria-hidden className="size-4 shrink-0 text-purple-300" />
                    Montreal, QC
                  </li>
                </ul>
                <Link href="/" className="mt-7 inline-block opacity-80 transition-opacity hover:opacity-100">
                  <Image src="/logos/white_logo_transparent.png" alt="McGill Ventures" width={2592} height={340} className="h-5 w-auto" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="relative z-10 px-6 md:px-12 lg:px-24">
          <div className="mx-auto flex max-w-7xl flex-col-reverse gap-4 py-8 font-body text-sm text-white/60 md:flex-row md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} Growth Studio · McGill Ventures. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="/growth-studio/privacy" className="transition-colors hover:text-white">Privacy Policy</Link>
              <Link href="/growth-studio/terms" className="transition-colors hover:text-white">Terms &amp; Conditions</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
