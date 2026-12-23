import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";

const source = "trading-challenge-2027";
const consentTextVersion = "trading-challenge-updates-v1";
const lifetime = 48 * 60 * 60 * 1000;

// Values pasted into a hosting dashboard can retain the outer quotes from .env.
function setting(value: string | undefined) {
  return value?.trim().replace(/^(["'])(.*)\1$/, "$2").trim();
}

export function newsletterConfig() {
  const apiKey = setting(process.env.MAILGUN_API_KEY)?.replace(/^api:/, "").trim();
  const domain = setting(process.env.MAILGUN_DOMAIN)?.replace(/^https?:\/\//i, "").replace(/\/$/, "");
  const from = setting(process.env.NEWSLETTER_FROM);
  const list = setting(process.env.TRADING_NEWSLETTER_LIST);
  const secret = process.env.TRADING_NEWSLETTER_SECRET;
  const origin = setting(process.env.TRADING_NEWSLETTER_ORIGIN)?.replace(/\/$/, "");
  if (!apiKey || !domain || !from || !list || !secret || secret.trim().length < 32 || !origin) return null;
  if (!/^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(domain) || /\s/.test(apiKey)) return null;
  if (!URL.canParse(origin) || new URL(origin).origin !== origin || !origin.startsWith("https://")) return null;
  return { apiKey, domain, from, list, origin, secret };
}

type Config = NonNullable<ReturnType<typeof newsletterConfig>>;

function field(value: unknown, limit: number) {
  if (typeof value !== "string" || value.length > limit || /\p{Cc}/u.test(value)) return "";
  return value.trim();
}

export function parseSignup(data: unknown) {
  if (!data || typeof data !== "object") return null;
  const body = data as Record<string, unknown>;
  const firstName = field(body.firstName, 80);
  const lastName = field(body.lastName, 80);
  const school = field(body.school, 180);
  const email = field(body.email, 254).toLowerCase();
  if (!firstName || !lastName || !school || !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(email)) return null;
  return { firstName, lastName, school, email };
}

type Signup = NonNullable<ReturnType<typeof parseSignup>>;

// Scope each encrypted link to this list and consent text, even if configuration changes.
function tokenKey(config: Config) {
  return createHash("sha256").update(JSON.stringify([
    config.secret, config.list, config.origin, consentTextVersion,
  ])).digest();
}

function seal(config: Config, signup: Signup) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", tokenKey(config), iv);
  const data = JSON.stringify({ signup, requestedAt: Date.now() });
  const encrypted = Buffer.concat([cipher.update(data, "utf8"), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), encrypted]).toString("base64url");
}

export function readConfirmation(config: Config, token: string | null) {
  if (!token || token.length > 4096) return null;
  try {
    const bytes = Buffer.from(token, "base64url");
    const decipher = createDecipheriv("aes-256-gcm", tokenKey(config), bytes.subarray(0, 12));
    decipher.setAuthTag(bytes.subarray(12, 28));
    const data = Buffer.concat([decipher.update(bytes.subarray(28)), decipher.final()]);
    const { signup, requestedAt } = JSON.parse(data.toString("utf8"));
    const parsed = parseSignup(signup);
    if (!parsed || !Number.isSafeInteger(requestedAt) || requestedAt + lifetime <= Date.now()) return null;
    return { ...parsed, requestedAt: new Date(requestedAt).toISOString() };
  } catch {
    return null;
  }
}

export class NewsletterUnavailable extends Error {}

async function mailgun(config: Config, operation: "domain" | "send" | "subscribe", fields?: Record<string, string>) {
  const paths = {
    domain: `v4/domains/${encodeURIComponent(config.domain)}`,
    send: `v3/${encodeURIComponent(config.domain)}/messages`,
    subscribe: `v3/lists/${encodeURIComponent(config.list)}/members`,
  };
  let body: FormData | undefined;
  if (fields) {
    body = new FormData();
    for (const [key, value] of Object.entries(fields)) body.set(key, value);
  }
  let response: Response;
  try {
    response = await fetch(`https://api.eu.mailgun.net/${paths[operation]}`, {
      method: body ? "POST" : "GET",
      headers: { Authorization: `Basic ${Buffer.from("api:" + config.apiKey).toString("base64")}` },
      body,
      signal: AbortSignal.timeout(body ? 8000 : 2500),
      cache: "no-store",
      redirect: "error",
    });
  } catch (error) {
    // Provider bodies, URLs and exception messages can contain subscriber or account details.
    console.error("Newsletter Mailgun", operation, error instanceof Error && error.name === "TimeoutError" ? "timeout" : "network");
    throw new Error("Mailgun request failed");
  }
  if (!response.ok) {
    console.error("Newsletter Mailgun", operation, response.status);
    if (response.status === 401 || response.status === 404 || (operation !== "domain" && response.status === 403)) {
      throw new NewsletterUnavailable();
    }
    throw new Error("Mailgun request failed");
  }
  return response;
}

async function checkDomain(config: Config) {
  try {
    const response = await mailgun(config, "domain");
    const { domain } = await response.json();
    if (domain?.state && domain.state !== "active") {
      console.error("Newsletter Mailgun", "domain", "inactive");
      return false;
    }
    return true;
  } catch (error) {
    // A restricted key may lack domain-read access. Transient lookup errors also
    // do not establish that sending is unavailable.
    return !(error instanceof NewsletterUnavailable);
  }
}

// Coalesce concurrent opens and keep only a short-lived result on this server.
let domainCheck: { domain: string; expires: number; result: Promise<boolean> } | undefined;

export function sendingAvailable(config: Config) {
  if (!domainCheck || domainCheck.domain !== config.domain || domainCheck.expires <= Date.now()) {
    domainCheck = { domain: config.domain, expires: Date.now() + 60_000, result: checkDomain(config) };
  }
  return domainCheck.result;
}

export function sendConfirmation(config: Config, signup: Signup) {
  const link = new URL("/api/newsletter/confirm", config.origin);
  link.searchParams.set("token", seal(config, signup));
  return mailgun(config, "send", {
    to: signup.email,
    from: config.from,
    subject: "Confirm your Trading Challenge 2027 updates",
    "o:tracking": "no",
    text: [
      "Confirm that you want TUM Blockchain to email you about Trading Challenge 2027. This does not register you for the competition.",
      "Open this link within 48 hours and select Confirm subscription.",
      link.href,
      "If you didn’t request these emails, ignore this message.",
    ].join("\n\n"),
  });
}

export function subscribe(config: Config, confirmed: NonNullable<ReturnType<typeof readConfirmation>>) {
  const { email, firstName, lastName, school, requestedAt } = confirmed;
  const confirmedAt = new Date().toISOString();
  return mailgun(config, "subscribe", {
    address: email,
    name: `${firstName} ${lastName}`,
    subscribed: "true",
    upsert: "yes",
    vars: JSON.stringify({
      firstName, lastName, school, source, requestedAt, confirmedAt,
      subscribedAt: confirmedAt, doubleOptIn: true, consentTextVersion,
    }),
  });
}
