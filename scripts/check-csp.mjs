import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { resolve, join } from "node:path";
import { pathToFileURL } from "node:url";

// The release contract is intentionally exact. Never relax it for a preview.
export const POLICY = "default-src 'self'; connect-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; frame-src 'none'; worker-src 'none'; object-src 'none'; form-action 'none'; base-uri 'none'";
export const CSP_META = `<meta http-equiv="Content-Security-Policy" content="${POLICY}">`;

/** A build-time guard, not a replacement for a real browser CSP test. */
export function assertLockedHtml(html, name = "HTML") {
  const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head\s*>/i);
  assert.ok(head, `${name}: missing head`);
  assert.ok(head[1].trimStart().startsWith(CSP_META), `${name}: the exact CSP must be first inside head`);
  const policies = html.match(/http-equiv\s*=\s*["']Content-Security-Policy["']/gi) ?? [];
  assert.equal(policies.length, 1, `${name}: expected one CSP declaration`);

  // This project uses ordinary external scripts only: no inline scripts or CDN.
  const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)];
  for (const [, attributes, body] of scripts) {
    const src = attributes.match(/\bsrc\s*=\s*(["'])(.*?)\1/i)?.[2];
    assert.ok(src && !body.trim(), `${name}: inline scripts are forbidden`);
    assert.ok(!/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(src), `${name}: script must be same-origin`);
    const origin = new URL("https://keel.invalid/");
    assert.equal(new URL(src, origin).origin, origin.origin, `${name}: script must be same-origin`);
    assert.ok(!src.includes("\\"), `${name}: ambiguous script path`);
  }
}

function htmlFiles(path) {
  if (statSync(path).isFile()) return /\.html?$/i.test(path) ? [path] : [];
  return readdirSync(path, { withFileTypes: true }).flatMap((entry) => {
    const child = join(path, entry.name);
    return entry.isDirectory() || entry.isFile() ? htmlFiles(child) : [];
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const targets = process.argv.slice(2);
  assert.ok(targets.length, "Pass an HTML file or static output directory");
  const files = targets.flatMap((target) => htmlFiles(resolve(target)));
  assert.ok(files.length, "No HTML pages found to check");
  for (const file of files) assertLockedHtml(readFileSync(file, "utf8"), file);
  console.log(`CSP guard passed for ${files.length} HTML page(s): first in head, connect-src 'none', external same-origin scripts only.`);
}
