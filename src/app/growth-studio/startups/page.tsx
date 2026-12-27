import type { Metadata } from "next";
import { Reveal, SplitText } from "@/components/motion";
import { Cta } from "@/components/programs/Cta";
import { Band } from "../_components/Band";
import { EmailLine } from "../_components/EmailLine";
import { Facets } from "../_components/Facets";
import { Hero } from "../_components/Hero";
import { Page } from "../_components/Page";
import { Testimonials } from "../_components/Testimonials";
import { STARTUP_FORM } from "../_components/links";

export const metadata: Metadata = {
  title: "For Founders — Growth Studio",
  description: "Let's get you investor-ready. Growth Studio pairs you with a dedicated team of trained student consultants for a free four-week engagement — strategy, fundraising support, and hands-on execution tailored to your stage.",
  openGraph: {
    title: "For Founders — Growth Studio",
    description: "Let's get you investor-ready. Growth Studio pairs you with a dedicated team of trained student consultants for a free four-week engagement — strategy, fundraising support, and hands-on execution tailored to your stage.",
    type: "website",
    url: "https://www.mcgillvc.ca/growth-studio/startups",
    images: "/growth-studio/logo-wordmark.webp",
  },
};

const REASONS = [
  {
    title: "Startup-only focus",
    body: "We work exclusively with pre-seed and seed-stage founders. Many of our consultants have advised or worked within early-stage startups themselves.",
  },
  {
    title: "Free for founders",
    body: "No consulting fees. Our support is fully backed by McGill Ventures, so founders get the work without the invoice.",
  },
  {
    title: "Hands-on execution",
    body: "Our consultants populate your investor CRM with live target lists, draft and send outreach, and sit in on pitch practice to give live feedback.",
  },
];

export default function StartupsPage() {
  return (
    <Page
      current="/growth-studio/startups"
      cta={{
        id: "s-apply",
        title: "Let's build your next phase.",
        body: "We take on startups on a rolling basis, so apply any time. Every founder journey is unique, and the team at Growth Studio aims to tailor our work to maximize impact on each startup we partner with. We'd love to connect to explore how we can best support you based on your current stage and goals.",
        actions: (
          <>
            <Cta href={STARTUP_FORM}>Fill out our startup intake form</Cta>
            <EmailLine>Or contact us directly at</EmailLine>
          </>
        ),
      }}
    >
      <Hero
        title="Let's get you investor-ready."
        lede="Growth Studio pairs you with a dedicated team of trained student consultants for a free four-week engagement. Strategy, fundraising support, and hands-on execution tailored to your stage."
      >
        <Cta href={STARTUP_FORM}>Fill out our startup intake form</Cta>
        <a href="#s-why" className="py-1 font-heading text-lg underline decoration-white/35 decoration-1 underline-offset-[0.4em] transition-colors hover:decoration-white">
          Why Growth Studio
        </a>
      </Hero>

      <Band id="s-why" tone="lavender">
        <div className="grid gap-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="section-heading">
              <SplitText text="Built around early-stage founders, top to bottom." />
            </h2>
            <Reveal as="p" delay={200} className="mt-6 max-w-lg font-body text-lg text-pretty text-purple-900/75">
              Growth Studio exists because the need for strategic support often comes before startups can pay for it, a
              gap McGill Ventures built this program to close. We start every engagement by defining a SMART goal
              together, based on your specific stage and constraints, and every deliverable is built to be usable within
              the week.
            </Reveal>
          </div>
          <ul className="border-b border-purple-950/15">
            {REASONS.map(({ title, body }, i) => (
              <Reveal as="li" key={title} delay={i * 120} className="border-t border-purple-950/15 py-8 md:py-10">
                <h3 className="font-display text-3xl leading-tight md:text-4xl">{title}</h3>
                <p className="mt-3 max-w-lg font-body text-lg text-purple-900/75">{body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </Band>

      <Band id="how-founders">
        <h2 className="section-heading max-w-4xl">
          <SplitText text="Eight ways we get founders investor-ready." />
        </h2>
        <Reveal delay={150} className="mt-16 lg:mt-20">
          <Facets />
        </Reveal>
      </Band>

      <Band id="s-voices" tone="purple" stars>
        <h2 className="section-heading max-w-4xl">
          <SplitText text="Growth Studio supports founders across industries." />
        </h2>
        <div className="mt-14 lg:mt-16">
          <Testimonials />
        </div>
      </Band>
    </Page>
  );
}
