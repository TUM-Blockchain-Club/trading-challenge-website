"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { clubLinks, notificationHref, organizerName } from "@/lib/content";
import { SchoolField } from "./school-field";
import styles from "./newsletter-dialog.module.css";

function NewsletterForm() {
  const [status, setStatus] = useState<"checking" | "ready" | "offline" | "sending" | "sent" | "error" | "invalid">("checking");
  const [signupUrl, setSignupUrl] = useState<string>();
  const [recipient, setRecipient] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/newsletter", { signal: controller.signal, cache: "no-store" })
      .then(response => response.json())
      .then(data => {
        if (controller.signal.aborted) return;
        setSignupUrl(data.signupUrl);
        setStatus(data.enabled ? "ready" : "offline");
      })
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
      if (response.status === 202) {
        setRecipient(String(body.email).trim());
        setStatus("sent");
      } else if (response.status === 400) setStatus("invalid");
      else if (response.status === 403 || response.status === 503) setStatus("offline");
      else setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="mt-5 grid gap-4 leading-relaxed">
        <p role="status" className="wrap-anywhere">
          Check your inbox. Open the link we sent to <strong>{recipient}</strong> within 48 hours
          and select “Confirm subscription”.
        </p>
        <button type="button" className="justify-self-start text-sm text-(--steady) underline underline-offset-4"
          onClick={() => setStatus("ready")}>Use a different email address</button>
      </div>
    );
  }

  if (status === "offline") {
    const formUrl = signupUrl ?? (location.origin !== new URL(notificationHref).origin ? notificationHref : undefined);
    return (
      <div className="mt-5 grid gap-4 text-sm leading-relaxed" role="status">
        {formUrl ? (
          <a className="market-action text-center" href={formUrl}>Open the Trading Challenge signup form</a>
        ) : (
          <p>Trading Challenge email updates are temporarily unavailable. Please try again later.</p>
        )}
        {!signupUrl && (
          <a className="text-(--steady) underline underline-offset-4" href={clubLinks.newsletter}>Join the general {organizerName} newsletter</a>
        )}
      </div>
    );
  }

  return (
    <form method="post" className="mt-3 text-sm" onSubmit={submit}>
      <p className="mb-5 leading-relaxed text-white/80">
        Get an email from {organizerName} when registration opens. You’ll still need to register to compete.
      </p>
      <fieldset disabled={status === "checking" || status === "sending"} className="grid gap-4">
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
        {status === "error" && <p role="alert">We couldn’t send the email. Please try again.</p>}
        {status === "invalid" && <p role="alert">Check your name, school and email address.</p>}
        <button type="submit" className="market-action disabled:opacity-70" disabled={status === "checking" || status === "sending"}>
          {status === "sending" ? "Sending…" : "Send confirmation email"}
        </button>
        <a href={clubLinks.privacy} className="justify-self-center text-(--muted) underline underline-offset-4" target="_blank" rel="noreferrer">Privacy policy</a>
      </div>
    </form>
  );
}

export function NewsletterDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [openedBy, setOpenedBy] = useState<"link" | "hash" | null>(null);

  useEffect(() => {
    function openDialog(source: "link" | "hash") {
      if (!dialog.current || dialog.current.open) return;
      setOpenedBy(source);
      dialog.current.showModal();
    }

    function followHash() {
      if (location.hash === "#newsletter" && !new URLSearchParams(location.search).has("video")) openDialog("hash");
    }

    function show(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
          event.shiftKey || event.altKey || !(event.target instanceof Element)) return;
      const link = event.target.closest('a[aria-controls="newsletter"]');
      if (!link || !dialog.current) return;
      event.preventDefault();
      openDialog("link");
    }
    const frame = requestAnimationFrame(followHash);
    window.addEventListener("hashchange", followHash);
    document.addEventListener("click", show);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", followHash);
      document.removeEventListener("click", show);
    };
  }, []);

  return (
    <dialog
      ref={dialog} id="newsletter" className={styles.dialog} aria-labelledby="newsletter-title"
      onClose={event => {
        // A queued close event can arrive after a new link has opened the dialog.
        if (event.currentTarget.open) return;
        setOpenedBy(null);
        if (openedBy === "hash" && location.hash === "#newsletter") {
          history.replaceState(history.state, "", location.pathname + location.search);
        }
      }}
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
        {openedBy && <NewsletterForm key={openedBy} />}
      </div>
    </dialog>
  );
}
