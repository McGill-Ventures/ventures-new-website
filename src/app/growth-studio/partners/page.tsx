import type { Metadata } from "next";
import Image from "next/image";
import { Reveal, SplitText } from "@/components/motion";
import { Cta } from "@/components/programs/Cta";
import { at2x } from "@/lib/photoSizes";
import { Band } from "../_components/Band";
import { Hero } from "../_components/Hero";
import { Page } from "../_components/Page";
import { Testimonials } from "../_components/Testimonials";
import { EMAIL } from "../_components/links";

export const metadata: Metadata = {
  title: "Partner With Us — Growth Studio",
  description: "A direct line into student venture. Growth Studio works alongside accelerators, consulting clubs, corporate operators, and program sponsors who want to support early-stage founders.",
  openGraph: {
    title: "Partner With Us — Growth Studio",
    description: "A direct line into student venture. Growth Studio works alongside accelerators, consulting clubs, corporate operators, and program sponsors who want to support early-stage founders.",
    type: "website",
    url: "https://www.mcgillvc.ca/growth-studio/partners",
    images: "/growth-studio/logo-wordmark.webp",
  },
};

const WAYS = [
  {
    title: "Accelerators & consulting clubs",
    body: "We collaborate, not compete. Joint events, cross-referrals, and shared deal flow with programs doing complementary work across Montreal.",
  },
  {
    title: "Corporate operators & mentors",
    body: "Share your time: guest speak, host office hours, or advise a founder directly. Our founders get real operator perspective; you get a front-row seat to the next generation of student builders.",
  },
  {
    title: "Ecosystem sponsors",
    body: "Back the program directly. Sponsorship funds consultant training and founder programming, and keeps Growth Studio free for the founders who need it most.",
  },
];

export default function PartnersPage() {
  return (
    <Page
      current="/growth-studio/partners"
      cta={{
        id: "p-partner-cta",
        title: "Let's work together.",
        body: "Whether you're looking for deal flow or a presence on campus, we'd love to hear from you.",
        actions: (
          <Cta href={`mailto:${EMAIL}`} className="max-sm:text-base">
            <span className="min-w-0">
              <span className="block text-sm font-medium opacity-70">Get in touch by email</span>
              <span className="break-all">{EMAIL}</span>
            </span>
          </Cta>
        ),
      }}
    >
      <Hero
        title="A direct line into student venture."
        lede="Growth Studio works alongside accelerators and consulting clubs, corporate operators, and program sponsors who want to support early-stage founders. However you'd like to get involved, mentorship, collaboration, or backing the program directly, there's a fit."
        photo={{
          src: "/events/startup_showcase2025/startup_showcase2025_02.jpg",
          alt: "Students and founders talking at the McGill Ventures Startup Showcase 2025, seen from above",
        }}
      >
        <Cta href={`mailto:${EMAIL}`}>Partner with us</Cta>
        <a href="#p-offer" className="py-1 font-heading text-lg underline decoration-white/35 decoration-1 underline-offset-[0.4em] transition-colors hover:decoration-white">
          What we offer
        </a>
      </Hero>

      <Band id="p-mcv" tone="purple" stars className="lg:py-40">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-6">
          <h2 className="section-heading lg:col-span-5">
            <SplitText text="Part of a bigger ecosystem." />
          </h2>
          <p className="scroll-fill-track text-[clamp(1.5rem,2.5vw,2.375rem)] leading-[1.2] font-medium tracking-[-0.02em] text-pretty lg:col-span-6 lg:col-start-7">
            <span className="scroll-fill">
              Growth Studio is the startup consulting arm of McGill Ventures, McGill&apos;s student venture club. That
              means our work doesn&apos;t happen in isolation, every engagement is plugged into the club&apos;s network
              of student-run funds, accelerators, and innovation programs.
            </span>
          </p>
        </div>
      </Band>

      <Band id="p-offer" tone="lavender">
        <h2 className="section-heading">
          <SplitText text="Three ways to work with us." />
        </h2>
        <ul className="mt-14 grid gap-x-6 gap-y-12 md:grid-cols-3 lg:mt-20">
          {WAYS.map(({ title, body }, i) => (
            <Reveal as="li" key={title} delay={i * 120} className="border-t border-purple-950/20 pt-6">
              <h3 className="font-display text-3xl leading-[1.08] text-balance">{title}</h3>
              <p className="mt-4 max-w-md font-body text-lg text-purple-900/75">{body}</p>
            </Reveal>
          ))}
        </ul>
      </Band>

      <Band id="p-impact" tone="purple" stars>
        <h2 className="section-heading max-w-4xl">
          <SplitText text="Growth Studio supports founders across industries." />
        </h2>
        <div className="mt-14 lg:mt-16">
          <Testimonials />
        </div>
        <Reveal className="mt-6 grid overflow-hidden rounded-2xl bg-purple-950 sm:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:mt-8">
          <div className="relative aspect-[3/2]">
            <Image
              src="/growth-studio/aerocellutions-biodesign.jpg"
              alt="AeroCellutions team at the 2026 BioDesign Challenge"
              fill
              sizes={at2x("(max-width: 639px) 100vw, 320px")}
              className="object-cover object-[center_20%]"
            />
          </div>
          <div className="flex items-center gap-8 p-8 lg:px-12">
            <p className="font-display text-[clamp(4rem,8vw,7rem)] leading-[0.8] tracking-[-0.06em]">
              2<span className="text-[0.42em] tracking-[-0.03em] text-purple-300">nd</span>
            </p>
            <div>
              <p className="font-heading text-xl text-balance">Place overall, 2026 BioDesign Challenge</p>
              <p className="mt-1 font-body text-purple-100/75">AeroCellutions, coached by Growth Studio consultants</p>
            </div>
          </div>
        </Reveal>
      </Band>
    </Page>
  );
}
