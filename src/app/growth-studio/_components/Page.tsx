import type { ReactNode } from "react";
import Nav from "./Nav";
import Footer, { type FooterCta } from "./Footer";

/** Every Growth Studio page: the bar, the content pulled up under it, the footer. */
export function Page({
  current,
  lightHero,
  contactHref,
  cta,
  children,
}: {
  current?: string;
  /** The page opens on a light background. */
  lightHero?: boolean;
  contactHref?: string;
  cta?: FooterCta;
  children: ReactNode;
}) {
  return (
    <>
      <Nav current={current} lightHero={lightHero} contactHref={contactHref} />
      <main className="relative -mt-20">{children}</main>
      <Footer cta={cta} />
    </>
  );
}
