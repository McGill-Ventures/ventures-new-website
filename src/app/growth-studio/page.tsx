import type { Metadata } from "next";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/motion";
import { Cta } from "@/components/programs/Cta";
import { cn } from "@/lib/utils";
import { at2x } from "@/lib/photoSizes";
import { Band } from "./_components/Band";
import { EmailLine } from "./_components/EmailLine";
import { Facets } from "./_components/Facets";
import { Hero } from "./_components/Hero";
import { Page } from "./_components/Page";
import { STARTUP_FORM } from "./_components/links";

export const metadata: Metadata = {
  title: "Growth Studio — Startup consulting by McGill Ventures",
  description: "Growth Studio by McGill Ventures pairs early-stage founders with student consultants for free, hands-on strategy and fundraising support — helping you become investor-ready.",
  openGraph: {
    title: "Growth Studio — Startup consulting by McGill Ventures",
    description: "Free, hands-on strategy and fundraising support for pre-seed and seed-stage founders, powered by McGill Ventures.",
    type: "website",
    url: "https://www.mcgillvc.ca/growth-studio",
    images: "/growth-studio/hero-founders.webp",
  },
  twitter: {
    card: "summary_large_image",
    title: "Growth Studio — Startup consulting by McGill Ventures",
    description: "Free, hands-on strategy and fundraising support for pre-seed and seed-stage founders, powered by McGill Ventures.",
    images: "/growth-studio/hero-founders.webp",
  },
};

/** `tile` overrides the white card for logos drawn for a coloured ground. */
const NETWORK = [
  { name: "Front Row Ventures", href: "https://frontrow.ventures/", src: "front-row-ventures.webp", width: 670, height: 235 },
  { name: "McGill Innovation Fund", href: "https://www.mcgill.ca/innovation/", src: "mcgill-innovation-fund.png", width: 220, height: 83 },
  { name: "180 Degrees Consulting", href: "https://180dc.org/", src: "180-degrees-consulting.avif", width: 2619, height: 748 },
  { name: "ProductShop", href: "https://www.productshop.io/", src: "productshop.png", width: 1200, height: 627, tile: "bg-[#2f3533]", size: "max-h-16" },
  { name: "Lunea Capital", href: "https://luneacapital.com/en", src: "lunea-capital.png", width: 702, height: 294, tile: "bg-[#1b3a57]", size: "max-h-14" },
  { name: "Propel Impact", href: "https://www.propelimpact.com/", src: "propel-impact.png", width: 800, height: 459, tile: "bg-[#0a615c]", size: "max-h-12" },
  { name: "Dorm Room Fund", href: "https://www.dormroomfund.com/", src: "dorm-room-fund.svg", width: 195, height: 28 },
  { name: "Project Atlas", href: "https://www.project-atlas.ca/", src: "icon-32.webp", width: 64, height: 64, wordmark: true },
  { name: "McGill BioDesign", href: "https://www.mcgillbiodesign.com/", src: "mcgill-biodesign.avif", width: 384, height: 108 },
  { name: "McGill iGEM", href: "https://igem.org.mcgill.ca/", src: "logo-mcgill-igem.webp", width: 240, height: 75 },
  { name: "Opennote", href: "https://www.opennote.com/", src: "opennote.png", width: 846, height: 216 },
  { name: "Propolys", href: "https://www.polymtl.ca/propolys/", src: "propolys.png", width: 2186, height: 261 },
  { name: "NORD Consulting", href: "https://www.nordconsulting.ca/", src: "nord-consulting.jpg", width: 447, height: 447, size: "max-h-24" },
  { name: "Zú", href: "https://zumtl.com/fr/", src: "zu.jpg", width: 408, height: 292, size: "max-h-20" },
  { name: "McGill Engine", href: "https://www.mcgill.ca/engine/funding-programs/students/techaccel-program", src: "mcgill-engine.jpg", width: 930, height: 210 },
];

const INLINE_LINK =
  "font-semibold text-white underline decoration-white/35 underline-offset-4 transition-colors hover:decoration-white";

export default function GrowthStudioPage() {
  return (
    <Page
      current="/growth-studio"
      cta={{
        id: "apply",
        title: "Let's build your next phase.",
        body: "We take on startups on a rolling basis, so apply any time. Every founder journey is unique, and the team at Growth Studio aims to tailor our work to maximize impact on each startup we partner with. We'd love to connect to explore how we can best support you based on your current stage and goals.",
        actions: (
          <>
            <Cta href={STARTUP_FORM}>Fill out our startup intake form</Cta>
            <EmailLine>Questions about how the process works? Contact us directly at</EmailLine>
          </>
        ),
      }}
    >
      <Hero
        title="We help founders become investor-ready."
        lede="Free, hands-on consulting for early-stage founders. Growth Studio pairs you with trained student consultants who tailor the engagement to your needs then execute alongside you. Backed by the McGill Ventures network of funds and founder communities."
        photo={{
          src: "/growth-studio/hero-founders.webp",
          alt: "Growth Studio founders working together",
          position: "31% 30%",
        }}
      >
        <Cta href={STARTUP_FORM}>Fill out our startup intake form</Cta>
        <a href="#how" className="py-1 font-heading text-lg underline decoration-white/35 decoration-1 underline-offset-[0.4em] transition-colors hover:decoration-white">
          How we help
        </a>
      </Hero>

      <Band id="who" tone="purple" stars className="lg:py-40">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-6">
          <h2 className="section-heading lg:col-span-5">
            <SplitText text="Sector agnostic. Founder focused." />
          </h2>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="scroll-fill-track text-[clamp(1.5rem,2.5vw,2.375rem)] leading-[1.2] font-medium tracking-[-0.02em] text-pretty">
              <span className="scroll-fill">
                We partner with pre-seed and seed-stage companies led by curious, coachable founders seeking clarity in
                fundraising and growth strategy, from software to biotech.
              </span>
            </p>
            <Reveal as="p" delay={150} className="mt-10 border-t border-white/15 pt-5 font-body text-lg text-purple-100/75">
              Built to close the knowledge gap founders face in go-to-market strategy and VC fundraising.{" "}
              <strong className="font-semibold text-white">
                Engagements span four weeks minimum and can be customized to your needs.
              </strong>
            </Reveal>
          </div>
        </div>
      </Band>

      <Band id="how">
        <h2 className="section-heading max-w-4xl">
          <SplitText text="Eight ways we get founders investor-ready." />
        </h2>
        <Reveal delay={150} className="mt-16 lg:mt-20">
          <Facets />
        </Reveal>
      </Band>

      <Band id="network" tone="lavender">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-baseline-last">
          <h2 className="section-heading lg:col-span-7">
            <SplitText text="We live and breathe the startup world." />
          </h2>
          <Reveal as="p" delay={200} className="font-body text-lg text-pretty text-purple-900/75 md:text-xl lg:col-span-4 lg:col-start-9">
            Growth Studio sits inside McGill Ventures&apos; network of investors, accelerators, and founder communities.
          </Reveal>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:mt-16 md:gap-4 lg:grid-cols-5">
          {NETWORK.map(({ name, href, src, width, height, tile, size, wordmark }, i) => (
            <Reveal as="li" key={name} delay={(i % 5) * 70} className="max-sm:last:col-span-2">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  "flex h-28 items-center justify-center gap-2.5 rounded-2xl px-5 ring-1 ring-purple-950/5 transition-[box-shadow,translate] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgba(59,7,100,0.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-500 motion-reduce:transition-none lg:h-32",
                  tile ?? "bg-white",
                )}
              >
                <Image
                  src={`/growth-studio/${src}`}
                  alt={wordmark ? "" : name}
                  width={width}
                  height={height}
                  sizes="200px"
                  className={cn("w-auto max-w-full object-contain", wordmark ? "size-9" : (size ?? "max-h-11"))}
                />
                {wordmark && <span className="font-heading text-lg">{name}</span>}
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </Reveal>
          ))}
        </ul>
      </Band>

      <Band id="impact" tone="purple" className="lg:py-40">
        <h2 className="section-heading max-w-5xl">
          <SplitText text="Market research, commercial strategy, and pitch-ready founders." />
        </h2>
        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-x-6">
          <Reveal variant="clip" duration={1300} className="aspect-[3/2] lg:col-span-7">
            <div className="relative h-full overflow-hidden rounded-2xl bg-purple-950">
              <Image
                src="/growth-studio/aerocellutions-biodesign.jpg"
                alt="AeroCellutions team at the 2026 BioDesign Challenge"
                fill
                sizes={at2x("(max-width: 1023px) 100vw, 58vw")}
                className="object-cover object-[center_20%]"
              />
            </div>
          </Reveal>
          <div className="flex flex-col justify-between gap-10 lg:col-span-5 lg:pl-10">
            <Reveal delay={150}>
              <p className="font-display text-[clamp(6rem,13vw,11rem)] leading-[0.8] tracking-[-0.06em]">
                2<span className="text-[0.42em] tracking-[-0.03em] text-purple-300">nd</span>
              </p>
              <p className="mt-6 font-heading text-xl">Place overall, 2026 BioDesign Challenge</p>
            </Reveal>
            <Reveal as="p" delay={250} className="border-t border-white/15 pt-5 font-body text-lg text-white/75">
              In Growth Studio&apos;s inaugural year, our consultants prepped{" "}
              <a href="https://aerocellutions.com/" target="_blank" rel="noopener noreferrer" className={INLINE_LINK}>
                AeroCellutions
              </a>{" "}
              ahead of the 2026 BioDesign Challenge with commercial analysis and pitch refinement, and supported
              Waterloo-based{" "}
              <a href="https://mypipdev.com/" target="_blank" rel="noopener noreferrer" className={INLINE_LINK}>
                MyPip
              </a>{" "}
              (named top 100 AI startup in Canada) in its early growth work.
            </Reveal>
          </div>
        </div>
      </Band>
    </Page>
  );
}
