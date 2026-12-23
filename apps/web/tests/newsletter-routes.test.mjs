import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import test from "node:test";

// Node's test runner does not resolve Next's @/ imports.
const hooks = registerHooks({
  resolve(specifier, context, next) {
    if (specifier === "@/lib/newsletter") {
      return next(new URL("../src/lib/newsletter.ts", import.meta.url).href, context);
    }
    return next(specifier, context);
  },
});
const signup = await import("../src/app/api/newsletter/route.ts");
const confirm = await import("../src/app/api/newsletter/confirm/route.ts");
hooks.deregister();

const origin = "https://challenge.example.org";
const endpoint = origin + "/api/newsletter";
const fields = { firstName: "Ada", lastName: "Smith", school: "Example College", email: "ada@example.org" };

function setup(t) {
  const env = {
    MAILGUN_API_KEY: "example",
    MAILGUN_DOMAIN: "example.org",
    NEWSLETTER_FROM: "TUM Blockchain <updates@example.org>",
    TRADING_NEWSLETTER_LIST: "challenge@example.org",
    TRADING_NEWSLETTER_ORIGIN: origin,
    TRADING_NEWSLETTER_SECRET: "test".repeat(10),
  };
  for (const [key, value] of Object.entries(env)) {
    const previous = process.env[key];
    t.after(() => {
      if (previous === undefined) delete process.env[key];
      else process.env[key] = previous;
    });
    process.env[key] = value;
  }
  const requests = [];
  t.mock.method(globalThis, "fetch", async (url, options) => {
    if (options.method === "GET") return Response.json({ domain: { state: "active" } });
    requests.push({ url, fields: Object.fromEntries(options.body) });
    return new Response();
  });
  return requests;
}

function post(data, site = origin) {
  return signup.POST(new Request(endpoint, {
    method: "POST",
    headers: { "content-type": "application/json", origin: site },
    body: JSON.stringify(data),
  }));
}

test("mail previews cannot subscribe a recipient, only the confirmation POST can", async t => {
  const requests = setup(t);
  assert.equal((await post(fields)).status, 202);
  assert.equal(requests.length, 1);
  const link = requests[0].fields.text.split("\n\n")[2];
  assert.equal(new URL(link).origin, origin);
  // Next also invokes the GET handler for HEAD requests.
  for (const method of ["GET", "HEAD"]) {
    const page = await confirm.GET(new Request(link, { method }));
    assert.equal(page.status, 200);
    assert.equal(requests.length, 1);
    if (method === "GET") assert.match(await page.text(), /Confirm subscription/);
  }
  const result = await confirm.POST(new Request(link, { method: "POST" }));
  assert.equal(result.status, 200);
  assert.equal(requests.length, 2);
  assert.equal(requests[1].fields.address, fields.email);
  assert.equal(JSON.parse(requests[1].fields.vars).school, fields.school);
});

test("incomplete settings, invalid input, bot fields and cross-site requests send nothing", async t => {
  const requests = setup(t);
  assert.equal((await post(fields, "https://other.example.org")).status, 403);
  assert.equal((await post({ ...fields, school: " " })).status, 400);
  assert.equal((await post({ ...fields, website: "spam" })).status, 202);
  delete process.env.TRADING_NEWSLETTER_SECRET;
  assert.deepEqual(await (await signup.GET(new Request(endpoint))).json(), { enabled: false });
  assert.equal((await post(fields)).status, 503);
  assert.equal(requests.length, 0);
});

test("allow one trailing slash and direct aliases to the configured HTTPS signup page", async t => {
  const requests = setup(t);
  process.env.TRADING_NEWSLETTER_ORIGIN = " " + origin + "/\n";
  const available = await signup.GET(new Request(endpoint));
  assert.equal(available.headers.get("cache-control"), "no-store");
  assert.deepEqual(await available.json(), { enabled: true });
  const alias = "https://preview.example.org/api/newsletter";
  assert.deepEqual(await (await signup.GET(new Request(alias))).json(), {
    enabled: false,
    signupUrl: origin + "/#newsletter",
  });
  const response = await signup.POST(new Request(alias, {
    method: "POST",
    headers: { "content-type": "application/json", origin },
    body: JSON.stringify(fields),
  }));
  assert.equal(response.status, 403);
  for (const invalid of ["http://example.org", origin + "/newsletter", "https://user@example.org", ""]) {
    process.env.TRADING_NEWSLETTER_ORIGIN = invalid;
    assert.deepEqual(await (await signup.GET(new Request(endpoint))).json(), { enabled: false });
  }
  assert.equal(requests.length, 0);
});

test("pasted settings produce a bare domain, one API username and a valid sender", async t => {
  const requests = setup(t);
  process.env.MAILGUN_API_KEY = ' "api:example" ';
  process.env.MAILGUN_DOMAIN = " 'https://example.org/' ";
  process.env.NEWSLETTER_FROM = '"TUM Blockchain <updates@example.org>"';
  assert.equal((await post(fields)).status, 202);
  assert.equal(requests[0].url, "https://api.eu.mailgun.net/v3/example.org/messages");
  assert.equal(requests[0].fields.from, "TUM Blockchain <updates@example.org>");
  const headers = globalThis.fetch.mock.calls[0].arguments[1].headers;
  assert.equal(headers.Authorization, "Basic " + Buffer.from("api:example").toString("base64"));
});

test("signup checks the configured sending domain once, without sending mail or exposing provider details", async t => {
  setup(t);
  const errors = t.mock.method(console, "error", () => {});
  const calls = [];
  globalThis.fetch.mock.mockImplementation(async (url, options) => {
    calls.push({ url, method: options.method, body: options.body });
    return new Response("private provider response", { status: 401 });
  });
  process.env.MAILGUN_DOMAIN = "unavailable.example.org";
  const alias = await signup.GET(new Request("https://mirror.example.org/api/newsletter"));
  assert.equal((await alias.json()).signupUrl, origin + "/#newsletter");
  assert.equal(calls.length, 0);
  for (const response of await Promise.all([signup.GET(new Request(endpoint)), signup.GET(new Request(endpoint))])) {
    assert.deepEqual(await response.json(), { enabled: false });
  }
  assert.deepEqual(calls, [{
    url: "https://api.eu.mailgun.net/v4/domains/unavailable.example.org",
    method: "GET", body: undefined,
  }]);
  assert.deepEqual(errors.mock.calls.map(call => call.arguments), [["Newsletter Mailgun", "domain", 401]]);
});

test("an inactive domain disables signup but a limited read permission or transient lookup failure does not", async t => {
  setup(t);
  t.mock.method(console, "error", () => {});
  for (const [status, enabled] of [[200, false], [404, false], [403, true], [503, true]]) {
    process.env.MAILGUN_DOMAIN = `mail-${status}.example.org`;
    globalThis.fetch.mock.mockImplementation(async () => Response.json({ domain: { state: "unverified" } }, { status }));
    const response = await signup.GET(new Request(endpoint));
    assert.deepEqual(await response.json(), { enabled });
  }
});

test("send failures distinguish unavailable credentials from temporary errors without logging addresses", async t => {
  setup(t);
  const errors = t.mock.method(console, "error", () => {});
  for (const [status, expected] of [[401, 503], [403, 503], [404, 503], [500, 502]]) {
    globalThis.fetch.mock.mockImplementation(async () => new Response(fields.email, { status }));
    const response = await post(fields);
    assert.equal(response.status, expected);
    assert.equal(await response.text(), "");
    assert.deepEqual(errors.mock.calls.at(-1).arguments, ["Newsletter Mailgun", "send", status]);
  }
});
