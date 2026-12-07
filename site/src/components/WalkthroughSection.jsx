"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { WALKTHROUGHS } from "../data/walkthroughs";
import WalkthroughModal from "./WalkthroughModal";
import {
  PlayIcon,
  ClockIcon,
  CodeIcon,
  GridIcon,
  ShieldIcon,
  CalendarIcon,
  SparklesIcon,
  LayersIcon,
  BranchIcon,
  MapPinIcon,
  TerminalIcon,
  ScreenPlayIcon,
} from "./WalkthroughIcons";

let activePreviewVideo = null;

const SPEC_ICONS = {
  "ai-supporting-content": { tool: CodeIcon, discipline: SparklesIcon },
  "build-page-draft": { tool: GridIcon, discipline: LayersIcon },
  "qa-and-publish": { tool: ShieldIcon, discipline: BranchIcon },
  "gbp-calendar": { tool: CalendarIcon, discipline: MapPinIcon },
};

function canHoverPreview() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (navigator.connection && navigator.connection.saveData) return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

function WalkthroughCard({ item, onOpen }) {
  const cardRef = useRef(null);
  const videoRef = useRef(null);
  const hoverTimer = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [armed, setArmed] = useState(false);
  const [opened, setOpened] = useState(false);

  useLayoutEffect(() => {
    setArmed(true);
  }, []);

  useEffect(() => {
    const node = cardRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOpened(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setOpened(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.18 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      clearTimeout(hoverTimer.current);
      const video = videoRef.current;
      if (video && activePreviewVideo === video) activePreviewVideo = null;
    };
  }, []);

  useEffect(() => {
    const pauseMine = (event) => {
      const video = videoRef.current;
      if (!video) return;
      if (event && event.detail && event.detail.video === video) return;
      clearTimeout(hoverTimer.current);
      video.pause();
      setPlaying(false);
    };
    window.addEventListener("wt:pause-previews", pauseMine);
    return () => window.removeEventListener("wt:pause-previews", pauseMine);
  }, []);

  const handleEnter = () => {
    if (!canHoverPreview()) return;
    setHovering(true);
    setMounted(true);
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => {
      const video = videoRef.current;
      if (!video) return;
      if (activePreviewVideo && activePreviewVideo !== video) {
        activePreviewVideo.pause();
        try {
          activePreviewVideo.currentTime = 0;
        } catch {}
      }
      window.dispatchEvent(new CustomEvent("wt:pause-previews", { detail: { video } }));
      activePreviewVideo = video;
      video
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
    }, 260);
  };

  const handleLeave = () => {
    setHovering(false);
    clearTimeout(hoverTimer.current);
    const video = videoRef.current;
    if (video) {
      video.pause();
      setPlaying(false);
      if (activePreviewVideo === video) activePreviewVideo = null;
    }
  };

  const ToolIcon = SPEC_ICONS[item.id].tool;
  const DisciplineIcon = SPEC_ICONS[item.id].discipline;

  return (
    <div ref={cardRef} className="wt-card-shell">
      <article
        className={`wt-card${armed ? " wt-card--armed" : ""}${opened ? " is-open" : ""}`}
        onPointerEnter={handleEnter}
        onPointerLeave={handleLeave}
      >
        <button
          type="button"
          className={`wt-media${hovering ? " is-hovering" : ""}`}
          onClick={(event) => onOpen(item, event.currentTarget, "play_button")}
          aria-label={`Play walkthrough: ${item.title}`}
        >
          <img className="wt-media__poster" src={item.poster} alt={item.alt} loading="lazy" decoding="async" />
          {mounted ? (
            <video
              ref={videoRef}
              className={`wt-media__video${playing ? " is-playing" : ""}`}
              src={item.previewSrc}
              muted
              loop
              playsInline
              preload="auto"
              disablePictureInPicture
              aria-hidden="true"
              tabIndex={-1}
            />
          ) : null}
          <span className="wt-media__pill">{item.kicker}</span>
          <span className="wt-media__action" aria-hidden="true">
            <PlayIcon size={18} />
          </span>
          <span className="wt-media__preview" aria-hidden="true">
            <span className="wt-media__cue" />
            Previewing
          </span>
        </button>

        <div className="wt-card__body">
          <h3 className="wt-card__title">
            <button type="button" onClick={(event) => onOpen(item, event.currentTarget, "title")}>
              {item.title}
            </button>
          </h3>
          <p className="wt-card__summary">{item.summary}</p>
        </div>

        <ul className="wt-card__specs">
          <li>
            <span className="wt-spec__icon">
              <ClockIcon size={13} />
            </span>
            <span className="wt-spec__text">
              <span className="wt-spec__label">Runtime</span>
              <span className="wt-spec__value">{item.duration}</span>
            </span>
          </li>
          <li>
            <span className="wt-spec__icon">
              <ToolIcon size={13} />
            </span>
            <span className="wt-spec__text">
              <span className="wt-spec__label">Tools</span>
              <span className="wt-spec__value">{item.tools}</span>
            </span>
          </li>
          <li>
            <span className="wt-spec__icon">
              <DisciplineIcon size={13} />
            </span>
            <span className="wt-spec__text">
              <span className="wt-spec__label">Focus</span>
              <span className="wt-spec__value">{item.capability}</span>
            </span>
          </li>
        </ul>
      </article>
    </div>
  );
}

const PROOF_ITEMS = [
  {
    label: "Real tool fluency",
    detail: "Live execution in WordPress, Elementor, Spectra, Rank Math, Yoast, GSC, Rich Results Test, GBP, Claude, and ChatGPT.",
    tag: "Stack",
    icon: TerminalIcon,
  },
  {
    label: "Current AEO and GEO standards",
    detail: "Answer-first structure, primary-source citations, clean JSON-LD, and parent-child internal linking.",
    tag: "Standards",
    icon: SparklesIcon,
  },
  {
    label: "Human-first AI QA",
    detail: "Custom Claude skills speed up checks, while I verify sources and override AI false positives before anything goes live.",
    tag: "QA gate",
    icon: ShieldIcon,
  },
  {
    label: "Built to train teams",
    detail: "Recorded to walk SEOs and leads step by step through repeatable agency workflows.",
    tag: "Enablement",
    icon: ScreenPlayIcon,
  },
];

export default function WalkthroughSection() {
  const [activeItem, setActiveItem] = useState(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const watch = new URLSearchParams(window.location.search).get("watch");
    if (!watch) return;
    const item = WALKTHROUGHS.find((entry) => entry.id === watch);
    if (!item) return;
    if (typeof window.gtag === "function") {
      window.gtag("event", "walkthrough_open", { walkthrough_id: item.id, trigger: "deep_link" });
    }
    setActiveItem(item);
  }, []);

  const openModal = (item, trigger, source = "unknown") => {
    window.dispatchEvent(new Event("wt:pause-previews"));
    triggerRef.current = trigger;
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", "walkthrough_open", { walkthrough_id: item.id, trigger: source });
    }
    setActiveItem(item);
  };

  const closeModal = () => {
    setActiveItem(null);
    if (typeof window !== "undefined" && new URLSearchParams(window.location.search).has("watch")) {
      window.history.replaceState(null, "", window.location.pathname + window.location.hash);
    }
  };

  return (
    <section className="wt" id="walkthroughs" aria-labelledby="wt-title">
      <div className="container">
        <header className="wt__head">
          <span className="eyebrow">Live walkthroughs</span>
          <h2 className="wt__title" id="wt-title">
            Watch how I actually run <em>SEO, GEO, and CMS builds</em>
          </h2>
          <p className="wt__intro">
            These four internal training walkthroughs were recorded for my SEO team at Rocket Clicks.
            They show how I build pages in Elementor and Spectra, configure Rank Math and Yoast, debug
            JSON-LD in Rich Results Test, run custom Claude QA skills, and manage Google Business
            Profile calendars from research to live publish.
          </p>
        </header>

        <ul className="wt__proof" aria-label="What these walkthroughs demonstrate">
          {PROOF_ITEMS.map((proof) => {
            const ProofIcon = proof.icon;
            return (
              <li key={proof.label} className="wt__proof-cell">
                <div className="wt__proof-head">
                  <span className="wt__proof-icon" aria-hidden="true">
                    <ProofIcon size={18} />
                  </span>
                  <span className="wt__proof-tag" aria-hidden="true">{proof.tag}</span>
                </div>
                <strong>{proof.label}</strong>
                <span className="wt__proof-detail">{proof.detail}</span>
              </li>
            );
          })}
        </ul>

        <div className="wt__grid">
          {WALKTHROUGHS.map((item) => (
            <WalkthroughCard key={item.id} item={item} onOpen={openModal} />
          ))}
        </div>

        <footer className="wt__cta">
          <div className="wt__cta-copy">
            <span className="wt__cta-eyebrow">Next step</span>
            <h3>Want to see how these workflows translate into rankings and leads</h3>
            <p>Pair these walkthroughs with my client case studies to see the traffic, AI visibility, and call volume behind the process.</p>
          </div>
          <div className="wt__cta-actions">
            <a className="btn btn--amber" href="/work/" data-wt-cta="view_case_studies">
              View case studies <span className="arrow" aria-hidden="true">→</span>
            </a>
            <a className="btn wt__cta-ghost" href="/about/#contact" data-wt-cta="get_in_touch">
              Get in touch <span className="arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </footer>
      </div>

      {activeItem ? (
        <WalkthroughModal item={activeItem} onClose={closeModal} triggerRef={triggerRef} />
      ) : null}
    </section>
  );
}
