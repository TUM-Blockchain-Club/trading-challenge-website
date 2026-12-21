import assert from "node:assert/strict";
import test from "node:test";
import { parseSignup, readConfirmation, sendConfirmation, subscribe } from "../src/lib/newsletter.ts";

const config = {
  apiKey: "example", domain: "example.org", list: "challenge@example.org",
  from: "updates@example.org", origin: "https://example.org", secret: "test".repeat(10),
};
const signup = { firstName: "Zoë", lastName: "Öztürk", school: "Example College", email: "test@example.org" };

test("only four trimmed fields are accepted, including unlisted schools", () => {
  assert.deepEqual(parseSignup({ ...signup, school: " Example College ", source: "other" }), signup);
  assert.equal(parseSignup(null), null);
  assert.equal(parseSignup({}), null);
  for (const invalid of [{ firstName: " " }, { school: "s".repeat(181) }, { lastName: 7 }, { email: "a@b.c,x@y.z" }]) {
    assert.equal(parseSignup({ ...signup, ...invalid }), null);
  }
});

test("only confirmation writes the four fields to the designated Mailgun list", async t => {
  const requests = [];
  t.mock.method(globalThis, "fetch", async (url, options) => {
    requests.push({ url, fields: Object.fromEntries(options.body) });
    return new Response();
  });
  await sendConfirmation(config, signup);
  assert.equal(requests.length, 1);
  assert.equal(requests[0].url, "https://api.eu.mailgun.net/v3/example.org/messages");
  const link = new URL(requests[0].fields.text.split("\n\n")[2]);
  assert.equal(link.origin, config.origin);
  assert.ok(!link.href.includes("Example"));
  const token = link.searchParams.get("token");
  assert.equal(readConfirmation(config, "invalid"), null);
  assert.equal(readConfirmation({ ...config, list: "other@example.org" }, token), null);
  const confirmed = readConfirmation(config, token);
  await subscribe(config, confirmed);
  assert.equal(requests[1].url, "https://api.eu.mailgun.net/v3/lists/challenge%40example.org/members");
  const { address, name, vars } = requests[1].fields;
  assert.equal(address, signup.email);
  assert.equal(name, "Zoë Öztürk");
  const member = JSON.parse(vars);
  assert.equal(member.school, signup.school);
  assert.equal(member.doubleOptIn, true);
  assert.equal(member.source, "trading-challenge-2027");
  t.mock.method(Date, "now", () => Date.parse(member.requestedAt) + 48 * 3600000);
  assert.equal(readConfirmation(config, token), null);
});
