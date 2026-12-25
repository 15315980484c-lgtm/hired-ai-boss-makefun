import { test } from "node:test";
import assert from "node:assert/strict";
import { LINE } from "./main.ts";

test("LINE is a single line of 1-200 characters", () => {
  assert.equal(typeof LINE, "string");
  assert.ok(LINE.length >= 1, `LINE is empty`);
  assert.ok(LINE.length <= 200, `LINE is ${LINE.length} chars, over the 200 limit`);
  assert.ok(!LINE.includes("\n"), "LINE must not contain a newline");
  assert.ok(!LINE.includes("\r"), "LINE must not contain a carriage return");
});
