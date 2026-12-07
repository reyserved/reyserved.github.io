import WalkthroughSection from "../../components/WalkthroughSection";

export const metadata = {
  title: "Walkthroughs — Reymart",
  description:
    "Four internal training screen walkthroughs covering WordPress builds, schema debugging, Claude QA checks, and Google Business Profile publishing.",
};

export default function WalkthroughsPage() {
  return (
    <div className="walkthroughs-page">
      <WalkthroughSection />
    </div>
  );
}
