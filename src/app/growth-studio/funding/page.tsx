import type { Metadata } from "next";
import { Lock } from "lucide-react";
import { Reveal, SplitText } from "@/components/motion";
import { Cta } from "@/components/programs/Cta";
import { Band } from "../_components/Band";
import { EmailLine } from "../_components/EmailLine";
import { Hero } from "../_components/Hero";

const MATCH = "/growth-studio/funding/match";
const PARTNERS = "/growth-studio/funding/partners";

export const metadata: Metadata = {
  title: "Startup Funding Matcher — Grants, Tax Credits & Capital for Canadian Founders | Growth Studio",
  description:
    "Free funding matcher for early-stage founders. Answer six questions and get matched to Canadian government grants, tax credits like SR&ED, programs like IRAP and Mitacs Accelerate, and Quebec funding that fits your stage and sector. Built by Growth Studio at McGill Ventures.",
  alternates: { canonical: "https://www.mcgillvc.ca/growth-studio/funding" },
  openGraph: {
    title: "Startup Funding Matcher — Growth Studio by McGill Ventures",
    description:
      "Answer six questions. Get matched to 500+ Canadian grants, tax credits, and capital programs that fit your startup.",
    type: "website",
    url: "https://www.mcgillvc.ca/growth-studio/funding",
    images: "/growth-studio/hero-founders.webp",
  },
};

const STEPS = [
  {
    title: "Tell us about your venture",
    body: "Stage, sector, province, incorporation status, Canadian R&D, and how you feel about dilution. Two minutes, multi-select where it makes sense.",
  },
  {
    title: "Get scored matches",
    body: "Programs are filtered by hard eligibility rules, then ranked by stage and sector fit, with a bonus for McGill-connected founders.",
  },
  {
    title: "Take the next step with Growth Studio",
    body: "Applying to SR&ED, IRAP, or Programme innovation is real work. Our consultants help founders prepare strong applications, free of charge.",
  },
];

const FEATURES = [
  {
    title: "Smart matching",
    body: "Grants, tax credits, loans, and equity that fit your stage and sector, not a generic list.",
  },
  {
    title: "Save weeks of research",
    body: "Hundreds of programs, scanned in seconds, with verified links where we have them.",
  },
  {
    title: "Clear next steps",
    body: "Each result explains why it fits, what to watch for, and how to apply.",
  },
  {
    title: "A team behind it",
    body: "Growth Studio consultants can help you prepare the application and the pitch.",
  },
];

const TYPES = [
  {
    title: "Tax credits",
    body: "Refundable credits on eligible research and development spending, led by the federal SR&ED program and its Quebec counterpart. Best for companies already spending on Canadian R&D.",
  },
  {
    title: "Grants and contributions",
    body: "Non-dilutive money for innovation, hiring, and research partnerships: NRC IRAP, Mitacs Accelerate, regional development agencies, and sector-specific calls.",
  },
  {
    title: "Loans, equity, and McGill programs",
    body: "Investissement Québec, BDC, student and alumni funds in the McGill Ventures network, and accelerator programs that come with capital.",
  },
];

export default function FundingLandingPage() {
  return (
    <main className="relative -mt-20">
      <Hero
        title="Find the funding your startup actually qualifies for."
        lede="Answer six quick questions and get matched to Canadian government grants, tax credits, and capital programs that fit your stage, sector, and province. No account, no fees, and a Growth Studio team ready to help you apply."
      >
        <Cta href={MATCH}>Start the funding match</Cta>
        <a href="#how-it-works" className="py-1 font-heading text-lg underline decoration-white/35 decoration-1 underline-offset-[0.4em] transition-colors hover:decoration-white">
          How it works
        </a>
        <p className="flex w-full items-center gap-2 font-body text-sm text-white/60">
          <Lock aria-hidden className="size-4 shrink-0 text-purple-300" /> Confidential. Nothing is shared without your
          consent.
        </p>
      </Hero>

      <Band id="coverage" tone="purple" stars className="lg:py-40">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-6">
          <h2 className="section-heading lg:col-span-5">
            <SplitText text="500+ programs, one search." />
          </h2>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="scroll-fill-track text-[clamp(1.375rem,2.1vw,2rem)] leading-[1.25] font-medium tracking-[-0.02em] text-pretty">
              <span className="scroll-fill">
                The matcher covers federal, provincial, and McGill-connected funding for pre-seed and seed-stage
                companies: tax credits such as SR&amp;ED, research and innovation support like NRC IRAP and Mitacs
                Accelerate, Quebec programs from Investissement Québec, plus grants, loans, and equity programs across
                Canada.
              </span>
            </p>
            <Reveal as="p" delay={150} className="mt-10 border-t border-white/15 pt-5 font-body text-lg text-purple-100/75">
              Every program is tagged by stage, sector, funding type, and eligibility. Hard rules remove what you cannot
              apply for; the rest is scored so your best fits come first, with caveats shown instead of hidden.
            </Reveal>
          </div>
        </div>
      </Band>

      <Band id="how-it-works" tone="lavender">
        <div className="grid gap-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="section-heading">
              <SplitText text="From six answers to a shortlist." />
            </h2>
            <Reveal as="p" delay={200} className="mt-6 max-w-lg font-body text-lg text-pretty text-purple-900/75">
              The match is deterministic: a filter and a score, not a guess. It cannot invent a deadline or an
              eligibility rule. Where a program&apos;s status or link has not been verified recently, the result says so.
            </Reveal>
          </div>
          <ol className="border-b border-purple-950/15">
            {STEPS.map(({ title, body }, i) => (
              <Reveal as="li" key={title} delay={i * 120} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 border-t border-purple-950/15 py-8 md:grid-cols-[4rem_minmax(0,1fr)] md:py-10">
                <span aria-hidden className="font-display text-3xl leading-tight text-purple-700 md:text-4xl">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display text-3xl leading-tight text-balance md:text-4xl">{title}</h3>
                  <p className="mt-3 max-w-lg font-body text-lg text-purple-900/75">{body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </Band>

      <Band id="why">
        <h2 className="section-heading">
          <SplitText text="Built for early-stage realities." />
        </h2>
        <ul className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {FEATURES.map(({ title, body }, i) => (
            <Reveal as="li" key={title} delay={i * 100} className="border-t border-purple-950/15 pt-4">
              <h3 className="font-heading text-xl">{title}</h3>
              <p className="mt-2 font-body text-purple-950/80">{body}</p>
            </Reveal>
          ))}
        </ul>

        <div id="program-types" className="mt-28 grid gap-6 lg:mt-40 lg:grid-cols-12 lg:items-baseline-last">
          <h2 className="section-heading lg:col-span-7">
            <SplitText text="What Canadian founders can tap into." />
          </h2>
          <Reveal as="p" delay={200} className="font-body text-lg text-pretty text-purple-950/80 lg:col-span-4 lg:col-start-9">
            A quick primer on the main categories in the matcher. The tool tells you which ones apply to you.
          </Reveal>
        </div>
        <ul className="mt-14 grid gap-6 md:grid-cols-3 lg:mt-16 lg:gap-8">
          {TYPES.map(({ title, body }, i) => (
            <Reveal as="li" key={title} delay={i * 120} className="rounded-2xl border border-purple-950/10 bg-purple-50 p-7">
              <h3 className="font-display text-2xl leading-tight text-balance">{title}</h3>
              <p className="mt-4 font-body text-lg text-purple-950/80">{body}</p>
            </Reveal>
          ))}
        </ul>
      </Band>

      <Band id="funding-cta" tone="yellow">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-x-6">
          <h2 className="section-heading lg:col-span-6">
            <SplitText text="Run your funding match." />
          </h2>
          <Reveal delay={200} className="lg:col-span-5 lg:col-start-8">
            <p className="max-w-xl font-body text-lg text-pretty text-purple-100/75">
              Six questions, instant results, and an option to have Growth Studio follow up. Validating an idea instead?
              Our partner matcher connects you with people who can test it with real customers.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
              <Cta href={MATCH}>Start the funding match</Cta>
              <Cta href={PARTNERS} variant="line">
                Find validation partners
              </Cta>
              <EmailLine>Questions? Contact us at</EmailLine>
            </div>
          </Reveal>
        </div>
      </Band>
    </main>
  );
}
