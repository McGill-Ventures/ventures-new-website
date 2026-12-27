import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion";
import { Cta } from "@/components/programs/Cta";
import { cn } from "@/lib/utils";
import { Band } from "../_components/Band";
import { Hero } from "../_components/Hero";
import { Page } from "../_components/Page";
import { EMAIL } from "../_components/links";

export const metadata: Metadata = {
  title: "Our Team — Growth Studio",
  description: "The people behind every engagement — the directors, consultants, and advisors who make up Growth Studio at McGill Ventures.",
  openGraph: {
    title: "Our Team — Growth Studio",
    description: "The people behind every engagement — the directors, consultants, and advisors who make up Growth Studio at McGill Ventures.",
    type: "website",
    url: "https://www.mcgillvc.ca/growth-studio/team",
    images: "/growth-studio/logo-wordmark.webp",
  },
};

type Member = {
  name: string;
  image: string;
  linkedin: string;
  studies: string;
  tool: string;
  affiliations: string[];
};

const GROUPS: { title: string; members: Member[] }[] = [
  {
    title: "Directors",
    members: [
      {
        name: "Emiko McLean",
        image: "/growth-studio/emiko-mclean-headshot.jpg",
        linkedin: "https://www.linkedin.com/in/emiko-mclean",
        studies: "2nd Year MSc, Surgical and Interventional Sciences",
        tool: "Granola",
        affiliations: ["Front Row Ventures"],
      },
      {
        name: "Anthony Melki",
        image: "/growth-studio/anthony-melki-headshot.jpg",
        linkedin: "https://www.linkedin.com/in/anthony-melki-947841252/",
        studies: "4th Year BEng, Mechanical Engineering",
        tool: "n8n",
        affiliations: ["ProductShop"],
      },
      {
        name: "Sophia Mahiout",
        image: "/growth-studio/sophia-mahiout-headshot.jpg",
        linkedin: "https://www.linkedin.com/in/sophia-mahiout-153785354/",
        studies: "1st Year, Doctor of Dental Medicine",
        tool: "read.ai",
        affiliations: ["180 Degrees Consulting"],
      },
    ],
  },
  {
    title: "Consultants",
    members: [
      {
        name: "Ronardy Abellard",
        image: "/growth-studio/ronardy-abellard-headshot.jpg",
        linkedin: "https://www.linkedin.com/in/ronardyabellard/",
        studies: "4th Year BEng, Materials Engineering",
        tool: "Claude",
        affiliations: ["McGill Innovation Fund"],
      },
      {
        name: "Joey Marsh",
        image: "/growth-studio/joey-marsh-headshot.jpg",
        linkedin: "https://www.linkedin.com/in/joeymarsh9/",
        studies: "2nd Year BCom, Finance",
        tool: "Claude Code",
        affiliations: ["Lunea Capital"],
      },
    ],
  },
  {
    title: "Partnerships & Outreach",
    members: [
      {
        name: "Max Hauser",
        image: "/headshots/team/max_hauser.jpg",
        linkedin: "https://www.linkedin.com/in/maxwvhauser",
        studies: "2nd Year BCom, Honours Economics",
        tool: "SalesQL",
        affiliations: ["Strategic Ventures LLC"],
      },
    ],
  },
  {
    title: "Advisors",
    members: [
      {
        name: "Gael González",
        image: "/growth-studio/gael-gonzalez-headshot.jpg",
        linkedin: "https://www.linkedin.com/in/gaelhgonzalez/",
        studies: "4th Year BCom, Strategic Management & Finance",
        tool: "Opennote",
        affiliations: ["Co-President (McGill Ventures)", "Front Row Ventures"],
      },
      {
        name: "Delfina Guan",
        image: "/growth-studio/delfina-guan-headshot.jpg",
        linkedin: "https://ca.linkedin.com/in/delfina-lian-guan",
        studies: "4th Year BCom, Finance, Accounting & Business Analytics",
        tool: "Gemini Notebook",
        affiliations: ["Internal Advisor", "PwC Canada"],
      },
    ],
  },
];

/** The main team page's portrait tile, with the studies and tool underneath.
 *  `tight` shrinks the text on phones, for three to a row. */
function MemberTile({ member, delay, tight }: { member: Member; delay: number; tight: boolean }) {
  const { name, image, linkedin, studies, tool, affiliations } = member;
  return (
    <Reveal as="li" delay={delay}>
      <a
        href={linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-400"
      >
        <span className="relative block aspect-[4/5] overflow-hidden bg-white/5">
          <Image
            src={image}
            alt=""
            fill
            sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 300px"
            className="object-cover transition-[scale,filter] duration-700 ease-out pointer-fine:grayscale group-hover:scale-[1.06] group-hover:grayscale-0 group-focus-visible:grayscale-0"
          />
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 via-35% to-transparent" />
          <span
            aria-hidden
            className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-full bg-black/70 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            <ArrowUpRight className="size-4" />
          </span>
          <span className={cn("absolute inset-x-0 bottom-0 p-3 text-white transition-transform duration-500 ease-out group-hover:-translate-y-1 md:p-4", tight && "max-sm:p-2")}>
            <span className={cn("block font-display text-lg leading-[1.05] text-balance md:text-2xl", tight && "max-sm:text-sm")}>{name}</span>
            <span className={cn("mt-1.5 block font-heading text-xs text-purple-300 md:text-sm", tight && "max-sm:mt-1 max-sm:text-[0.625rem] max-sm:leading-tight")}>
              {affiliations.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </span>
          </span>
        </span>
        <span className={cn("mt-4 block font-body text-sm leading-relaxed text-purple-950/85 md:text-base", tight && "max-sm:mt-3 max-sm:text-xs max-sm:leading-snug")}>
          <span className="block">{studies}</span>
          <span className="mt-1 block text-purple-950/65">Favourite productivity tool: {tool}</span>
        </span>
        <span className="sr-only">on LinkedIn (opens in a new tab)</span>
      </a>
    </Reveal>
  );
}

export default function TeamPage() {
  return (
    <Page
      current="/growth-studio/team"
      contactHref={`mailto:${EMAIL}`}
      cta={{
        title: "Want to join us?",
        body: "We're not recruiting right now, but we'd love to hear from students interested in making big impacts on early startups.",
        actions: <Cta href="/growth-studio/careers">Learn more here</Cta>,
      }}
    >
      <Hero
        short
        title="We bias towards execution."
        lede="Growth Studio's consultants are students passionate about startups and venture, trained through the McGill Ventures Analyst Program and shaped by experience building and investing. We're backed by experienced advisors from across our network."
      />

      <Band className="pt-10 lg:pt-16">
        <div className="flex flex-col gap-20 lg:gap-28">
          {GROUPS.map(({ title, members }) => {
            const trio = members.length === 3;
            return (
              <section key={title} id={title.toLowerCase().replace(/[^a-z]+/g, "-")} className="grid gap-8 border-t border-purple-950/15 pt-6 lg:grid-cols-12 lg:gap-x-6">
                <h2 className="font-display text-3xl leading-tight text-balance md:text-4xl lg:col-span-3">{title}</h2>
                <ul className={cn("grid gap-y-10 sm:grid-cols-3 sm:gap-x-4 md:gap-x-6 lg:col-span-9", trio ? "grid-cols-3 gap-x-2" : "grid-cols-2 gap-x-4")}>
                  {members.map((member, i) => (
                    <MemberTile key={member.name} member={member} delay={i * 80} tight={trio} />
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </Band>
    </Page>
  );
}
