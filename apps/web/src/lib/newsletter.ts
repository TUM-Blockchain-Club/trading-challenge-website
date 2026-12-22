import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";

const source = "trading-challenge-2027";
const consentTextVersion = "trading-challenge-updates-v1";
const lifetime = 48 * 60 * 60 * 1000;

export function newsletterConfig() {
  const apiKey = process.env.MAILGUN_API_KEY?.trim();
  const domain = process.env.MAILGUN_DOMAIN?.trim();
  const from = process.env.NEWSLETTER_FROM?.trim();
  const list = process.env.TRADING_NEWSLETTER_LIST?.trim();
  const secret = process.env.TRADING_NEWSLETTER_SECRET;
  const origin = process.env.TRADING_NEWSLETTER_ORIGIN?.trim().replace(/\/$/, "");
  if (!apiKey || !domain || !from || !list || !secret || secret.trim().length < 32 || !origin) return null;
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

async function mailgun(config: Config, path: string, fields: Record<string, string>) {
  const body = new FormData();
  for (const [key, value] of Object.entries(fields)) body.set(key, value);
  const response = await fetch(`https://api.eu.mailgun.net/v3/${path}`, {
    method: "POST",
    headers: { Authorization: `Basic ${Buffer.from("api:" + config.apiKey).toString("base64")}` },
    body,
    signal: AbortSignal.timeout(8000),
    redirect: "error",
  });
  if (!response.ok) throw new Error("Mailgun request failed");
}

export function sendConfirmation(config: Config, signup: Signup) {
  const link = new URL("/api/newsletter/confirm", config.origin);
  link.searchParams.set("token", seal(config, signup));
  return mailgun(config, `${encodeURIComponent(config.domain)}/messages`, {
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
  return mailgun(config, `lists/${encodeURIComponent(config.list)}/members`, {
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
