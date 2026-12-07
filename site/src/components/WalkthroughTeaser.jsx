"use client";

import { useEffect, useRef, useState } from "react";
import { WALKTHROUGHS } from "../data/walkthroughs";

const LABELS = {
  "ai-supporting-content": "AI-supporting blog QA",
  "build-page-draft": "Elementor & Rank Math build",
  "qa-and-publish": "Spectra live QA & hubs",
  "gbp-calendar": "GBP calendar & posting",
};

let activeTeaserVideo = null;

function canPreview() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (navigator.connection && navigator.connection.saveData) return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

function TeaserThumb({ item, isActive, anyActive, onEnter, onLeave }) {
  const videoRef = useRef(null);
  const timerRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    return () => {
      clearTimeout(timerRef.current);
      if (videoRef.current && activeTeaserVideo === videoRef.current) activeTeaserVideo = null;
    };
  }, []);

  const handleEnter = (event) => {
    if (event.pointerType && event.pointerType !== "mouse") return;
    if (!canPreview()) return;
    onEnter(item.id);
    if (!mounted) setMounted(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      const video = videoRef.current;
      if (!video) return;
      if (activeTeaserVideo && activeTeaserVideo !== video) {
        activeTeaserVideo.pause();
        try {
          activeTeaserVideo.currentTime = 0;
        } catch {}
      }
      activeTeaserVideo = video;
      video
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
    }, 260);
  };

  const handleLeave = () => {
    clearTimeout(timerRef.current);
    const video = videoRef.current;
    if (video) {
      video.pause();
      setPlaying(false);
      if (activeTeaserVideo === video) activeTeaserVideo = null;
    }
    onLeave(item.id);
  };

  return (
    <a
      className={`wt-teaser__thumb${isActive && anyActive ? " is-active" : ""}`}
      href={`/walkthroughs/?watch=${item.id}`}
      onPointerEnter={handleEnter}
      onPointerLeave={handleLeave}
    >
      <span className="wt-teaser__media">
        <img className="wt-teaser__poster" src={item.poster} alt={item.alt} loading="lazy" decoding="async" />
        {mounted ? (
          <video
            ref={videoRef}
            className={`wt-teaser__video${playing ? " is-playing" : ""}`}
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
        <span className="wt-teaser__time">{item.duration}</span>
      </span>
      <span className="wt-teaser__label">{LABELS[item.id]}</span>
    </a>
  );
}

export default function WalkthroughTeaser() {
  const [activeId, setActiveId] = useState(null);
  const sectionRef = useRef(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;
    const copy = section.querySelector(".wt-teaser__copy");
    const grid = section.querySelector(".wt-teaser__grid");
    if (!grid) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      copy?.classList.add("is-visible");
      setRevealed(true);
      return undefined;
    }
    let raf = 0;
    let done = false;
    const reveal = () => {
      if (done) return;
      done = true;
      copy?.classList.add("is-visible");
      setRevealed(true);
    };
    const check = () => {
      raf = 0;
      if (done) return;
      const r = grid.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.92 || r.bottom < 0) reveal();
    };
    let io;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) reveal();
      }, { threshold: 0.18 });
      io.observe(grid);
    }
    const onScroll = () => {
      if (!done && !raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
      if (io) io.disconnect();
    };
  }, []);

  return (
    <section className="wt-teaser" aria-labelledby="wt-teaser-title" ref={sectionRef}>
      <div className="container">
        <div className="wt-teaser__card">
          <div className="wt-teaser__copy reveal">
            <span className="eyebrow">Live walkthroughs</span>
            <h2 className="wt-teaser__title" id="wt-teaser-title">
              See the work <em>unfiltered, on screen</em>
            </h2>
            <p className="wt-teaser__lede">
              Four internal training walkthroughs from my work at Rocket Clicks. Watch how I build pages in
              Elementor and Spectra, debug Yoast and Rank Math schema conflicts, run Claude QA skills, and publish
              compliant Google Business Profile calendars.
            </p>
            <a className="btn btn--dark wt-teaser__cta" href="/walkthroughs/">
              Watch all 4 walkthroughs <span className="arrow" aria-hidden="true">→</span>
            </a>
          </div>

          <div className={`wt-teaser__grid reveal-group${revealed ? " is-visible" : ""}${activeId ? " is-previewing" : ""}`}>
            {WALKTHROUGHS.map((item) => (
              <TeaserThumb
                key={item.id}
                item={item}
                isActive={activeId === item.id}
                anyActive={Boolean(activeId)}
                onEnter={setActiveId}
                onLeave={(id) => setActiveId((current) => (current === id ? null : current))}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
