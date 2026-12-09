import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { assertLockedHtml, CSP_META } from "./check-csp.mjs";

const source = readFileSync(new URL("../index.html", import.meta.url), "utf8");

test("the source HTML retains the browser lock", () => {
  assert.doesNotThrow(() => assertLockedHtml(source));
});

test("removing the policy fails the release guard", () => {
  assert.throws(() => assertLockedHtml(source.replace(CSP_META, "")), /CSP must be first/);
});

test("allowing same-origin connections fails the release guard", () => {
  assert.throws(() => assertLockedHtml(source.replace("connect-src 'none'", "connect-src 'self'")), /CSP must be first/);
});

test("moving the policy behind another head element fails the release guard", () => {
  assert.throws(() => assertLockedHtml(source.replace(CSP_META, `<title>Earlier</title>${CSP_META}`)), /CSP must be first/);
});

test("an inline script fails the release guard", () => {
  const changed = source.replace("</body>", "<script>void 0;</script></body>");
  assert.throws(() => assertLockedHtml(changed), /inline scripts are forbidden/);
});

test("a remote script fails the release guard", () => {
  const changed = source.replace("/src/main.tsx", "https://outside.invalid/app.js");
  assert.throws(() => assertLockedHtml(changed), /script must be same-origin/);
});

test("a duplicate policy fails the release guard", () => {
  assert.throws(() => assertLockedHtml(source.replace(CSP_META, CSP_META + CSP_META)), /expected one CSP/);
});
