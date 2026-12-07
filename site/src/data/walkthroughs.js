export const WALKTHROUGHS = [
  {
    id: "ai-supporting-content",
    kicker: "AEO / GEO publishing & schema QA",
    title: "Publishing AI-supporting blogs and fixing plugin schema conflicts",
    summary:
      "How I publish answer-first blogs in WordPress, catch Yoast and JSON-LD schema conflicts with Claude QA skills, and submit clean URLs to GSC.",
    duration: "19:41",
    durationSeconds: 1181,
    tools: "WP \u00b7 Yoast \u00b7 Claude",
    toolsFull:
      "WordPress \u00b7 Yoast SEO \u00b7 Claude skills \u00b7 Google Rich Results Test \u00b7 Google Search Console",
    capability: "AEO & Schema QA",
    poster: "/walkthroughs/ai-supporting-content-poster.webp",
    previewSrc: "/walkthroughs/ai-supporting-content-preview.mp4",
    fullSrc: "https://pub-186ba86760e94650861e1499bc14456a.r2.dev/walkthroughs/r2-uploads/ai-supporting-content.mp4",
    alt: "WordPress editor showing an answer-first blog post about a legal service, with a Claude QA review panel open beside it.",
    chapters: [
      { at: 0, label: "Answer-first draft and source links" },
      { at: 270, label: "Publish and archive checks" },
      { at: 495, label: "Claude QA skills run" },
      { at: 765, label: "Yoast and JSON-LD cleanup" },
      { at: 1020, label: "Rich Results test and GSC submission" },
    ],
    shows: [
      "Explains modern AEO and GEO fundamentals clearly enough to train other SEOs, including why AI citations are a goal, not a guaranteed format.",
      "Checks external reference formatting, blog archive featured images, metadata, and client disclaimer preferences before publishing.",
      "Diagnoses and resolves real CMS schema conflicts between Yoast and custom JSON-LD instead of shipping duplicate markup.",
    ],
  },
  {
    id: "build-page-draft",
    kicker: "CMS page build & on-page SEO",
    title: "Building a child service page in Elementor and Rank Math",
    summary:
      "Building a child service page from a parent template in Elementor, importing custom JSON-LD in Rank Math, optimizing AVIF images, and verifying 200 status links.",
    duration: "12:22",
    durationSeconds: 742,
    tools: "Elementor \u00b7 Rank Math",
    toolsFull: "WordPress \u00b7 Elementor \u00b7 Rank Math \u00b7 Claude \u00b7 ChatGPT \u00b7 AVIF / WebP conversion",
    capability: "CMS Page Build",
    poster: "/walkthroughs/build-page-draft-poster.webp",
    previewSrc: "/walkthroughs/build-page-draft-preview.mp4",
    fullSrc: "https://pub-186ba86760e94650861e1499bc14456a.r2.dev/walkthroughs/r2-uploads/build-page-draft.mp4",
    alt: "Elementor editor building a legal service page with headings, calls to action, and a frequently asked questions block.",
    chapters: [
      { at: 0, label: "Duplicate the parent template" },
      { at: 135, label: "Elementor page build" },
      { at: 270, label: "FAQ block and CTAs" },
      { at: 450, label: "Schema cleanup and page settings" },
      { at: 530, label: "AVIF and image SEO" },
      { at: 660, label: "Link checks and final pass" },
    ],
    shows: [
      "Hands-on CMS execution from blank draft to client-ready preview, not just handing off a Google Doc brief.",
      "Practical technical SEO habits during page builds: parent-child URL structure, Rank Math custom schema import, AVIF and WebP image compression, and 200 status link checks.",
      "Clean HTML cleanup inside Elementor so superscript citations and reference blocks render properly on the front end.",
    ],
  },
  {
    id: "qa-and-publish",
    kicker: "Live QA & internal linking",
    title: "Running live page QA, overriding AI false positives, and updating parent hubs",
    summary:
      "Side-by-side CMS QA in Spectra, running Claude QA skills while overriding an AI false positive, validating schema, and cross-linking from the parent hub.",
    duration: "10:21",
    durationSeconds: 621,
    tools: "Spectra \u00b7 Claude QA",
    toolsFull:
      "WordPress \u00b7 Spectra \u00b7 Claude skills \u00b7 Google Rich Results Test \u00b7 Google Search Console",
    capability: "Live QA & Hubs",
    poster: "/walkthroughs/qa-and-publish-poster.webp",
    previewSrc: "/walkthroughs/qa-and-publish-preview.mp4",
    fullSrc: "https://pub-186ba86760e94650861e1499bc14456a.r2.dev/walkthroughs/r2-uploads/qa-and-publish.mp4",
    alt: "Split view of a WordPress page draft next to the approved copy document during pre-publish QA.",
    chapters: [
      { at: 0, label: "Side-by-side draft QA" },
      { at: 225, label: "Claude skills QA review" },
      { at: 450, label: "Handling a false positive" },
      { at: 495, label: "Publish the page" },
      { at: 585, label: "Published page and hub link" },
    ],
    shows: [
      "Comfortable jumping into unfamiliar WordPress builders such as Spectra while keeping strict pre-publish QA discipline.",
      "Critical review of AI output: catching where automated checks help and knowing when to override them based on client and director feedback.",
      "Closing the loop on site architecture by adding parent-to-child cross-links right after publishing without over-saturating anchor text.",
    ],
  },
  {
    id: "gbp-calendar",
    kicker: "Local SEO & AI content operations",
    title: "Building a verified GBP content calendar and publishing live local posts",
    summary:
      "Building a multi-quarter GBP content calendar in Claude and Google Sheets, running a second-session legal source audit, and publishing compliant local posts.",
    duration: "13:13",
    durationSeconds: 793,
    tools: "Claude \u00b7 Sheets \u00b7 GBP",
    toolsFull:
      "Claude \u00b7 ChatGPT \u00b7 Google Sheets \u00b7 Google Drive \u00b7 Google Business Profile Manager",
    capability: "Local SEO / GBP",
    poster: "/walkthroughs/gbp-calendar-poster.webp",
    previewSrc: "/walkthroughs/gbp-calendar-preview.mp4",
    fullSrc: "https://pub-186ba86760e94650861e1499bc14456a.r2.dev/walkthroughs/r2-uploads/gbp-post-calendar.mp4",
    alt: "Google Sheets calendar of Google Business Profile posts with topic rows, target keywords, and status columns.",
    chapters: [
      { at: 0, label: "Calendar planning in Claude" },
      { at: 90, label: "Building the Sheets workbook" },
      { at: 270, label: "Independent source audit" },
      { at: 450, label: "Workbook and assets in Drive" },
      { at: 585, label: "Generating the post image" },
      { at: 675, label: "Publishing in GBP Manager" },
    ],
    shows: [
      "End-to-end AI content operations backed by multi-tab calendars, reference templates, and independent source-checking sessions.",
      "Ability to plan ahead for new or staging sites by mapping upcoming practice area URLs into a phased posting schedule.",
      "Strict adherence to Google Business Profile content guidelines and clean client asset handoff in Drive and Sheets.",
    ],
  },
];

export function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.floor(totalSeconds % 60);
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}
