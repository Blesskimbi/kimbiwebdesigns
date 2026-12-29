/**
 * Asserts how the built site will route, by reading the real vercel.json and
 * dist/ and following Vercel's order of evaluation: redirects, then rewrites,
 * then the filesystem, then the 404 handler.
 *
 * Why this exists. For most of the site's life vercel.json rewrote *every*
 * unmatched URL to /index.html, so a made-up address answered with the
 * homepage's prerendered markup under an HTTP 200. To Google that is not a
 * missing page, it is an unlimited supply of duplicate homepages. The December
 * 2026 audit found it by requesting an address that never existed and getting
 * the homepage back.
 *
 * The fix is one line of configuration, which makes it exactly the kind of fix
 * that gets undone by the next person who adds a client-only route and reaches
 * for a catch-all. This runs at the end of every build so that undoing it fails
 * loudly instead of quietly costing the site its crawl budget again.
 *
 * It is a simulation, not Vercel, so it cannot prove the response status on the
 * live edge — only a deployment does that. What it does prove is the part that
 * was broken: that unknown URLs resolve to the 404 page and not to the
 * homepage, that real routes still resolve to their own files, and that
 * /dashboard still reaches the SPA shell.
 *
 * The 200-expecting cases are sampled from the generated sitemap rather than
 * hardcoded, so adding or retiring a page cannot fail the build on its own.
 *
 * Usage: node scripts/verify-routing.mjs   (runs after prerender)
 */
import { readFileSync, existsSync, statSync } from "fs";
import { join, resolve } from "path";
import { fileURLToPath } from "url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const rootDir = resolve(__dirname, "..");
const distDir = join(rootDir, "dist");

if (!existsSync(join(distDir, "index.html"))) {
  console.error("[verify-routing] dist/index.html not found — run the build first.");
  process.exit(1);
}

const cfg = JSON.parse(readFileSync(join(rootDir, "vercel.json"), "utf-8"));

/** Vercel path patterns: ":param*" spans segments, ":param" spans one. */
const toRegex = (source) =>
  new RegExp(
    "^" +
      source
        .replace(/[.+?^${}()|[\]\\]/g, "\\$&")
        .replace(/:[A-Za-z0-9_]+\*/g, ".*")
        .replace(/:[A-Za-z0-9_]+/g, "[^/]+") +
      "/?$",
  );

function resolveUrl(url) {
  const path = url.split("?")[0];

  for (const r of cfg.redirects ?? []) {
    if (toRegex(r.source).test(path)) {
      return { status: r.permanent ? 308 : 307, to: r.destination };
    }
  }

  let target = path;
  for (const r of cfg.rewrites ?? []) {
    if (toRegex(r.source).test(path)) {
      target = r.destination;
      break;
    }
  }

  const file = join(distDir, target);
  if (existsSync(file) && statSync(file).isFile()) {
    return { status: 200, file: target };
  }
  if (existsSync(join(file, "index.html"))) {
    return { status: 200, file: `${target.replace(/\/$/, "")}/index.html` };
  }
  if (existsSync(join(distDir, "404.html"))) {
    return { status: 404, file: "/404.html" };
  }
  return { status: 404, file: null };
}

/* ── Cases ──────────────────────────────────────────────────────────────── */

// Addresses that must not exist. The first is the shape the audit used.
const MUST_404 = [
  "/this-page-does-not-exist/",
  "/blog/no-such-post/",
  "/projects/no-such-project/",
  "/web-designer-in-nowhere/",
];

// Every URL the sitemap advertises must actually resolve. A sitemap entry that
// 404s is worse than no entry: it is a promise to Google that breaks.
const sitemap = readFileSync(join(distDir, "sitemap.xml"), "utf-8");
const MUST_200 = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map((m) => m[1].replace(/^https?:\/\/[^/]+/, ""))
  // Project pages come from Supabase, so a local build without the env set
  // lists none and this is simply empty — no reason to fail.
  .filter(Boolean);

// The rewrites that are supposed to remain.
const MUST_REWRITE = ["/dashboard/", "/dashboard/posts/"];

const failures = [];
const warnings = [];

for (const url of MUST_404) {
  const r = resolveUrl(url);
  if (r.status !== 404) failures.push(`${url} — expected 404, got ${r.status} (${r.file ?? r.to})`);
}

for (const url of MUST_200) {
  const r = resolveUrl(url);
  if (r.status === 200) continue;

  // A sitemap entry that redirects is untidy but not broken, and it is the
  // expected state for a retired post between two deploys: the 301 has to ship
  // before the post is unpublished, or the URL soft-404s in the gap. The
  // sitemap keeps listing it until the database says it is no longer
  // published, which is a separate step. Warn, do not fail — the first real
  // build on Vercel hit exactly this and stopped a deploy that was fine.
  if (r.status === 307 || r.status === 308) {
    warnings.push(`${url} — still in the sitemap but redirects to ${r.to}`);
    continue;
  }

  // A sitemap entry that 404s is a different matter. That is a promise to
  // Google that breaks when it is followed.
  failures.push(`${url} — in the sitemap but resolves ${r.status} (${r.file ?? r.to})`);
}

for (const url of MUST_REWRITE) {
  const r = resolveUrl(url);
  if (r.status !== 200 || r.file !== "/index.html") {
    failures.push(`${url} — expected the SPA shell, got ${r.status} ${r.file ?? r.to}`);
  }
}

for (const r of cfg.redirects ?? []) {
  const got = resolveUrl(r.source);
  if (got.status !== 308 && got.status !== 307) {
    failures.push(`${r.source} — declared as a redirect but resolves ${got.status}`);
  }
}

// The specific regression: unknown URLs answering with the homepage's bytes.
const unknown = resolveUrl("/this-page-does-not-exist/");
const served = unknown.file ? readFileSync(join(distDir, unknown.file), "utf-8") : "";
if (served === readFileSync(join(distDir, "index.html"), "utf-8")) {
  failures.push(
    "an unknown URL serves the homepage's exact HTML — the catch-all rewrite is back",
  );
}
if (!/noindex/.test(served)) {
  failures.push("dist/404.html is not marked noindex");
}

/* ── Report ─────────────────────────────────────────────────────────────── */

if (warnings.length > 0) {
  console.warn(`[verify-routing] ${warnings.length} warning(s):`);
  warnings.forEach((w) => console.warn(`  ⚠ ${w}`));
}

if (failures.length > 0) {
  console.error(`[verify-routing] ${failures.length} failure(s):`);
  failures.forEach((f) => console.error(`  ✗ ${f}`));
  process.exit(1);
}

console.log(
  `[verify-routing] OK — ${MUST_404.length} unknown URLs 404, ` +
    `${MUST_200.length - warnings.length}/${MUST_200.length} sitemap URLs serve a page, ` +
    `${MUST_REWRITE.length} dashboard paths reach the shell, ${(cfg.redirects ?? []).length} redirect(s) fire.`,
);
