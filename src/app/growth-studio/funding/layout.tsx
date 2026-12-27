import Nav from "../_components/Nav";
import Footer from "../_components/Footer";
import { EMAIL } from "../_components/links";
import FundingDisclaimer from "./_components/FundingDisclaimer";

/**
 * Wraps every funding-tool page (landing, matcher, partner matcher, admin) in
 * the Growth Studio nav and footer so the tool reads as part of the site.
 */
export default function FundingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Nav current="/growth-studio/funding" contactHref={`mailto:${EMAIL}`} />
      {children}
      <FundingDisclaimer />
      <Footer />
    </>
  );
}
