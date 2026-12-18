import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal, SplitText } from "@/components/motion";
import { Button } from "@/components/ui";

const footerLinks = {
  company: [
    { label: "About", href: "/about" },
    { label: "Team", href: "/team" },
  ],
  resources: [
    { label: "Programs", href: "/programs" },
    { label: "Sponsors", href: "/sponsors" },
    { label: "Contact Us", href: "/contact" },
    {
      label: "HTIL Impact Report",
      href: "/reports/htil-impact-report-2025-2026.pdf",
      external: true,
    },
    {
      label: "Asset Base",
      href: "https://www.playbook.com/s/takenbyknives/mvc-asset-base",
      external: true,
    },
  ],
};

const contactInfo = {
  email: "mcgillventuresclub@gmail.com",
  location: "Montreal, QC",
};

const [emailUser, emailDomain] = contactInfo.email.split("@");

const NEWSLETTER_URL = "https://mcgillventuresclub.substack.com/subscribe";

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/mcgillvc/",
    Icon: Linkedin,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/mcgillvc/",
    Icon: Instagram,
  },
];

const LINK = "font-body text-white/80 transition-colors hover:text-white";

function FooterLink({
  label,
  href,
  external,
}: {
  label: string;
  href: string;
  external?: boolean;
}) {
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(LINK, "whitespace-nowrap")}
      >
        {label}
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={cn(LINK, "whitespace-nowrap")}>
      {label}
    </Link>
  );
}

/** `hideContactCta` drops "Get in touch", for the page it links to. */
export default function Footer({
  hideContactCta = false,
}: {
  hideContactCta?: boolean;
}) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-grain relative overflow-hidden bg-black text-white">
      <div className="footer-sky px-6 md:px-12 lg:px-24">
        <span aria-hidden className="shooting-star" />
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-10 pt-16 pb-24 lg:pt-20 lg:pb-32">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-end">
            <h2 className="max-w-4xl font-display text-[clamp(2rem,4vw,3.75rem)] leading-[1.02] text-balance">
              <SplitText text="Join the team behind McGill's startup scene." />
            </h2>
            <Reveal delay={300} className="flex flex-wrap gap-4 lg:justify-end">
              <Button href="/programs">
                Explore Programs
                <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
              {!hideContactCta && (
                <Button href="/contact" variant="secondary">
                  Get in touch
                </Button>
              )}
            </Reveal>
          </div>

          <div>
            <Reveal className="grid gap-10 border-t border-white/15 pt-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.4fr)] xl:grid-cols-[minmax(0,1.7fr)_minmax(0,0.8fr)_minmax(max-content,0.9fr)_minmax(0,2fr)_minmax(0,1.6fr)]">
              <div className="md:col-span-2 xl:col-span-1">
                <Image
                  src="/logos/white_logo_transparent.png"
                  alt="McGill Ventures"
                  width={2592}
                  height={340}
                  className="h-7 w-auto"
                />
                <p className="mt-5 max-w-xs font-body text-white/60">
                  McGill University&apos;s venture capital and startup club.
                </p>
                <ul className="mt-6 flex gap-3">
                  {socials.map(({ label, href, Icon }) => (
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

              <div>
                <h4 className="font-heading text-sm text-white/60">Company</h4>
                <ul className="mt-4 space-y-3">
                  {footerLinks.company.map((link) => (
                    <li key={link.href}>
                      <FooterLink {...link} />
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-heading text-sm text-white/60">
                  Resources
                </h4>
                <ul className="mt-4 space-y-3">
                  {footerLinks.resources.map((link) => (
                    <li key={link.href}>
                      <FooterLink {...link} />
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-heading text-sm text-white/60">Contact</h4>
                <ul className="mt-4 space-y-3">
                  <li>
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className={cn(LINK, "inline-flex items-center gap-2")}
                    >
                      <Mail className="size-4 shrink-0 text-purple-300" />
                      <span>
                        {emailUser}@<wbr />
                        {emailDomain}
                      </span>
                    </a>
                  </li>
                  <li className="inline-flex items-center gap-2 font-body text-white/80">
                    <MapPin className="size-4 shrink-0 text-purple-300" />
                    {contactInfo.location}
                  </li>
                </ul>
              </div>

              {/* Shares the brand's row below xl, so the link columns get a full row. */}
              <div className="md:col-start-3 md:row-start-1 xl:col-start-auto xl:row-start-auto">
                <h4 className="font-heading text-sm text-white/60">
                  Newsletter
                </h4>
                <p className="mt-4 font-body text-pretty text-white/80">
                  Monthly updates on the club and Montreal&apos;s
                  startup&nbsp;scene.
                </p>
                <Button
                  href={NEWSLETTER_URL}
                  external
                  variant="secondary"
                  size="sm"
                  className="mt-5"
                >
                  Subscribe
                  <ArrowUpRight className="size-4" />
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="relative z-10 px-6 md:px-12 lg:px-24">
        <div className="mx-auto flex max-w-7xl flex-col-reverse gap-6 py-8 font-body text-sm text-white/60 md:flex-row md:items-center md:justify-between">
          <p>© {currentYear} McGill Ventures. All rights reserved.</p>
          <a
            href="https://www.musmcgill.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 transition-colors hover:text-white"
          >
            <Image
              src="/logos/mus_white.png"
              alt=""
              width={300}
              height={299}
              className="size-10"
            />
            <span className="text-balance">
              An official club of the McGill <br className="max-md:hidden" />
              Management Undergraduate Society
            </span>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
