"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { EMAIL } from "./links";

/** Clockwise from the top. `left` and `top` place the label, in percent of the box. */
const FACETS = [
  {
    label: "Industry, Market & Competitor Analysis",
    desc: "Identify market trends, competitors, and whitespace opportunities to help inform your positioning and investor narrative. (Required internally for our consultants to build context).",
    left: 50,
    top: 9,
  },
  {
    label: "Fundraising & Capital Strategy",
    desc: "Investor-meeting prep, mock pitch sessions, and valuation alignment.",
    left: 82,
    top: 19,
  },
  {
    label: "CRM & Investor Pipeline",
    desc: "Build a custom investor pipeline with structured CRM tracking, VC/angel sourcing, segmentation by stage, and outreach prioritization.",
    left: 94,
    top: 50,
  },
  {
    label: "Go-to-Market Strategy",
    desc: "Support in refining your customer targeting, messaging, acquisition channels, and go-to-market motion. Output includes GTM summary and investor-facing slide support.",
    left: 82,
    top: 81,
  },
  {
    label: "Pitch Deck Development",
    desc: "Refine or rebuild your investor deck to strengthen clarity, storytelling, and traction framing. Includes visual/structure edits, content feedback, and optional mock pitch session.",
    left: 50,
    top: 91,
  },
  {
    label: "Beta Tester Database and Interview Strategy",
    desc: "Source early users, define ideal testers, and create outreach and interview materials. Option to synthesize user insights for product feedback or pitch refinement.",
    left: 18,
    top: 81,
  },
  {
    label: "AI Adoption",
    desc: "Identify where AI can accelerate your product and operations, research & recommend relevant AI tools, build basic automations suited to your business context.",
    left: 6,
    top: 50,
  },
  {
    label: "Resource Access",
    desc: "Co-working, incubators, mentors, legal/government programs & the McGill Ventures ecosystem.",
    left: 18,
    top: 19,
  },
];

const CENTRE = 280;
const REST = 96;
const REACH = 150;
/** Radius of the picked corner's dot. */
const DOT = 8;
const RINGS = [42, 84, 126, 168];

function corner(i: number, r: number) {
  const angle = ((i * 45 - 90) * Math.PI) / 180;
  return [CENTRE + r * Math.cos(angle), CENTRE + r * Math.sin(angle)] as const;
}

const outline = (radii: number[]) =>
  radii.map((r, i) => corner(i, r).map((v) => v.toFixed(1)).join(",")).join(" ");

const ring = (r: number) => outline(FACETS.map(() => r));

/** How far corner `i` can pull out before its dot would touch its label. */
function reach(i: number, svg: SVGSVGElement, label: HTMLElement) {
  const box = svg.getBoundingClientRect();
  if (!box.width) return REACH;
  const scaleX = box.width / (CENTRE * 2);
  const scaleY = box.height / (CENTRE * 2);
  const { left, right, top, bottom } = label.getBoundingClientRect();
  const clear = DOT * Math.max(scaleX, scaleY) + 5;
  let r = REACH;
  for (; r > REST; r -= 2) {
    const [cx, cy] = corner(i, r);
    const x = box.left + cx * scaleX;
    const y = box.top + cy * scaleY;
    if (x + clear < left || x - clear > right || y + clear < top || y - clear > bottom) break;
  }
  return r;
}

/** The eight services as a chart: picking one pulls its corner out and explains it. */
export function Facets() {
  const [active, setActive] = useState<number | null>(null);
  const chart = useRef<SVGSVGElement>(null);
  const labels = useRef<(HTMLButtonElement | null)[]>([]);
  const shape = useRef<SVGPolygonElement>(null);
  const dots = useRef<(SVGCircleElement | null)[]>([]);
  const radii = useRef(FACETS.map(() => REST));
  const block = useRef<HTMLDivElement>(null);
  // Set by the first click, so crossing other labels on the way to the text can't swap it.
  const picked = useRef(false);

  // Eases the corners toward the active facet, then stops. Runs again if the chart resizes.
  useEffect(() => {
    const svg = chart.current;
    if (!svg) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let pull = REACH;
    const step = () => {
      let moving = false;
      radii.current = radii.current.map((r, i) => {
        const target = i === active ? pull : REST;
        if (still || Math.abs(target - r) < 0.4) return target;
        moving = true;
        return r + (target - r) * 0.16;
      });
      shape.current?.setAttribute("points", outline(radii.current));
      radii.current.forEach((r, i) => {
        const [x, y] = corner(i, r);
        dots.current[i]?.setAttribute("cx", x.toFixed(1));
        dots.current[i]?.setAttribute("cy", y.toFixed(1));
      });
      if (moving) frame = requestAnimationFrame(step);
    };
    const observer = new ResizeObserver(() => {
      const label = active === null ? null : labels.current[active];
      if (active !== null && label) pull = reach(active, svg, label);
      cancelAnimationFrame(frame);
      step();
    });
    observer.observe(svg);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [active]);

  // Tapping a facet brings the chart and its description on screen together.
  function pick(i: number) {
    picked.current = true;
    setActive(i);
    // No `behavior`: the stylesheet's smooth scrolling already respects reduced motion.
    block.current?.scrollIntoView({ block: "nearest" });
  }

  const facet = active === null ? null : FACETS[active];

  return (
    <div>
      {/* Side by side from 640px, stacked on phones. Either way the chart is sized
          from the screen height, so the description never drops out of view. Short
          screens (small phones, phones on their side) get a flatter chart. Where the
          labels can't fit around it (large text, 320px screens) they become a list.
          On phones it stops short of the 32rem step, whose wide labels need side room. */}
      <div
        ref={block}
        className="grid scroll-mt-3 scroll-mb-3 items-center gap-x-8 gap-y-3 sm:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-x-20"
      >
        <div className="@container mx-auto w-full max-w-[clamp(18.75rem,100svh-17.5rem,31.5rem)] sm:max-w-[min(36rem,max(20rem,100svh-8rem))] max-sm:[@media(max-height:640px)]:max-w-[clamp(18.75rem,(100svh-17rem)*4/3,31.5rem)]">
          <div className="relative aspect-square [@media(max-height:500px)]:aspect-[5/4] max-sm:[@media(max-height:640px)]:aspect-[4/3] @max-[18rem]:grid @max-[18rem]:aspect-auto! @max-[18rem]:grid-cols-[repeat(auto-fit,minmax(min(100%,8rem),1fr))] @max-[18rem]:gap-2">
            <svg ref={chart} aria-hidden viewBox="0 0 560 560" preserveAspectRatio="none" className="size-full overflow-visible @max-[18rem]:hidden">
              <defs>
                <radialGradient id="facet-glow">
                  <stop offset="0" stopColor={facet ? "#f3f13a" : "#3a1fb0"} stopOpacity={facet ? "0.75" : "0.3"} />
                  <stop offset="1" stopColor={facet ? "#f3f13a" : "#3a1fb0"} stopOpacity={facet ? "0.35" : "0.1"} />
                </radialGradient>
              </defs>
              {RINGS.map((r) => (
                <polygon key={r} points={ring(r)} fill="none" stroke="#241454" strokeOpacity="0.18" />
              ))}
              {FACETS.map((_, i) => {
                const [x, y] = corner(i, RINGS[3]);
                // Rounded, or the server and the browser print different last digits.
                return <line key={i} x1={CENTRE} y1={CENTRE} x2={x.toFixed(1)} y2={y.toFixed(1)} stroke="#241454" strokeOpacity="0.18" />;
              })}
              <polygon ref={shape} points={ring(REST)} fill="url(#facet-glow)" stroke="#3a1fb0" strokeWidth="2.5" strokeLinejoin="round" />
              {FACETS.map((f, i) => {
                const [x, y] = corner(i, REST);
                return (
                  <circle
                    key={f.label}
                    ref={(el) => {
                      dots.current[i] = el;
                    }}
                    cx={x.toFixed(1)}
                    cy={y.toFixed(1)}
                    r={i === active ? DOT : 5}
                    fill="#3a1fb0"
                  />
                );
              })}
            </svg>
            {FACETS.map((f, i) => (
              <button
                key={f.label}
                ref={(el) => {
                  labels.current[i] = el;
                }}
                type="button"
                aria-pressed={i === active}
                onPointerEnter={(e) => e.pointerType === "mouse" && !picked.current && setActive(i)}
                onClick={() => pick(i)}
                style={{ left: `${f.left}%`, top: `${f.top}%` }}
                className={cn(
                  "absolute w-[5.75rem] -translate-1/2 rounded-lg border-[1.5px] px-1.5 py-2 font-heading text-[0.6875rem] leading-tight font-semibold transition-[background-color,border-color,color,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-700 @md:w-28 @md:text-xs @lg:w-36 @lg:rounded-xl @lg:px-3 @lg:py-3 @lg:text-sm",
                  // On a small chart the two side labels sit at the edge, and narrower, to leave room for the dot.
                  f.left > 90 && "@max-lg:left-full! @max-lg:w-18 @max-lg:-translate-x-full",
                  f.left < 10 && "@max-lg:left-0! @max-lg:w-18 @max-lg:translate-x-0",
                  "@max-[18rem]:static @max-[18rem]:w-auto @max-[18rem]:translate-none!",
                  i === active
                    ? "border-purple-700 bg-purple-300 text-purple-700"
                    : "border-purple-950/25 bg-white text-purple-950 hover:border-purple-700",
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div aria-live="polite" className="min-h-[11rem] max-sm:[@media(max-height:640px)]:min-h-[9.5rem] sm:min-h-0">
          <h3 className="font-display text-xl leading-tight text-balance text-purple-700 max-sm:[@media(max-height:640px)]:text-lg sm:text-2xl lg:text-4xl">
            {facet?.label ?? "Tap or hover a facet to learn more"}
          </h3>
          <p className="mt-2 max-w-md font-body text-[0.9375rem] leading-normal text-purple-950/85 max-sm:[@media(max-height:640px)]:mt-1 max-sm:[@media(max-height:640px)]:text-sm max-sm:[@media(max-height:640px)]:leading-snug sm:mt-3 lg:mt-4 lg:text-lg">
            {facet?.desc ?? "A customizable menu of support options to help you build traction and investor readiness."}
          </p>
        </div>
      </div>

      <p className="mt-8 border-t border-purple-950/15 pt-5 font-body text-purple-950/70 lg:mt-12">
        This is just a starting point! Don&apos;t see what you need here? Reach out to us directly at{" "}
        <a href={`mailto:${EMAIL}`} className="font-semibold wrap-anywhere text-purple-700 underline underline-offset-4">
          {EMAIL}
        </a>
      </p>
    </div>
  );
}
