"use client";

import { useEffect, useRef, useState } from "react";
import { WALKTHROUGHS } from "../data/walkthroughs";

const ROWS = [
  { id: "ai-supporting-content", title: "AI-supporting blogs & schema QA", tools: "WordPress · Yoast · Claude" },
  { id: "build-page-draft", title: "Elementor & Rank Math page build", tools: "WordPress · Elementor · Rank Math" },
  { id: "qa-and-publish", title: "Spectra live QA & parent hubs", tools: "Spectra · Claude QA · GSC" },
  { id: "gbp-calendar", title: "GBP content calendar & posting", tools: "Claude · Sheets · GBP" },
];

const BY_ID = Object.fromEntries(WALKTHROUGHS.map((item) => [item.id, item]));

let activeMonitorVideo = null;

function canPreview() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (navigator.connection && navigator.connection.saveData) return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

export default function AboutWalkthroughStrip() {
  const [activeId, setActiveId] = useState(ROWS[0].id);
  const [videoMounted, setVideoMounted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef(null);
  const timerRef = useRef(null);
  const sectionRef = useRef(null);
  const active = BY_ID[activeId];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;
    let raf = 0;
    const check = () => {
      raf = 0;
      const r = section.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.92) section.classList.add("is-visible");
    };
    const onScroll = () => {
      if (section.classList.contains("is-visible")) return;
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    return () => {
      clearTimeout(timerRef.current);
      if (videoRef.current && activeMonitorVideo === videoRef.current) activeMonitorVideo = null;
    };
  }, []);

  const pausePreview = () => {
    clearTimeout(timerRef.current);
    const video = videoRef.current;
    if (video) {
      video.pause();
      setPlaying(false);
      if (activeMonitorVideo === video) activeMonitorVideo = null;
    }
  };

  const schedulePreview = () => {
    if (!videoMounted) setVideoMounted(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      const video = videoRef.current;
      if (!video) return;
      if (activeMonitorVideo && activeMonitorVideo !== video) {
        activeMonitorVideo.pause();
      }
      activeMonitorVideo = video;
      video
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
    }, 260);
  };

  const activate = (id) => {
    if (id === activeId) {
      if (canPreview() && !playing) schedulePreview();
      return;
    }
    pausePreview();
    setActiveId(id);
    if (canPreview()) schedulePreview();
  };

  return (
    <section
      className="wt-about reveal"
      aria-labelledby="wt-about-title"
      onPointerLeave={pausePreview}
      ref={sectionRef}
    >
      <div className="wt-about__grid">
        <div className="wt-about__left">
          <span className="eyebrow">Live walkthroughs</span>
          <h2 className="wt-about__title" id="wt-about-title">Watch me run the actual tools</h2>
          <p className="wt-about__lede">
            Four internal training recordings showing real WordPress builds, schema debugging, Claude QA checks, and
            Google Business Profile publishing from start to finish.
          </p>
          <a className="about-auto__cta" href="/walkthroughs/">
            Watch all 4 walkthroughs <span aria-hidden="true">→</span>
          </a>

          <div className="wt-about__monitor">
            <img
              key={activeId}
              className="wt-about__monitor-poster"
              src={active.poster}
              alt={active.alt}
              loading="lazy"
              decoding="async"
            />
            {videoMounted ? (
              <video
                key={activeId}
                ref={videoRef}
                className={`wt-about__monitor-video${playing ? " is-playing" : ""}`}
                src={active.previewSrc}
                muted
                loop
                playsInline
                preload="auto"
                disablePictureInPicture
                aria-hidden="true"
                tabIndex={-1}
              />
            ) : null}
          </div>
        </div>

        <div className="wt-about__playlist" role="list" aria-label="Walkthrough playlist">
          {ROWS.map((row) => {
            const isActive = row.id === activeId;
            return (
              <a
                key={row.id}
                role="listitem"
                className={`wt-about__row${isActive ? " is-active" : ""}`}
                href={`/walkthroughs/?watch=${row.id}`}
                aria-current={isActive ? "true" : undefined}
                onPointerEnter={(event) => {
                  if (event.pointerType && event.pointerType !== "mouse") return;
                  activate(row.id);
                }}
                onFocus={() => activate(row.id)}
              >
                <span className="wt-about__row-main">
                  <span className="wt-about__row-title">{row.title}</span>
                  <span className="wt-about__row-tools">{row.tools}</span>
                </span>
                <span className={`wt-about__time${isActive ? " is-eq" : ""}`}>
                  {isActive ? (
                    <span className="wt-about__eq" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                  ) : null}
                  {BY_ID[row.id].duration}
                </span>
                {isActive ? (
                  <span key={`${row.id}-scrub`} className="wt-about__scrub" aria-hidden="true">
                    <span className="wt-about__playhead" />
                  </span>
                ) : null}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
