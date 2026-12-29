import type { ReactNode } from "react";
import { Starfield } from "@/components/motion";
import { cn } from "@/lib/utils";

const TONE = {
  white: "bg-white text-purple-950",
  lavender: "bg-purple-50 text-purple-950",
  yellow: "gs-yellow",
  purple: "bg-grain bg-purple-700 text-white",
};

type Props = {
  children: ReactNode;
  id?: string;
  tone?: keyof typeof TONE;
  stars?: boolean;
  className?: string;
};

/** Full-width section on the main site's column. The background sits on the
 *  section itself because the nav reads it to pick light or dark. */
export function Band({ children, id, tone = "white", stars = false, className }: Props) {
  return (
    <section id={id} className={cn("relative overflow-clip px-6 py-24 md:px-12 lg:px-24 lg:py-32", TONE[tone], className)}>
      {tone === "purple" && (
        <>
          <div aria-hidden className="animate-orb pointer-events-none absolute -top-40 right-0 size-[34rem] rounded-full bg-purple-500/40 blur-3xl" />
          <div aria-hidden className="animate-orb pointer-events-none absolute -bottom-56 -left-40 size-[38rem] rounded-full bg-purple-950/45 blur-3xl [animation-delay:-11s] [animation-duration:22s]" />
        </>
      )}
      {stars && (
        <Starfield count={110} comets={false} className="[mask-image:radial-gradient(120%_90%_at_20%_35%,#000_35%,transparent_75%)]" />
      )}
      <div className="relative z-10 mx-auto w-full max-w-7xl">{children}</div>
    </section>
  );
}
