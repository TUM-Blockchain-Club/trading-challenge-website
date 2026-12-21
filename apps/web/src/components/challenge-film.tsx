"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./challenge-film.module.css";

const film = "challenge-introduction";
const source = "/film/introduction.mp4";
const poster = "/film/poster.webp";
const trigger = `a[href="?video=${film}"]`;

function play(video: HTMLVideoElement) {
  // Keep the controls available if the browser blocks playback or the viewer closes immediately.
  void video.play().catch(() => {});
}

export function ChallengeFilm() {
  const inline = useRef<HTMLVideoElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<"ready" | "started" | "error">("ready");

  useEffect(() => {
    const modal = dialog.current!;
    const player = video.current!;
    const preview = inline.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let autoplay = true;

    function syncPreview() {
      if (!visible || document.hidden || modal.open) {
        if (!preview.paused) {
          autoplay = preview.muted;
          preview.pause();
        }
      } else if (autoplay && preview.paused && preview.muted && !reduced.matches) {
        // A manual pause stays paused when the viewer scrolls away and back.
        autoplay = false;
        play(preview);
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.75;
      syncPreview();
    }, { threshold: 0.75 });
    observer.observe(preview);
    document.addEventListener("visibilitychange", syncPreview);

    const root = document.documentElement;
    let overflow: string | undefined;
    let opener: HTMLAnchorElement | null = null;

    function show() {
      if (modal.open) return;
      overflow = root.style.overflow;
      root.style.overflow = "hidden";
      player.poster = poster;
      player.src = source;
      modal.showModal();
      syncPreview();
    }

    function unload() {
      if (overflow === undefined) return;
      player.pause();
      player.removeAttribute("src");
      player.removeAttribute("poster");
      player.load();
      root.style.overflow = overflow;
      overflow = undefined;
    }

    function followLink(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
          event.shiftKey || event.altKey || !(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>(trigger);
      if (!link || link.target || link.hasAttribute("download")) return;
      event.preventDefault();
      opener = link;
      const url = new URL(location.href);
      url.searchParams.set("video", film);
      url.hash = "";
      history.pushState({ challengeFilm: true }, "", url);
      show();
      play(player);
    }

    function focusFilmLink() {
      const link = opener ?? document.querySelector<HTMLAnchorElement>(trigger);
      link?.focus({ preventScroll: true });
      opener = null;
    }

    function afterBack() {
      // Wait until the browser has restored the previous section anchor.
      requestAnimationFrame(focusFilmLink);
    }

    function syncLocation() {
      if (new URL(location.href).searchParams.get("video") === film) show();
      else if (modal.open) modal.close();
    }

    function onClose() {
      if (modal.open) return;
      unload();
      setStatus("ready");
      syncPreview();

      // Only a click from this page created a history entry we can safely go back to.
      const url = new URL(location.href);
      if (url.searchParams.get("video") === film) {
        if (history.state?.challengeFilm) {
          window.addEventListener("popstate", afterBack, { once: true });
          history.back();
          return;
        }
        url.searchParams.delete("video");
        history.replaceState(null, "", url);
      }
      focusFilmLink();
    }

    document.addEventListener("click", followLink);
    window.addEventListener("popstate", syncLocation);
    modal.addEventListener("close", onClose);
    syncLocation();
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncPreview);
      document.removeEventListener("click", followLink);
      window.removeEventListener("popstate", syncLocation);
      window.removeEventListener("popstate", afterBack);
      modal.removeEventListener("close", onClose);
      if (modal.open) modal.close();
      unload();
    };
  }, []);

  return (
    <>
      <div className={styles.preview}>
        <video
          id="film"
          ref={inline}
          aria-label="Trading Challenge 2027 introduction, 35 seconds"
          src={source}
          poster={poster}
          width={1920}
          height={1080}
          muted
          playsInline
          controls
          preload="none"
        >
          <a href={source}>Open the film</a>
        </video>
      </div>
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby="film-title"
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className={styles.stage}>
          <h2 id="film-title" className="sr-only">Challenge introduction</h2>
          <button type="button" className={styles.close} aria-label="Close video" onClick={() => dialog.current?.close()}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
              <path d="M5 5l14 14M19 5 5 19" />
            </svg>
          </button>
          <video
            ref={video}
            aria-labelledby="film-title"
            width={1920}
            height={1080}
            playsInline
            controls={status === "started"}
            tabIndex={status === "started" ? 0 : -1}
            preload="none"
            onPlay={() => setStatus("started")}
            onError={event => {
              if (event.currentTarget.error) setStatus("error");
            }}
          />
          {status === "ready" && (
            <button type="button" className={styles.play} aria-label="Play introduction" onClick={() => {
              video.current?.focus({ preventScroll: true });
              play(video.current!);
            }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6 3v18l15-9z" />
              </svg>
            </button>
          )}
          {status === "error" && (
            <p role="alert" className={styles.error}>
              This video couldn’t play.
              <a href={source} download>Download the MP4</a>
            </p>
          )}
        </div>
      </dialog>
    </>
  );
}
