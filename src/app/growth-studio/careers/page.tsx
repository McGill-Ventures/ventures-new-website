import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { Reveal, SplitText } from "@/components/motion";
import { Cta } from "@/components/programs/Cta";
import { cn } from "@/lib/utils";
import { Band } from "../_components/Band";
import { EmailLine } from "../_components/EmailLine";
import { Hero } from "../_components/Hero";
import { Page } from "../_components/Page";
import { CONSULTANT_INTEREST_FORM } from "../_components/links";

export const metadata: Metadata = {
  title: "Careers — Growth Studio",
  description: "Do real venture work as a student. Join Growth Studio as a consultant and ship strategy, fundraising, and go-to-market work for real early-stage startups.",
  openGraph: {
    title: "Careers — Growth Studio",
    description: "Do real venture work as a student. Join Growth Studio as a consultant and ship strategy, fundraising, and go-to-market work for real early-stage startups.",
    type: "website",
    url: "https://www.mcgillvc.ca/growth-studio/careers",
    images: "/growth-studio/logo-wordmark.webp",
  },
};

const ROLES = [
  {
    note: "Role we recruit for",
    title: "As a junior consultant",
    points: [
      "Work a startup's mandate directly, alongside your team",
      "Bring your own ideas and take agency from day one",
      "Give and take honest peer feedback",
      "Attend in-person work sessions, client presentations, and workshops",
    ],
  },
  {
    note: "Progression opportunity",
    title: "As a senior consultant",
    points: [
      "Scout and help select the startups we take on",
      "Become a founder's main point of contact for the mandate",
      "Set the weekly cadence and keep the mandate on track",
      "Mentor junior consultants and delegate the work",
    ],
  },
];

const TIMELINE = [
  {
    when: "Summer 2026",
    title: "Scouting & discovery",
    body: "Startups are scouted. Consultants work asynchronously to structure the program and develop tools for founders.",
  },
  {
    when: "Fall 2026",
    title: "First mandate",
    body: "Startups are selected, and the first mandate kicks off.",
  },
  {
    when: "Winter 2027",
    title: "Recruitment & further mandates",
    body: "New consultants are recruited and onboarded. Two more mandates run alongside professional development opportunities.",
  },
];

export default function CareersPage() {
  return (
    <Page
      current="/growth-studio/careers"
      cta={{
        id: "c-apply",
        title: "Ready to build with us?",
        body: "Consultant applications are closed for now. We bring on a new cohort of consultants each winter. Fill out our interest form and tell us who you are and why you want to work with founders.",
        actions: (
          <>
            <Cta href={CONSULTANT_INTEREST_FORM}>Fill out our interest form</Cta>
            <EmailLine>Questions? Reach us directly at</EmailLine>
          </>
        ),
      }}
    >
      <Hero
        title="Do real venture work as a student."
        lede="Growth Studio consultants ship fundraising, GTM, and market work for founders. If you want hands-on startup experience before you graduate, this is where you get it."
        photo={{
          src: "/events/clipxhealthtech_2026/clipxhealthtech_2026_03.jpg",
          alt: "Students in conversation at a McGill Ventures event",
          position: "50% 35%",
        }}
      >
        <Cta href={CONSULTANT_INTEREST_FORM}>Fill out our interest form</Cta>
        <a href="#c-what" className="py-1 font-heading text-lg underline decoration-white/35 decoration-1 underline-offset-[0.4em] transition-colors hover:decoration-white">
          What you&apos;ll do
        </a>
      </Hero>

      <Band id="c-why" tone="purple" stars className="lg:py-40">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-6">
          <h2 className="section-heading lg:col-span-5">
            <SplitText text="You own the work, start to finish." />
          </h2>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="scroll-fill-track text-[clamp(1.5rem,2.5vw,2.375rem)] leading-[1.2] font-medium tracking-[-0.02em] text-pretty">
              <span className="scroll-fill">
                Have the chance to present your work directly to founders. Work with a tight knit, motivated team. Get
                involved in the startup ecosystem as a student.
              </span>
            </p>
            <Reveal as="p" delay={150} className="mt-10 border-t border-white/15 pt-5 font-body text-lg text-purple-100/75">
              We&apos;re looking for a team with a diverse array of academic backgrounds and experiences. What matters
              most is that you <strong className="font-semibold text-white">take agency and follow through.</strong>
            </Reveal>
          </div>
        </div>
      </Band>

      <Band id="c-gain" tone="lavender">
        <h2 className="section-heading max-w-4xl">
          <SplitText text="Start as a consultant, grow to lead your own team." />
        </h2>
        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:mt-16 lg:gap-8">
          {ROLES.map(({ note, title, points }, i) => {
            const senior = i === 1;
            return (
              <Reveal
                as="li"
                key={title}
                delay={i * 120}
                className={cn(
                  "rounded-2xl p-7 md:p-10",
                  senior ? "bg-purple-950 text-white" : "bg-white ring-1 ring-purple-950/5",
                )}
              >
                <p className={cn("font-heading", senior ? "text-purple-300" : "text-purple-700")}>{note}</p>
                <h3 className="mt-2 font-display text-3xl leading-tight md:text-4xl">{title}</h3>
                <ul className="mt-8">
                  {points.map((point) => (
                    <li
                      key={point}
                      className={cn(
                        "border-t py-4 font-body text-lg leading-snug",
                        senior ? "border-white/15 text-white/85" : "border-purple-950/10 text-purple-900/85",
                      )}
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </ul>
      </Band>

      <Band id="c-what">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-baseline-last">
          <h2 className="section-heading lg:col-span-6">
            <SplitText text="How the program runs." />
          </h2>
          <Reveal as="p" delay={200} className="font-body text-lg text-pretty text-purple-950/80 lg:col-span-5 lg:col-start-8">
            We recruit from the McGill Ventures Analyst Program and beyond, then run two to three startup mandates a
            year. We do background work online and collaborate in-person for brainstorming, peer feedback, and
            presentation refinement.
          </Reveal>
        </div>
        <ol className="mt-14 grid gap-x-6 gap-y-10 md:grid-cols-3 lg:mt-20">
          {TIMELINE.map(({ when, title, body }, i) => (
            <Reveal as="li" key={when} delay={i * 100} className="border-t border-purple-950/15 pt-4">
              <p className="flex items-center justify-between font-heading text-purple-700">
                {when}
                {i < TIMELINE.length - 1 && <ArrowRight aria-hidden className="hidden size-4 text-purple-950/30 md:block" />}
              </p>
              <h3 className="mt-8 font-heading text-xl">{title}</h3>
              <p className="mt-2 max-w-sm font-body text-purple-950/80">{body}</p>
            </Reveal>
          ))}
        </ol>

        <div id="c-fit" className="mt-28 grid gap-x-6 gap-y-10 lg:mt-40 lg:grid-cols-12">
          <Reveal as="h2" className="font-heading text-lg lg:col-span-3 lg:border-t lg:border-purple-950/15 lg:pt-4">
            What we look for
          </Reveal>
          <Reveal delay={100} className="border-t border-purple-950/15 pt-5 lg:col-span-5">
            <h3 className="font-display text-3xl leading-tight md:text-4xl">Dedication &amp; Adaptability</h3>
            <p className="mt-4 font-body text-lg text-purple-950/80">
              We recruit for agency and follow-through, and a real interest in startups no matter the industry. Any
              faculty, any year. If you take ownership of your work and can communicate your conviction, you&apos;ll fit
              here.
            </p>
          </Reveal>
          <Reveal delay={200} className="border-t border-purple-950/15 pt-5 lg:col-span-4">
            <h3 className="font-heading text-lg text-purple-950/65">The commitment</h3>
            <p className="mt-3 font-display text-[clamp(min(3rem,15vw),5vw,4.5rem)] leading-none tracking-[-0.04em] whitespace-nowrap">
              ~10 hrs<span className="text-[0.45em] tracking-normal text-purple-700">/week</span>
            </p>
            <p className="mt-4 font-body text-lg text-purple-950/80">
              during the academic year, with weekly in-person sessions.
            </p>
          </Reveal>
        </div>
      </Band>
    </Page>
  );
}
