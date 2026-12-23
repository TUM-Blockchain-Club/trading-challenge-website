import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

// Check the links browsers follow before hydration, on a middle click or when copied.
test("all four Get notified links open the Trading Challenge form", async t => {
  const page = new URL("../.next/server/app/index.html", import.meta.url);
  const html = await readFile(page, "utf8").catch(error => {
    if (error.code !== "ENOENT") throw error;
  });
  if (!html) return t.skip("Run pnpm build first to check the rendered links");

  const links = html.match(/<a\b[^>]*aria-controls="newsletter"[^>]*>/g) ?? [];
  assert.equal(links.length, 4);
  const destinations = links.map(link => link.match(/\bhref="([^"]+)"/)?.[1]);
  assert.deepEqual(destinations, Array(4).fill("https://trading.tum-blockchain.com/#newsletter"));
});
