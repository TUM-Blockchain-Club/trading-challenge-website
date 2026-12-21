"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./challenge-film.module.css";

const film = "challenge-introduction";
const source = "/film/introduction.mp4";
const trigger = `a[href="?video=${film}"]`;

function play(video: HTMLVideoElement) {
  // Keep the controls available if the browser blocks playback or the viewer closes immediately.
  void video.play().catch(() => {});
}

export function ChallengeFilm() {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<"ready" | "started" | "error">("ready");

  useEffect(() => {
    const modal = dialog.current!;
    const player = video.current!;
    const root = document.documentElement;
    let overflow: string | undefined;
    let opener: HTMLAnchorElement | null = null;

    function show() {
      if (modal.open) return;
      overflow = root.style.overflow;
      root.style.overflow = "hidden";
      player.poster = "/film/poster.webp";
      player.src = source;
      modal.showModal();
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

    function syncLocation() {
      if (new URL(location.href).searchParams.get("video") === film) show();
      else if (modal.open) modal.close();
    }

    function onClose() {
      if (modal.open) return;
      unload();
      setStatus("ready");
      const link = opener ?? document.querySelector<HTMLAnchorElement>(trigger);
      const menu = document.querySelector<HTMLElement>('button[aria-controls="challenge-links"]');
      (link?.getClientRects().length ? link : menu)?.focus({ preventScroll: true });

      // Only a click from this page created a history entry we can safely go back to.
      const url = new URL(location.href);
      if (url.searchParams.get("video") !== film) return;
      if (history.state?.challengeFilm) history.back();
      else {
        url.searchParams.delete("video");
        history.replaceState(null, "", url);
      }
    }

    document.addEventListener("click", followLink);
    window.addEventListener("popstate", syncLocation);
    modal.addEventListener("close", onClose);
    syncLocation();
    return () => {
      document.removeEventListener("click", followLink);
      window.removeEventListener("popstate", syncLocation);
      modal.removeEventListener("close", onClose);
      if (modal.open) modal.close();
      unload();
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-labelledby="film-title"
      onClick={event => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className={styles.stage}>
        <div className={styles.toolbar}>
          <h2 id="film-title">Challenge introduction</h2>
          <button type="button" className={styles.close} aria-label="Close video" onClick={() => dialog.current?.close()}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
              <path d="M5 5l14 14M19 5 5 19" />
            </svg>
          </button>
        </div>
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
        >
          <track kind="captions" label="English" srcLang="en" src="/film/captions.vtt" />
        </video>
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
  );
}
