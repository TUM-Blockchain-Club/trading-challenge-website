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
  assert.deepEqual(await signup.GET(new Request(endpoint)).json(), { enabled: false });
  assert.equal((await post(fields)).status, 503);
  assert.equal(requests.length, 0);
});

test("allow one trailing slash and direct aliases to the configured HTTPS signup page", async t => {
  const requests = setup(t);
  process.env.TRADING_NEWSLETTER_ORIGIN = " " + origin + "/\n";
  const available = signup.GET(new Request(endpoint));
  assert.equal(available.headers.get("cache-control"), "no-store");
  assert.deepEqual(await available.json(), { enabled: true });
  const alias = "https://preview.example.org/api/newsletter";
  assert.deepEqual(await signup.GET(new Request(alias)).json(), {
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
    assert.deepEqual(await signup.GET(new Request(endpoint)).json(), { enabled: false });
  }
  assert.equal(requests.length, 0);
});
