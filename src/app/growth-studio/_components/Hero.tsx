import type { ReactNode } from "react";
import Image from "next/image";
import { Reveal, SplitText, Starfield } from "@/components/motion";
import { at2x } from "@/lib/photoSizes";
import { cn } from "@/lib/utils";

type Props = {
  title: string;
  lede: string;
  /** Full-bleed photo behind the words. Without one the hero is a starfield. */
  photo?: { src: string; alt: string; position?: string };
  /** Leaves the next section in view, for a page people open to see that. */
  short?: boolean;
  children?: ReactNode;
};

/** Pulled up under the transparent header by the page's `-mt-20`. */
export function Hero({ title, lede, photo, short = false, children }: Props) {
  return (
    <section
      className={cn(
        "relative isolate flex items-end overflow-clip bg-black px-6 pt-32 pb-16 text-white md:px-12 lg:px-24",
        short ? "pt-40 lg:pt-52" : "min-h-svh lg:pb-24",
      )}
    >
      {photo ? (
        <>
          <div className="hero-push absolute inset-0 -z-10">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              priority
              sizes={at2x("(max-aspect-ratio: 3/2) 150vh, 100vw")}
              className="object-cover"
              style={{ objectPosition: photo.position }}
            />
          </div>
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/65 to-black/25 max-md:via-black/80 max-md:to-black/40" />
        </>
      ) : (
        <>
          <div aria-hidden className="animate-orb pointer-events-none absolute -top-48 -left-48 size-[36rem] rounded-full bg-purple-700/80 blur-3xl" />
          <div aria-hidden className="animate-orb pointer-events-none absolute -right-24 -bottom-40 size-[32rem] rounded-full bg-purple-600/45 blur-3xl [animation-delay:-8s]" />
          <Starfield className="[mask-image:linear-gradient(to_bottom,#000_60%,transparent)]" />
        </>
      )}
      <div className="relative mx-auto w-full max-w-7xl">
        <h1 className="max-w-[14em] font-display text-[clamp(min(2.75rem,14vw),6.8vw,6.25rem)] leading-[0.98] text-balance">
          <SplitText text={title} trigger="load" delay={150} />
        </h1>
        <Reveal as="p" trigger="load" delay={450} className="mt-6 max-w-2xl font-body text-lg text-pretty text-white/80 md:text-xl">
          {lede}
        </Reveal>
        {children && (
          <Reveal trigger="load" delay={600} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
            {children}
          </Reveal>
        )}
      </div>
    </section>
  );
}
