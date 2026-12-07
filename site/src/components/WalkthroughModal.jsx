"use client";

import { useEffect, useRef } from "react";
import { formatTime } from "../data/walkthroughs";
import { CloseIcon } from "./WalkthroughIcons";

export default function WalkthroughModal({ item, onClose, triggerRef }) {
  const panelRef = useRef(null);
  const videoRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || typeof window.gtag !== "function") return undefined;
    const track = (name, params) => window.gtag("event", name, params);
    let engagedSeconds = 0;
    let lastTime = null;
    let engageSent = false;
    let timeSent = false;
    let completeSent = false;
    const milestones = { 25: false, 50: false, 75: false };

    const percent = () => {
      const duration = video.duration || item.durationSeconds;
      return duration > 0 ? Math.min(100, Math.round((video.currentTime / duration) * 100)) : 0;
    };

    const onPlay = () => {
      lastTime = video.currentTime;
      clearInterval(heartbeat);
      heartbeat = window.setInterval(pushTime, 1000);
      if (!engageSent) {
        engageSent = true;
        track("walkthrough_engage", { walkthrough_id: item.id });
      }
    };
    let heartbeat = 0;
    const pushTime = () => {
      if (video.paused) return;
      if (lastTime != null) {
        const delta = video.currentTime - lastTime;
        if (delta > 0 && delta < 2) engagedSeconds += delta;
      }
      lastTime = video.currentTime;
      const pct = percent();
      [25, 50, 75].forEach((mark) => {
        if (!milestones[mark] && pct >= mark) {
          milestones[mark] = true;
          track("walkthrough_progress", { walkthrough_id: item.id, percent: mark });
        }
      });
    };
    const onSeeked = () => {
      lastTime = video.currentTime;
    };
    const onEnded = () => {
      if (!completeSent) {
        completeSent = true;
        track("walkthrough_complete", {
          walkthrough_id: item.id,
          duration_seconds: Math.round(video.duration || item.durationSeconds),
        });
      }
      flushTime();
    };
    const flushTime = () => {
      clearInterval(heartbeat);
      if (timeSent || engagedSeconds < 2) return;
      timeSent = true;
      track("walkthrough_time", {
        walkthrough_id: item.id,
        engaged_seconds: Math.round(engagedSeconds),
        watch_percent: percent(),
      });
    };

    video.addEventListener("play", onPlay);
    video.addEventListener("seeked", onSeeked);
    video.addEventListener("ended", onEnded);
    window.addEventListener("pagehide", flushTime);
    return () => {
      flushTime();
      clearInterval(heartbeat);
      video.removeEventListener("play", onPlay);
      video.removeEventListener("seeked", onSeeked);
      video.removeEventListener("ended", onEnded);
      window.removeEventListener("pagehide", flushTime);
    };
  }, [item]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const handleKey = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "Tab") {
        const nodes = panelRef.current?.querySelectorAll(
          'a[href], button:not([disabled]), video, [tabindex]:not([tabindex="-1"])'
        );
        if (!nodes || nodes.length === 0) return;
        const focusable = Array.from(nodes).filter(
          (node) => node === document.activeElement || node.offsetParent !== null
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
        return;
      }
      const video = videoRef.current;
      if (!video) return;
      const key = event.key.toLowerCase();
      if (event.key === " " || key === "k") {
        event.preventDefault();
        if (video.paused) video.play().catch(() => {});
        else video.pause();
      } else if (key === "m") {
        video.muted = !video.muted;
      } else if (key === "f") {
        if (video.requestFullscreen) video.requestFullscreen().catch(() => {});
        else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
      } else if (event.key === "ArrowLeft") {
        video.currentTime = Math.max(0, video.currentTime - 5);
      } else if (event.key === "ArrowRight") {
        video.currentTime = Math.min(video.duration || item.durationSeconds, video.currentTime + 5);
      }
    };

    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = previousOverflow;
      if (triggerRef && triggerRef.current) triggerRef.current.focus();
    };
  }, [item, onClose, triggerRef]);

  const seekTo = (seconds, index, label) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = seconds;
    video.play().catch(() => {});
    if (typeof window.gtag === "function") {
      window.gtag("event", "walkthrough_chapter", {
        walkthrough_id: item.id,
        chapter_index: index,
        chapter_label: label,
        chapter_seconds: seconds,
      });
    }
  };

  return (
    <div className="wt-modal" role="dialog" aria-modal="true" aria-labelledby="wt-modal-title">
      <div className="wt-modal__backdrop" aria-hidden="true" onClick={onClose} />
      <div className="wt-modal__panel" ref={panelRef}>
        <header className="wt-modal__head">
          <div>
            <p className="wt-modal__kicker">
              {item.kicker} · {item.duration}
            </p>
            <h3 className="wt-modal__title" id="wt-modal-title">
              {item.title}
            </h3>
          </div>
          <button
            type="button"
            className="wt-modal__close"
            aria-label="Close walkthrough"
            onClick={onClose}
            ref={closeRef}
          >
            <CloseIcon size={18} />
          </button>
        </header>

        <video
          className="wt-modal__video"
          ref={videoRef}
          src={item.fullSrc}
          poster={item.poster}
          controls
          autoPlay
          playsInline
          preload="metadata"
        >
          Your browser does not support embedded video.
        </video>

        <p className="wt-modal__hint">
          Space or K play/pause · M mute · F fullscreen · Arrow keys seek 5 seconds · Esc close
        </p>

        <div className="wt-modal__chapters" aria-label="Chapters">
          {item.chapters.map((chapter, index) => (
            <button
              key={chapter.at}
              type="button"
              className="wt-modal__chapter"
              onClick={() => seekTo(chapter.at, index, chapter.label)}
            >
              <span className="wt-modal__chapter-time">{formatTime(chapter.at)}</span>
              {chapter.label}
            </button>
          ))}
        </div>

        <div className="wt-modal__body">
          <div>
            <h4 className="wt-modal__label">Tools shown</h4>
            <p className="wt-modal__tools">{item.toolsFull}</p>
          </div>
          <div>
            <h4 className="wt-modal__label">What this shows</h4>
            <ul className="wt-modal__shows">
              {item.shows.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
