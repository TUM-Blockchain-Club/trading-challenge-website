"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { clubLinks, organizerName } from "@/lib/content";
import { SchoolField } from "./school-field";
import styles from "./newsletter-dialog.module.css";

function NewsletterForm() {
  const [status, setStatus] = useState<"checking" | "ready" | "offline" | "sending" | "sent" | "error" | "invalid">("checking");

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/newsletter", { signal: controller.signal })
      .then(response => response.json())
      .then(data => setStatus(data.enabled ? "ready" : "offline"))
      .catch(() => { if (!controller.signal.aborted) setStatus("offline"); });
    return () => controller.abort();
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status !== "ready" && status !== "error" && status !== "invalid") return;
    const body = Object.fromEntries(new FormData(event.currentTarget));
    setStatus("sending");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (response.status === 202) setStatus("sent");
      else if (response.status === 400) setStatus("invalid");
      else if (response.status === 503) setStatus("offline");
      else setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <p role="status" className="mt-5 leading-relaxed">
        Check your inbox. Open the link within 48 hours and confirm your subscription.
      </p>
    );
  }

  return (
    <form method="post" className="mt-3 text-sm" onSubmit={submit}>
      <p className="mb-5 leading-relaxed text-white/80">
        {status === "offline"
          ? "Preview only. This form isn’t accepting signups yet. Nothing you enter will be sent."
          : `Get an email from ${organizerName} when registration opens. You’ll still need to register to compete.`}
      </p>
      <fieldset disabled={status === "sending"} className="grid gap-4">
        <div className="grid gap-4 min-[360px]:grid-cols-2">
          <label>First name
            <input name="firstName" required autoComplete="given-name" maxLength={80} pattern=".*\S.*" />
          </label>
          <label>Last name
            <input name="lastName" required autoComplete="family-name" maxLength={80} pattern=".*\S.*" />
          </label>
        </div>
        <SchoolField />
        <label>Email address
          <input name="email" type="email" required autoComplete="email" maxLength={254} pattern=".+@.+\..+" />
        </label>
        <input hidden name="website" autoComplete="off" tabIndex={-1} aria-hidden="true" />
      </fieldset>
      <div className="mt-5 grid gap-3">
        {status === "offline" ? (
          <p role="status" className="text-center leading-relaxed text-white/80">
            <a className="text-(--steady) underline underline-offset-4" href={clubLinks.newsletter}>Join the general {organizerName} newsletter</a>
          </p>
        ) : (
          <>
            {status === "error" && <p role="alert">We couldn’t send the email. Please try again.</p>}
            {status === "invalid" && <p role="alert">Check your name, school and email address.</p>}
            <button type="submit" className="market-action disabled:opacity-70" disabled={status === "checking" || status === "sending"}>
              {status === "sending" ? "Sending…" : "Send confirmation email"}
            </button>
          </>
        )}
        <a href={clubLinks.privacy} className="justify-self-center text-(--muted) underline underline-offset-4" target="_blank" rel="noreferrer">Privacy policy</a>
      </div>
    </form>
  );
}

export function NewsletterDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function show(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
          event.shiftKey || event.altKey || !(event.target instanceof Element)) return;
      const link = event.target.closest('a[aria-controls="newsletter"]');
      if (!link || !dialog.current) return;
      event.preventDefault();
      setOpen(true);
      dialog.current.showModal();
    }
    document.addEventListener("click", show);
    return () => document.removeEventListener("click", show);
  }, []);

  return (
    <dialog
      ref={dialog} id="newsletter" className={styles.dialog} aria-labelledby="newsletter-title"
      onClose={() => setOpen(false)}
      onClick={event => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="p-5 sm:p-8">
        <div className="flex items-center justify-between gap-2">
          <p className="market-label">Trading Challenge 2027</p>
          <button type="button" className="-mr-2 grid size-11 shrink-0 place-items-center hover:text-(--momentum)"
            aria-label="Close newsletter" onClick={() => dialog.current?.close()}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" aria-hidden="true">
              <path d="M3 3l14 14M3 17 17 3" strokeWidth="1.5" />
            </svg>
          </button>
        </div>
        <h2 id="newsletter-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">Registration updates</h2>
        {open && <NewsletterForm />}
      </div>
    </dialog>
  );
}
