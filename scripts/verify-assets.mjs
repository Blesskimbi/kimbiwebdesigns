/**
 * Asserts that every WebP the built pages actually ask for exists.
 *
 * src/components/OptimisedImage.tsx renders this for any local .png/.jpg:
 *
 *   <picture>
 *     <source srcSet={`${src}.webp`} type="image/webp" />
 *     <img src={src} />
 *   </picture>
 *
 * <picture> commits to the first source whose type the browser supports. If
 * that file 404s it does NOT fall back to the <img> beneath it — it renders
 * nothing. So a missing twin is not a slower image, it is an invisible one.
 *
 * That happened. vite.config.ts carried `skipIfLargerThan: "optimized"`, which
 * correctly declines to write a WebP bigger than the optimised PNG, and the
 * five blog covers whose WebP would have come out 2 to 5 kB larger therefore
 * had no twin and never appeared on the blog. Nothing failed and nothing
 * logged; the images were simply gone.
 *
 * The config no longer skips, so the twins always exist. This exists so that
 * reintroducing the skip, or adding an image through a path that bypasses the
 * imagemin plugin, fails the build instead of silently blanking a page.
 *
 * It reads the prerendered HTML rather than listing the directory, because the
 * question that matters is not "does every file have a twin" — favicons and
 * anything loaded through <link> never go near <picture> — but "is every twin
 * the pages request actually there".
 *
 * Usage: node scripts/verify-assets.mjs   (runs at the end of the build)
 */
import { readdirSync, readFileSync, existsSync } from "fs";
import { join, resolve } from "path";
import { fileURLToPath } from "url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const rootDir = resolve(__dirname, "..");
const distDir = join(rootDir, "dist");

if (!existsSync(join(distDir, "index.html"))) {
  console.error("[verify-assets] dist/index.html not found — run the build first.");
  process.exit(1);
}

/** Every prerendered page. */
function pages(dir = distDir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "assets") continue;
      out.push(...pages(full));
    } else if (entry.name.endsWith(".html")) {
      out.push(full);
    }
  }
  return out;
}

// React renders the srcSet prop as a lowercase srcset attribute.
const SRCSET = /<source[^>]*srcset="([^"]+\.webp)"/gi;

const requested = new Map(); // webp path -> first page that asks for it
for (const page of pages()) {
  const html = readFileSync(page, "utf-8");
  for (const m of html.matchAll(SRCSET)) {
    const path = m[1].split(",")[0].trim().split(" ")[0];
    if (!path.startsWith("/")) continue;
    if (!requested.has(path)) requested.set(path, page);
  }
}

const missing = [...requested].filter(([path]) => !existsSync(join(distDir, path)));

if (missing.length > 0) {
  console.error(
    `[verify-assets] ${missing.length} image(s) are requested as WebP but the file is not ` +
      `there, so <picture> will render them as nothing:`,
  );
  for (const [path, page] of missing) {
    console.error(`  ✗ ${path}  (first asked for by /${page.slice(distDir.length + 1).split("\\").join("/")})`);
  }
  console.error(
    "[verify-assets] Check that makeWebp in vite.config.ts has no skipIfLargerThan option.",
  );
  process.exit(1);
}

console.log(
  `[verify-assets] OK — all ${requested.size} WebP sources requested across ` +
    `${pages().length} pages exist.`,
);
