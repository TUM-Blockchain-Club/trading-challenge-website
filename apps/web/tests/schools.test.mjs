import assert from "node:assert/strict";
import test from "node:test";
import { findSchools } from "../src/lib/schools.ts";

test("abbreviations and local spellings find the full name", () => {
  for (const query of ["tum", " T.U.M. ", "TU Munchen", "Technische Universität München"]) {
    assert.equal(findSchools(query)[0].name, "Technical University of Munich");
  }
  assert.equal(findSchools("tue")[0].name, "Eindhoven University of Technology");
  assert.equal(findSchools("lmu")[0].name, "Ludwig Maximilian University of Munich");
  assert.equal(findSchools("vse")[0].name, "Prague University of Economics and Business");
});

test("shared abbreviations offer multiple choices and unknown names stay unmatched", () => {
  assert.deepEqual(findSchools("VU").slice(0, 2).map(s => s.country), ["LT", "NL"]);
  assert.deepEqual(findSchools("Example Academy"), []);
  assert.deepEqual(findSchools(" "), []);
});
