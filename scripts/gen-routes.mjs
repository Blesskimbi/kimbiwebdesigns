/**
 * Post-build route HTML generator.
 *
 * Without this, every URL serves the same dist/index.html, so the raw HTML of
 * /blog/some-post carries the HOMEPAGE's canonical, title and description.
 * A canonical pointing every page at the homepage tells crawlers those pages
 * are duplicates and should not be indexed separately — react-helmet-async only
 * corrects it after JavaScript runs, which not every crawler does.
 *
 * This writes dist/<route>/index.html for every known route, copying the built
 * index.html and rewriting just the <head> tags. No browser required, unlike
 * the Playwright prerender this replaces — that could not run in Vercel's build
 * image (missing libnspr4).
 *
 * Body content is still client-rendered; this fixes the metadata only.
 *
 * Usage: node scripts/gen-routes.mjs   (runs after vite build)
 */
import { createClient } from "@supabase/supabase-js";
import { STATIC_SCHEMAS, blogSchemas, projectSchemas } from "./schema.mjs";
import { cities, cityPath } from "../src/data/cities.mjs";
import { ALL_READING_SLUGS } from "../src/data/related-reading.mjs";
import { AD_CLIENT } from "../src/data/adsense.mjs";
import matter from "gray-matter";
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from "fs";
import { join, resolve } from "path";
import { fileURLToPath } from "url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const rootDir = resolve(__dirname, "..");
const distDir = resolve(rootDir, "dist");
const BASE = "https://blesskimbi.com";
const OG_IMAGE = `${BASE}/og-image.png`;

/** Escape a raw string for use inside an HTML attribute or text node. */
const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/**
 * Turns a stored image reference into an absolute URL, or falls back.
 *
 * Covers arrive two ways: a site-relative path typed into the editor, and a
 * full Supabase storage URL when the cover is uploaded through the dashboard.
 * Only the first needs the domain in front of it.
 */
function absoluteImage(value) {
  if (!value) return OG_IMAGE;
  return /^https?:\/\//i.test(value) ? value : `${BASE}${value}`;
}

/**
 * Real pixel dimensions of a built image, read from its header.
 *
 * index.html hardcodes og:image:width 1200 and height 630 for the site's own
 * card. Every blog post overrides og:image with its own artwork, which is not
 * 1200x630, so those tags were describing a different file. Scrapers that trust
 * the declared size lay the card out wrong. PNG and JPEG cover everything in
 * public/.
 *
 * Returns null for anything not served from this domain, such as a cover in
 * Supabase storage, because there is no local file to measure.
 */
function imageSize(url) {
  const local = url.startsWith(BASE) ? url.slice(BASE.length) : null;
  if (!local) return null;

  const path = join(distDir, local);
  if (!existsSync(path)) return null;

  const b = readFileSync(path);

  // PNG: IHDR width/height are big-endian at bytes 16 and 20.
  if (b.length > 24 && b.slice(1, 4).toString() === "PNG") {
    return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  }

  // JPEG: walk the segment markers to the frame header that carries the size.
  if (b.length > 4 && b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    while (i < b.length - 9) {
      if (b[i] !== 0xff) { i += 1; continue; }
      const marker = b[i + 1];
      // SOF0..SOF15, excluding the non-frame markers in that range.
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) };
      }
      i += 2 + b.readUInt16BE(i + 2);
    }
  }

  return null;
}

/**
 * A project page <title> that fits.
 *
 * Returns "<name> | Web Design Project by Bless Kimbi" when that lands inside
 * the 60 characters Google will show, and drops to "<name> | Project by Bless
 * Kimbi" when it does not, so the project's own name is never the part that
 * gets cut.
 */
const TITLE_LIMIT = 60;
const projectTitle = (name) => {
  const full = `${name} | Web Design Project by Bless Kimbi`;
  return full.length <= TITLE_LIMIT ? full : `${name} | Project by Bless Kimbi`;
};

/** YYYY-MM-DD, which is what schema.org dates and <lastmod> both want. */
const isoDate = (value) => {
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d.toISOString().split("T")[0];
};

/** Approximate word count, used for BlogPosting wordCount / timeRequired. */
const wordCount = (text) => (text ? text.trim().split(/\s+/).length : 0);

/**
 * Posts store FAQs as [{ q, a }] in both Supabase (JSONB) and frontmatter, but
 * a hand-edited post can leave the field null or shaped wrong — drop anything
 * that is not a usable pair rather than emitting broken FAQ markup.
 */
const normaliseFaqs = (raw) =>
  Array.isArray(raw) ? raw.filter((f) => f && typeof f.q === "string" && typeof f.a === "string") : [];

/* ── Breadcrumbs ────────────────────────────────────────────────────────── */

/** Segments whose slug does not titleize into a presentable label. */
const CRUMB_LABELS = {
  "seo-company-in-cameroon": "SEO Company in Cameroon",
  "ecommerce-website-design-in-cameroon": "E-commerce Website Design in Cameroon",
  "social-media-management": "Social Media Management",
  "mobile-app-development": "Mobile App Development",
  "tech-content-creator-cameroon": "Tech Content Creator in Cameroon",
  "ui-ux-design": "UI/UX Design",
  "terms-of-service": "Terms of Service",
};

const titleize = (seg) =>
  CRUMB_LABELS[seg] ??
  seg.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");

/**
 * BreadcrumbList JSON-LD for one route.
 *
 * Emitted into the raw HTML rather than through Helmet so crawlers that never
 * execute JavaScript still see the trail. `crumb` names the leaf where the slug
 * would not read well on its own — blog posts and projects pass their title.
 */
function buildBreadcrumbs(path, crumb) {
  const segments = path.split("/").filter(Boolean);
  if (segments.length === 0) return null; // homepage: a one-item trail says nothing

  const crumbs = [{ name: "Home", item: `${BASE}/` }];
  segments.forEach((seg, i) => {
    const isLeaf = i === segments.length - 1;
    crumbs.push({
      name: isLeaf && crumb ? crumb : titleize(seg),
      item: `${BASE}/${segments.slice(0, i + 1).join("/")}/`,
    });
  });

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: c.item,
    })),
  };
}

/* ── Route sources ──────────────────────────────────────────────────────── */

/**
 * Static pages: read each page's own Helmet block. The canonical href in the
 * source IS the route, so the page file stays the single source of truth and
 * this never drifts from what the app renders.
 * Values here are already HTML-escaped in the JSX, so they are not re-escaped.
 */
function getStaticRoutes() {
  const pagesDir = join(rootDir, "src", "pages");
  const routes = [];

  for (const file of readdirSync(pagesDir).filter((f) => f.endsWith(".tsx"))) {
    const src = readFileSync(join(pagesDir, file), "utf-8");

    const canonical = src.match(/rel="canonical"\s+href="([^"]+)"/)?.[1];
    const title = src.match(/<title>([\s\S]*?)<\/title>/)?.[1];
    const description = src.match(/<meta\s+name="description"\s+content="([^"]*)"/)?.[1];
    if (!canonical || !title) continue;

    const path = canonical.replace(BASE, "") || "/";
    // Detail pages build their canonical from a slug at runtime; skip them here.
    if (path.includes("${") || path.includes("{")) continue;

    const image = src.match(/property="og:image"\s+content="([^"]+)"/)?.[1] ?? OG_IMAGE;
    routes.push({
      path,
      title,
      description: description ?? "",
      image,
      // Only /connect/ sets this today (profile). Left undefined, the route
      // keeps the template's og:type, which is "website" — right for
      // everything else on the site.
      ogType: src.match(/property="og:type"\s+content="([^"]+)"/)?.[1],
      schemas: STATIC_SCHEMAS[path] ?? [],
      source: file,
    });
  }

  return routes;
}

/**
 * Location pages share one React component, so there is no per-city .tsx file
 * for getStaticRoutes to read a canonical out of. They are enumerated here from
 * the same data the pages render.
 */
function getCityRoutes() {
  return cities.map((city) => {
    const path = cityPath(city.slug);
    return {
      path,
      title: esc(city.title),
      description: esc(city.description),
      image: OG_IMAGE,
      crumb: `Web Designer in ${city.name}`,
      schemas: STATIC_SCHEMAS[path] ?? [],
      source: "cities.mjs",
    };
  });
}

/**
 * Posts come from the database. The posts/*.md files are kept as a fallback
 * so a Supabase outage during a build degrades to the last committed content
 * rather than dropping every blog URL out of the site.
 */
async function getBlogRoutes() {
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.VITE_SUPABASE_ANON_KEY;

  if (url && key) {
    const supabase = createClient(url, key);
    const { data, error } = await supabase
      .from("posts")
      .select(
        "slug, title, seo_title, meta_description, excerpt, image_url, tags, faqs, content, published_at, updated_at",
      )
      .eq("status", "published");

    if (!error && data?.length) {
      return data.map((p) => {
        const path = `/blog/${p.slug}/`;
        // image_url holds either a site-relative path (/blog-post.png) or a
        // full URL, because the dashboard uploads covers to Supabase storage
        // and stores the absolute link. Prefixing the domain unconditionally
        // turned those into https://blesskimbi.com/https://xyz.supabase.co/...
        // and every share preview fell back to the generic OG image.
        const image = absoluteImage(p.image_url);
        const date = p.published_at ? isoDate(p.published_at) : null;

        return {
          path,
          title: esc(p.seo_title || p.title || p.slug),
          description: esc(p.meta_description || p.excerpt || ""),
          image,
          // Raw, not esc()'d: these go into JSON-LD, not an HTML attribute.
          crumb: p.title || p.slug,
          schemas: blogSchemas({
            path,
            title: p.title || p.slug,
            description: p.meta_description || p.excerpt || "",
            image,
            imageSize: imageSize(image),
            date,
            modified: p.updated_at ? isoDate(p.updated_at) : date,
            tags: p.tags ?? [],
            wordCount: wordCount(p.content),
            faqs: normaliseFaqs(p.faqs),
          }),
          source: "supabase",
        };
      });
    }
    console.warn(
      `[gen-routes] Falling back to posts/*.md — ${error ? error.message : "no published posts returned"}`,
    );
  } else {
    console.warn("[gen-routes] Supabase env not set — falling back to posts/*.md");
  }

  const postsDir = join(rootDir, "posts");
  if (!existsSync(postsDir)) return [];

  return readdirSync(postsDir)
    .filter((f) => f.endsWith(".md"))
    // The filename is carried alongside the parsed front matter because it is
    // the slug fallback for a post that does not name one.
    .map((f) => ({ f, ...matter(readFileSync(join(postsDir, f), "utf-8")) }))
    // An unpublished draft must not get a URL. The Supabase path above already
    // filters on status; this fallback did not, so a draft committed to
    // posts/*.md would have been given a route and a sitemap entry on any
    // build where Supabase was unreachable.
    .filter(({ data }) => data.status !== "draft")
    .map(({ f, data, content }) => {
      const slug = data.slug || f.replace(".md", "");
      const title = data.seoTitle || data.title || slug;
      const description = data.metaDescription || data.description || data.excerpt || "";
      const image = data.imageUrl ? `${BASE}${data.imageUrl}` : OG_IMAGE;
      const path = `/blog/${slug}/`;
      const date = data.date ? isoDate(data.date) : null;

      return {
        path,
        title: esc(title),
        description: esc(description),
        image,
        crumb: data.title || slug,
        schemas: blogSchemas({
          path,
          title: data.title || slug,
          description,
          image,
          date,
          modified: date,
          tags: data.tags ?? [],
          wordCount: wordCount(content),
          faqs: normaliseFaqs(data.faqs),
        }),
        source: f,
      };
    });
}

async function getProjectRoutes() {
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.VITE_SUPABASE_ANON_KEY;

  if (!url || !key) {
    console.warn("[gen-routes] Supabase env not set — skipping /projects/{slug}");
    return [];
  }

  const supabase = createClient(url, key);
  const { data, error } = await supabase
    .from("projects")
    .select("slug, title, description, cover_image, tags, live_url, client_name, completed_date")
    .eq("hidden", false);

  if (error) {
    console.warn("[gen-routes] Supabase error:", error.message);
    return [];
  }

  return (data ?? []).map((p) => {
    const path = `/projects/${p.slug}/`;
    // Same two shapes as post covers. This previously discarded a relative
    // path and fell back to the generic OG image instead of prefixing it.
    const image = absoluteImage(p.cover_image);

    return {
      path,
      // Google truncates a <title> around 60 characters, and the suffix is 36
      // of them. Two of the 33 projects overflowed — "New Havard Bilingual
      // School" at 63 and "Kenya Gardens Landscaping" at 61 — losing the end of
      // the line in results. Shortening the boilerplate rather than renaming
      // the client fixes it: the full form keeps the "web design" keyword on
      // the 31 titles it fits, and the short form takes over only where it
      // would otherwise be cut off.
      title: esc(projectTitle(p.title)),
      description: esc(p.description ?? ""),
      image,
      crumb: p.title,
      schemas: projectSchemas({
        path,
        title: p.title,
        description: p.description ?? "",
        image,
        tags: p.tags ?? [],
        liveUrl: p.live_url ?? null,
        clientName: p.client_name ?? null,
        completedDate: p.completed_date ? isoDate(p.completed_date) : null,
      }),
      source: "supabase",
    };
  });
}

/* ── Head rewriting ─────────────────────────────────────────────────────── */

function buildHtml(template, { path, title, description, image, crumb, schemas, ogType }) {
  const url = `${BASE}${path}`;
  const size = imageSize(image);

  const swaps = [
    [/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`],
    [/(<meta\s+name="description"\s+content=")[^"]*(")/i, `$1${description}$2`],
    [/(<link\s+rel="canonical"\s+href=")[^"]*(")/i, `$1${url}$2`],
    [/(<meta\s+property="og:url"\s+content=")[^"]*(")/i, `$1${url}$2`],
    [/(<meta\s+property="og:title"\s+content=")[^"]*(")/i, `$1${title}$2`],
    [/(<meta\s+property="og:description"\s+content=")[^"]*(")/i, `$1${description}$2`],
    [/(<meta\s+property="og:image"\s+content=")[^"]*(")/i, `$1${image}$2`],
    ...(ogType ? [[/(<meta\s+property="og:type"\s+content=")[^"]*(")/i, `$1${ogType}$2`]] : []),
    // When the size is known, state it. When it is not, delete the tags rather
    // than leaving the template's 1200x630 behind: those numbers describe the
    // site's own card, and inheriting them for a Supabase-hosted cover of some
    // other shape tells scrapers a size the file does not have.
    ...(size
      ? [
          [/(<meta\s+property="og:image:width"\s+content=")[^"]*(")/i, `$1${size.width}$2`],
          [/(<meta\s+property="og:image:height"\s+content=")[^"]*(")/i, `$1${size.height}$2`],
        ]
      : [
          [/\s*<meta\s+property="og:image:width"\s+content="[^"]*"\s*\/?>/i, ""],
          [/\s*<meta\s+property="og:image:height"\s+content="[^"]*"\s*\/?>/i, ""],
        ]),
    [/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/i, `$1${title}$2`],
    [/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/i, `$1${description}$2`],
    [/(<meta\s+name="twitter:image"\s+content=")[^"]*(")/i, `$1${image}$2`],
    // The hero preload in the template is the homepage's LCP image. Every other
    // route inherits the template, so without this they would each spend a
    // high-priority connection on a file they never render.
    [/\s*<link\s+rel="preload"\s+as="image"\s+href="\/bless-kimbi-portrait\.png\.webp"[^>]*>/i, ""],
  ];

  const html = swaps.reduce((acc, [re, to]) => acc.replace(re, to), template);

  const breadcrumbs = buildBreadcrumbs(path, crumb);
  const blocks = [...(schemas ?? []), ...(breadcrumbs ? [breadcrumbs] : [])];
  if (blocks.length === 0) return html;

  // Escaping "<" stops a stray angle bracket in a title or answer from closing
  // the script element early.
  const tags = blocks
    .map((block) => {
      const json = JSON.stringify(block, null, 2).replace(/</g, "\\u003c");
      return `  <script type="application/ld+json">\n${json}\n    </script>`;
    })
    .join("\n");

  return html.replace("</head>", `${tags}\n  </head>`);
}

function writeRoute(path, html) {
  const outDir = join(distDir, path);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "index.html"), html);
}

/* ── Main ───────────────────────────────────────────────────────────────── */

const templatePath = join(distDir, "index.html");
if (!existsSync(templatePath)) {
  console.error("[gen-routes] dist/index.html not found — run vite build first.");
  process.exit(1);
}

const template = readFileSync(templatePath, "utf-8");

const routes = [
  ...getStaticRoutes(),
  ...getCityRoutes(),
  ...(await getBlogRoutes()),
  ...(await getProjectRoutes()),
].filter((r) => r.path !== "/"); // the homepage template is already correct

const seen = new Set();
let written = 0;
const issues = [];

// City pages link to named project pages by slug. The slugs live in
// cities.mjs, the projects live in Supabase, and nothing connects the two — so
// hiding or renaming a project would quietly leave a dead link on a location
// page. Check them against the routes actually being written. Skipped when
// Supabase is unreachable, since then no project routes exist to check against
// and every slug would report as missing.
// `r.path !== "/projects/"` matters: the listing page starts with the same
// prefix, so without it the set is never empty and the check runs against a
// set holding only the index — reporting every real project as missing.
const projectPaths = new Set(
  routes.filter((r) => r.path.startsWith("/projects/") && r.path !== "/projects/").map((r) => r.path),
);
if (projectPaths.size > 0) {
  for (const city of cities) {
    for (const { slug } of city.work ?? []) {
      if (!projectPaths.has(`/projects/${slug}/`)) {
        issues.push(`${cityPath(city.slug)} — links to /projects/${slug}/, which is not a published project`);
      }
    }
  }
}

// Same guard for the "Related reading" links the service and location pages
// carry. These point at posts by slug from src/data/related-reading.mjs, and
// unpublishing a post — which is how a merged post is retired — would
// otherwise leave the links behind on six service pages at once.
const blogPaths = new Set(
  routes.filter((r) => r.path.startsWith("/blog/") && r.path !== "/blog/").map((r) => r.path),
);
if (blogPaths.size > 0) {
  for (const slug of ALL_READING_SLUGS) {
    if (!blogPaths.has(`/blog/${slug}/`)) {
      issues.push(`related-reading.mjs — links to /blog/${slug}/, which is not a published post`);
    }
  }
}

for (const route of routes) {
  if (seen.has(route.path)) continue;
  seen.add(route.path);

  const html = buildHtml(template, route);

  if (!html.includes(`href="${BASE}${route.path}"`)) {
    issues.push(`${route.path} — canonical not rewritten`);
  }
  if (!route.description) {
    issues.push(`${route.path} — no description (from ${route.source})`);
  }

  // A post can name an image that has not been committed yet. Publishing writes
  // to the database, which fires the deploy hook immediately, so the build can
  // run before the file lands and the page ships a broken image. Catch it here
  // rather than in someone's browser.
  if (route.image && route.image.startsWith(BASE)) {
    const asset = join(distDir, route.image.slice(BASE.length));
    if (!existsSync(asset)) {
      issues.push(
        `${route.path} — image not found: ${route.image.slice(BASE.length)} (from ${route.source})`,
      );
    }
  }

  writeRoute(route.path, html);
  written += 1;
  console.log(`  ✓ ${route.path}`);
}

console.log(`[gen-routes] Wrote ${written} route pages (+ homepage from vite).`);

/* ── 404 ────────────────────────────────────────────────────────────────── */

// A real "not found" page, which the site did not have. src/pages/NotFound.tsx
// has existed all along, but vercel.json rewrote every unmatched URL to
// /index.html, so a made-up address answered with the HOMEPAGE's prerendered
// markup under an HTTP 200. To Google that is not a 404, it is a second copy of
// the homepage on an infinite number of URLs. The rewrite is now scoped to
// /dashboard, and Vercel serves dist/404.html — with a genuine 404 status — for
// everything else that does not resolve to a file.
//
// Two files are written from one build:
//   dist/404/index.html  so prerender.mjs discovers it like any other route
//                        and fills #root with the real NotFound markup
//   dist/404.html        the copy Vercel actually serves, which prerender
//                        overwrites from the filled version once it has run
//
// Writing the second one here as well means a build where prerender is skipped
// (no Chromium, as happens in some containers) still ships a working 404 that
// renders client-side, rather than no 404 page at all.
const notFoundHtml = (() => {
  const title = "404 Not Found | Bless Kimbi";
  const description =
    "This page does not exist. Try the homepage, the projects, or get in touch.";

  let html = buildHtml(template, {
    path: "/404/",
    title,
    description,
    image: OG_IMAGE,
    schemas: [],
  });

  // A 404 must not be indexed, must not claim a canonical of its own, and must
  // not carry a breadcrumb trail to a page that is not there.
  html = html
    .replace(
      /(<meta\s+name="(?:robots|googlebot|bingbot)"\s+content=")[^"]*(")/gi,
      "$1noindex, follow$2",
    )
    .replace(/\s*<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, "")
    // Matched with a guard that forbids crossing a closing tag before
    // "BreadcrumbList" is seen. Without it the lazy match starts at the
    // template's first JSON-LD block (LocalBusiness) and swallows the Person
    // and WebSite blocks on its way to the breadcrumb.
    .replace(
      /\s*<script type="application\/ld\+json">(?:(?!<\/script>)[\s\S])*?BreadcrumbList[\s\S]*?<\/script>/i,
      "",
    );

  return html;
})();

writeRoute("/404/", notFoundHtml);
writeFileSync(join(distDir, "404.html"), notFoundHtml);
console.log("  ✓ /404/ (and dist/404.html)");

/* ── ads.txt ────────────────────────────────────────────────────────────── */

// AdSense refuses to serve on a domain whose /ads.txt does not name the
// publisher, and reports the site as "unauthorised" until it does. Generated
// rather than committed as a static file in public/ so the publisher ID has
// one home — src/data/adsense.mjs, the same one the ad components read — and
// cannot drift from what the page tags actually claim. The f08c… value is
// Google's own fixed certification authority ID, identical for every
// publisher.
const pub = AD_CLIENT.replace(/^ca-/, "");
writeFileSync(join(distDir, "ads.txt"), `google.com, ${pub}, DIRECT, f08c47fec0942fa0
`);
console.log(`[gen-routes] Wrote ads.txt for ${pub}.`);

if (issues.length > 0) {
  console.warn(`[gen-routes] ${issues.length} issue(s):`);
  issues.forEach((i) => console.warn(`  ⚠ ${i}`));
}
