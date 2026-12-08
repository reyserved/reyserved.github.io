import WalkthroughSection from "../../components/WalkthroughSection";

const WALKTHROUGHS_DESCRIPTION = "Four internal training screen walkthroughs: Elementor and Spectra page builds, Yoast and Rank Math schema fixes, Claude QA checks, and GBP publishing.";

export const metadata = {
  title: "Walkthroughs",
  description: WALKTHROUGHS_DESCRIPTION,
  openGraph: {
    title: "SEO and CMS walkthroughs",
    description: WALKTHROUGHS_DESCRIPTION,
    type: "website",
    siteName: "Reymart Sarigumba",
  },
  twitter: { card: "summary", title: "SEO and CMS walkthroughs", description: WALKTHROUGHS_DESCRIPTION },
};

export default function WalkthroughsPage() {
  return (
    <div className="walkthroughs-page">
      <WalkthroughSection />
    </div>
  );
}
