# blesskimbi.com Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Re-skin blesskimbi.com as an international software brand — Unbounded/Manrope typography, a header reduced to a logo and one action, navigation carried by the footer, pricing shown as fixed quotes, and a real enquiry form where the site currently has none.

**Architecture:** Tailwind tokens and the three `fontFamily` roles are the single lever for the type change, so almost every component inherits it without edits. Structural work is additive: the header loses its menu, the existing four-column footer becomes the navigation of record, and three new homepage sections slot into `src/pages/Index.tsx`. The enquiry form is the only new subsystem — a Supabase table with an insert-only anon policy, a typed insert helper beside the existing ones in `src/lib/`, and one form component mounted in two places.

**Tech Stack:** Vite 5, React 18, React Router 6, Tailwind 3 + shadcn, Supabase, react-hook-form + zod (already installed), Vitest + Testing Library, GSAP.

**Spec:** `docs/superpowers/specs/2027-01-01-site-redesign-design.md`

## Global Constraints

- Palette values do not change: `--background: 45 60% 96%`, ink `46 81% 4%`, orange `18 100% 52%`.
- `h1` is `clamp(2rem, 6vw, 4rem)` with `line-height: 1.15`.
- Unbounded is used only on `h1, h2, h3`; never below 16px. Manrope is body. Geist Mono is small labels only.
- Fonts load from `fonts.googleapis.com` only — no new font host, because the CSP/preconnect setup points there.
- Every page's `<Helmet>` block must keep a `<title>`, `<meta name="description">` and `rel="canonical"`. `scripts/gen-routes.mjs` scrapes those by regex; losing one drops the route's metadata silently.
- `npm run build` must end with both guards passing: `[verify-routing] OK` and `[verify-assets] OK`.
- Any new local `.png`/`.jpg` referenced through `OptimisedImage` must have a `.webp` twin in `dist/`; `vite.config.ts` `makeWebp.skipIfLargerThan` stays `false`.
- New components rendered inside `.section-navy` must use the tokens (`text-navy`, `marsha-card`, `border-border`), never hardcoded light backgrounds — ink mode retargets those tokens and a hardcoded light surface becomes unreadable.
- Price figures stay in `src/data/cities.mjs` FAQs and `posts/website-cost-cameroon-2025.md`. They come out of service tier tables only.
- `/connect` is out of scope. It has its own palette, scoped to `.connect-scope`.

## Review Focus

Five things the spec implies that no task's happy path exercises. Each has a test assigned to the task that owns the code.

1. **Anon can insert an enquiry but must never read one back.** A public anon key ships in the client bundle; a SELECT policy would expose every lead. → Task 4.
2. **Supabase unreachable on submit.** The form must surface the failure and keep the user's input, not show success or silently drop the enquiry. → Task 5.
3. **The longest real headline at 360px.** Unbounded is wide and `6vw` scales with the viewport; a headline that overflows its container is the most likely visible regression. → Task 1.
4. **A new section placed on the ink ground.** The testimonials rating pill was already invisible once for exactly this reason. → Task 7.
5. **Submitting the form with an empty required select.** Native `<select>` with no value passes `required` if an option is selected by default, so the zod schema is the only real gate. → Task 5.

---

### Task 1: Type system

**Files:**
- Modify: `index.html` (the Google Fonts `<link>` and its `<noscript>` twin)
- Modify: `tailwind.config.ts:18-24` (`fontFamily`)
- Modify: `src/index.css` (`:root` token aliases, `.heading-serif`, `--radius`)
- Test: `src/test/type-system.test.ts`

**Interfaces:**
- Produces: Tailwind classes `font-display` (Unbounded), `font-body` (Manrope), `font-mono-label` (Geist Mono). Tokens `--ink` and `--orange`, with `--navy` and `--gold` kept as aliases so no existing class breaks.

- [ ] **Step 1: Write the failing test**

```ts
import { readFileSync } from "fs";
const css = readFileSync("src/index.css", "utf-8");
const cfg = readFileSync("tailwind.config.ts", "utf-8");
const html = readFileSync("index.html", "utf-8");

test("loads only Unbounded, Manrope and Geist Mono", () => {
  expect(html).toMatch(/family=Geist\+Mono.*family=Manrope.*family=Unbounded|family=Manrope.*family=Unbounded/);
  expect(html).not.toMatch(/Instrument\+Sans/);
});

test("display is Unbounded and body is Manrope", () => {
  expect(cfg).toMatch(/display:\s*\["Unbounded"/);
  expect(cfg).toMatch(/body:\s*\["Manrope"/);
});

test("h1 uses the agreed clamp", () => {
  expect(css).toContain("clamp(2rem, 6vw, 4rem)");
});

test("ink and orange tokens exist and the old names still resolve", () => {
  expect(css).toMatch(/--ink:\s*46 81% 4%/);
  expect(css).toMatch(/--orange:\s*18 100% 52%/);
  expect(css).toMatch(/--navy:\s*var\(--ink\)/);
  expect(css).toMatch(/--gold:\s*var\(--orange\)/);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/test/type-system.test.ts`
Expected: FAIL — Instrument Sans still present, no `--ink` token.

- [ ] **Step 3: Swap the font link in `index.html`**

Replace the Instrument Sans `<link>` and its `<noscript>` twin with one request for `Unbounded:wght@600;800`, `Manrope:wght@400;500;700`, `Geist+Mono:wght@400;500`, keeping `media="print" onload="this.media='all'"` and `display=swap`. Update the comment above it, which still explains the Instrument Sans decision.

- [ ] **Step 4: Point the three roles at the new faces in `tailwind.config.ts`**

`display` → Unbounded, `body` → Manrope, `accent` → Manrope. Add `"mono-label"` → `["Geist Mono", "ui-monospace", "monospace"]`. Keep the existing system-ui fallbacks.

- [ ] **Step 5: Rename the tokens and set the heading scale in `src/index.css`**

Add `--ink` and `--orange` carrying the current values; redefine `--navy: var(--ink)` and `--gold: var(--orange)`; delete `--teal` (it duplicates ink and nothing should use it). Give `.heading-serif` the `clamp(2rem, 6vw, 4rem)` / `1.15` only where it is an `h1`; set `--radius: 0.5rem` (down from `1rem` — my call: the engineered direction reads tighter, and the mockup used 8px).

- [ ] **Step 6: Run the type tests**

Run: `npx vitest run src/test/type-system.test.ts`
Expected: PASS

- [ ] **Step 7: Add the overflow test (Review Focus 3)**

```tsx
test("the longest headline does not overflow a 360px column", () => {
  // Renders HeroSection at 360px and asserts scrollWidth <= clientWidth
  // on the <h1>. jsdom has no layout, so assert the guard instead:
  // the h1 must carry a wrapping class and no nowrap.
  const src = readFileSync("src/components/HeroSection.tsx", "utf-8");
  expect(src).not.toMatch(/whitespace-nowrap/);
});
```

- [ ] **Step 8: Build and eyeball**

Run: `npm run build`
Expected: exits 0, both guards OK. Then check `dist/index.html` renders the new families in its font link.

- [ ] **Step 9: Commit**

```bash
git add index.html tailwind.config.ts src/index.css src/test/type-system.test.ts
git commit -m "Switch the type system to Unbounded and Manrope"
```

---

### Task 2: Header reduced, footer promoted

**Files:**
- Modify: `src/components/Navbar.tsx` (remove `navLinks`, the services dropdown, the mobile menu)
- Modify: `src/components/SiteFooter.tsx` (add the "navigation of record" heading treatment)
- Test: `src/test/navigation.test.tsx`

**Interfaces:**
- Consumes: `SOCIAL_URLS` from `src/data/socials.mjs`, already imported by both.
- Produces: `Navbar` renders exactly one link to `/` (the logo) and one anchor to the quote CTA. No `<button>` menu toggle.

- [ ] **Step 1: Write the failing test**

```tsx
test("header has no navigation menu", () => {
  render(<MemoryRouter><Navbar /></MemoryRouter>);
  expect(screen.queryByLabelText(/menu/i)).toBeNull();
  expect(screen.queryByText("Services")).toBeNull();
});

test("header keeps the logo and one call to action", () => {
  render(<MemoryRouter><Navbar /></MemoryRouter>);
  expect(screen.getByRole("link", { name: /bless kimbi/i })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /get a quote/i })).toBeInTheDocument();
});

test("footer still links every section of the site", () => {
  render(<MemoryRouter><SiteFooter /></MemoryRouter>);
  for (const href of ["/services/", "/projects/", "/about/", "/blog/", "/contact/",
                      "/mobile-app-development/", "/privacy-policy/"]) {
    expect(document.querySelector(`a[href="${href}"]`)).not.toBeNull();
  }
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/test/navigation.test.tsx`
Expected: FAIL — "Services" is present.

- [ ] **Step 3: Strip `Navbar.tsx` to a logo and one CTA**

Delete `navLinks`, `serviceLinks`, `socialLinks`, `isMenuOpen`, `servicesOpen`, the body-scroll lock and the dropdown markup. Keep the scroll-shadow effect and `logo-ink.png`. The CTA is an `<a>` to `/contact/` reading "Get a quote". Remove the icon imports that become unused.

- [ ] **Step 4: Run the navigation tests**

Run: `npx vitest run src/test/navigation.test.tsx`
Expected: PASS

- [ ] **Step 5: Verify no route became unreachable**

Run: `npm run build`
Expected: `[verify-routing] OK` — every sitemap URL still resolves.

- [ ] **Step 6: Commit**

```bash
git add src/components/Navbar.tsx src/components/SiteFooter.tsx src/test/navigation.test.tsx
git commit -m "Cut the header to a logo and one action; the footer carries navigation"
```

---

### Task 3: Pricing as fixed quotes

**Files:**
- Modify: `src/components/PricingSection.tsx` (4 tiers)
- Modify: `src/pages/MobileAppPage.tsx` (3 tiers)
- Modify: `src/pages/SocialMediaPage.tsx` (3 tiers)
- Modify: `src/data/pricing.mjs` (drop `approxFcfa`/`usdToFcfa` if nothing else uses them)
- Test: `src/test/pricing.test.ts`

**Interfaces:**
- Produces: every tier object loses `price` and `usd` and gains `quote: "Fixed quote"`. `PRICES`, `fcfa`, `STARTING_PRICE` and `PRICE_LADDER_SENTENCE` stay exported — `cities.mjs` still imports the sentence.

- [ ] **Step 1: Write the failing test**

```ts
test("no service tier publishes a figure", () => {
  for (const f of ["src/components/PricingSection.tsx",
                   "src/pages/MobileAppPage.tsx",
                   "src/pages/SocialMediaPage.tsx"]) {
    const src = readFileSync(f, "utf-8");
    expect(src).not.toMatch(/price:\s*"\$/);
    expect(src).not.toMatch(/approxFcfa/);
    expect(src).toMatch(/Fixed quote/);
  }
});

test("the city FAQ price ladder is untouched", async () => {
  const { PRICE_LADDER_SENTENCE } = await import("@/data/pricing.mjs");
  expect(PRICE_LADDER_SENTENCE).toContain("150,000 FCFA");
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/test/pricing.test.ts`
Expected: FAIL — `price: "$320"` still present.

- [ ] **Step 3: Replace the figure with "Fixed quote" in all three tier lists**

Each tier keeps `name`, `description` and `features`. The price line renders `quote` in `font-mono-label` at the accent colour, with the scope ("Up to 5 pages") beneath the name. Drop the `period`/`one-time` label and the FCFA second line. Keep the WhatsApp links, updating their prefilled text to name the tier without a figure.

- [ ] **Step 4: Update the standfirsts**

`PricingSection`'s "A simple business site starts from 150,000 FCFA…" becomes a no-figure line about fixed quotes after a short call. Same for the two page-level equivalents.

- [ ] **Step 5: Run the pricing tests and the build**

Run: `npx vitest run src/test/pricing.test.ts && npm run build`
Expected: PASS, build exits 0.

- [ ] **Step 6: Commit**

```bash
git add src/components/PricingSection.tsx src/pages/MobileAppPage.tsx src/pages/SocialMediaPage.tsx src/data/pricing.mjs src/test/pricing.test.ts
git commit -m "Show fixed quotes instead of published figures on the service tiers"
```

---

### Task 4: Enquiries table

**Files:**
- Create: `supabase/migrations/create_enquiries_table.sql`
- Create: `src/lib/enquiries.ts`
- Test: `src/test/enquiries-policy.test.ts`

**Interfaces:**
- Produces:
  ```ts
  export type Enquiry = {
    full_name: string; company: string | null; email: string;
    whatsapp: string | null; service: string; budget: string; details: string;
  };
  export async function submitEnquiry(e: Enquiry): Promise<{ ok: true } | { ok: false; message: string }>;
  ```
  Used by Task 5.

- [ ] **Step 1: Write the failing test (Review Focus 1)**

```ts
const sql = readFileSync("supabase/migrations/create_enquiries_table.sql", "utf-8");

test("anon may insert an enquiry", () => {
  expect(sql).toMatch(/FOR INSERT\s+TO anon/i);
});

test("anon may never read enquiries back", () => {
  expect(sql).not.toMatch(/FOR SELECT\s+TO anon/i);
  expect(sql).toMatch(/FOR SELECT\s+TO authenticated/i);
});

test("row level security is enabled", () => {
  expect(sql).toMatch(/ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY/i);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/test/enquiries-policy.test.ts`
Expected: FAIL — file does not exist.

- [ ] **Step 3: Write the migration**

Follow `supabase/migrations/create_posts_table.sql` for house style. Columns: `id uuid pk default gen_random_uuid()`, the seven `Enquiry` fields, `user_agent text`, `created_at timestamptz not null default now()`. RLS on. One policy `FOR INSERT TO anon WITH CHECK (true)`, one `FOR SELECT TO authenticated USING (true)`. No update or delete policy for anon. Header comment states, as the other migrations do, that the anon key is public and this is why there is no read policy.

- [ ] **Step 4: Write `submitEnquiry` in `src/lib/enquiries.ts`**

Imports the shared client from `src/lib/supabase.ts`. Inserts one row and returns the discriminated union above. On a Supabase error return `{ ok: false, message }` with the user-facing wording, never the raw Postgres message.

- [ ] **Step 5: Run the policy tests**

Run: `npx vitest run src/test/enquiries-policy.test.ts`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add supabase/migrations/create_enquiries_table.sql src/lib/enquiries.ts src/test/enquiries-policy.test.ts
git commit -m "Add the enquiries table, insert-only for anon"
```

---

### Task 5: Enquiry form

**Files:**
- Create: `src/components/EnquiryForm.tsx`
- Create: `src/data/enquiry-options.mjs`
- Test: `src/test/enquiry-form.test.tsx`

**Interfaces:**
- Consumes: `submitEnquiry` and `Enquiry` from Task 4.
- Produces: `<EnquiryForm />`, and `SERVICE_OPTIONS` / `BUDGET_OPTIONS` from `enquiry-options.mjs`.

Budget options are fixed by the spec and carry no figures:

```
Not sure yet · Small project · Growing business · Large or custom project
```

Service options are the six services plus "Something else".

- [ ] **Step 1: Write the failing tests (Review Focus 2 and 5)**

```tsx
test("will not submit without a service or budget", async () => {
  render(<EnquiryForm />);
  await userEvent.type(screen.getByLabelText(/full name/i), "Ada");
  await userEvent.type(screen.getByLabelText(/email/i), "ada@example.com");
  await userEvent.type(screen.getByLabelText(/project details/i), "A shop site");
  await userEvent.click(screen.getByRole("button", { name: /send enquiry/i }));
  expect(await screen.findByText(/choose a service/i)).toBeInTheDocument();
  expect(submitEnquiry).not.toHaveBeenCalled();
});

test("keeps the typed input and says so when the send fails", async () => {
  vi.mocked(submitEnquiry).mockResolvedValue({ ok: false, message: "Could not send" });
  // fill all required fields, submit
  expect(await screen.findByRole("alert")).toHaveTextContent(/could not send/i);
  expect(screen.getByLabelText(/project details/i)).toHaveValue("A shop site");
});

test("budget options publish no figures", async () => {
  const { BUDGET_OPTIONS } = await import("@/data/enquiry-options.mjs");
  expect(BUDGET_OPTIONS.join(" ")).not.toMatch(/[0-9]/);
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run src/test/enquiry-form.test.tsx`
Expected: FAIL — module not found.

- [ ] **Step 3: Build the form**

`react-hook-form` with a `zodResolver`. Fields in the spec's order: Full name, Company (optional), Email, WhatsApp (optional), Service, Budget, Project details. Labels are real `<label for>` elements — the tests query by label and a screen reader needs them. Submit reads "Send enquiry". Error summary is `role="alert"`. Include a honeypot input hidden from assistive tech and a mount timestamp; reject a submit under 2 seconds old inside `submitEnquiry`'s caller. On success, swap the form for a short confirmation naming the 24-hour reply commitment.

- [ ] **Step 4: Run the form tests**

Run: `npx vitest run src/test/enquiry-form.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/components/EnquiryForm.tsx src/data/enquiry-options.mjs src/test/enquiry-form.test.tsx
git commit -m "Add the enquiry form"
```

---

### Task 6: Mount the form

**Files:**
- Modify: `src/components/ContactSection.tsx` (add the form, drop the "Location" row)
- Modify: `src/pages/dashboard/DashboardLayout.tsx` (add an Enquiries route)
- Create: `src/pages/dashboard/DashboardEnquiries.tsx`
- Test: `src/test/contact-section.test.tsx`

**Interfaces:**
- Consumes: `<EnquiryForm />` from Task 5; `submitEnquiry` for the dashboard read, via a new `listEnquiries()` added to `src/lib/enquiries.ts`.

- [ ] **Step 1: Write the failing test**

```tsx
test("the contact section offers the form and WhatsApp side by side", () => {
  render(<MemoryRouter><ContactSection /></MemoryRouter>);
  expect(screen.getByRole("button", { name: /send enquiry/i })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /whatsapp/i })).toBeInTheDocument();
});

test("no longer advertises a street location", () => {
  render(<MemoryRouter><ContactSection /></MemoryRouter>);
  expect(screen.queryByText(/Buea, Cameroon/)).toBeNull();
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run src/test/contact-section.test.tsx`
Expected: FAIL — no submit button.

- [ ] **Step 3: Put the form in `ContactSection`**

Two columns on desktop: form left, contact methods and the WhatsApp CTA right. Remove the "Location: Buea, Cameroon" row and the `LocationMap` — there is no premises, and the pin is the country centroid. Keep email and phone. `isPage` still switches the heading between `h1` and `h2`.

- [ ] **Step 4: Add `listEnquiries()` and the dashboard view**

`listEnquiries(): Promise<EnquiryRow[]>` in `src/lib/enquiries.ts`, newest first. `DashboardEnquiries.tsx` renders a table following `DashboardPosts.tsx` for style. Register the route in `DashboardLayout.tsx`.

- [ ] **Step 5: Run the tests and build**

Run: `npx vitest run && npm run build`
Expected: PASS, build exits 0 with both guards OK.

- [ ] **Step 6: Commit**

```bash
git add src/components/ContactSection.tsx src/pages/dashboard/ src/lib/enquiries.ts src/test/contact-section.test.tsx
git commit -m "Put the enquiry form on the contact section and list enquiries in the dashboard"
```

---

### Task 7: Homepage sequence

**Files:**
- Modify: `src/pages/Index.tsx` (order and new sections)
- Create: `src/components/ProjectStrip.tsx`
- Create: `src/components/FounderSection.tsx`
- Create: `src/components/ProcessSection.tsx`
- Test: `src/test/homepage-sections.test.tsx`

**Interfaces:**
- Consumes: project covers via the existing Supabase `projects` query used by `ProjectsSection`.
- Produces: three default-exported components taking no props.

- [ ] **Step 1: Write the failing tests (Review Focus 4)**

```tsx
test("homepage renders the sections in the agreed order", () => {
  const src = readFileSync("src/pages/Index.tsx", "utf-8");
  const order = ["HeroSection", "ProjectStrip", "ServicesSection", "ProjectsSection",
                 "FounderSection", "StatsBarSection", "ProcessSection",
                 "TestimonialsSection", "PricingSection", "FaqSection", "ContactSection"];
  const found = order.map((c) => src.indexOf(`<${c}`));
  expect(found.every((i) => i > -1)).toBe(true);
  expect([...found]).toEqual([...found].sort((a, b) => a - b));
});

test("sections on the ink ground use tokens, not hardcoded light surfaces", () => {
  for (const f of ["ProjectStrip", "FounderSection", "ProcessSection"]) {
    const src = readFileSync(`src/components/${f}.tsx`, "utf-8");
    if (!src.includes("section-navy")) continue;
    expect(src).not.toMatch(/bg-white|bg-\[#f|bg-cream/);
  }
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run src/test/homepage-sections.test.tsx`
Expected: FAIL — components do not exist.

- [ ] **Step 3: Build `ProjectStrip`**

A horizontally scrolling row of project covers, read from the same Supabase query `ProjectsSection` uses. Each thumbnail is an `OptimisedImage` linking to `/projects/<slug>/`. Sits directly under the hero, before any explanation. No heading — it is evidence, not a section.

- [ ] **Step 4: Build `FounderSection`**

Portrait plus three short paragraphs lifted from `/about`, and a link to it. Uses `bless-kimbi-portrait.png`, which already has a WebP twin.

- [ ] **Step 5: Build `ProcessSection`**

The four stages that were in the removed `WhatIBuildSection`: agree the goal, design it, build it, test and launch. Numbered with `font-mono-label`.

- [ ] **Step 6: Reorder `Index.tsx`**

To the order asserted in Step 1. `PricingSection` and `ContactSection` are new to the homepage; both already accept being rendered without `isPage`.

- [ ] **Step 7: Run tests and build**

Run: `npx vitest run && npm run build`
Expected: PASS, both guards OK, `verify-assets` confirms every new thumbnail has a twin.

- [ ] **Step 8: Commit**

```bash
git add src/pages/Index.tsx src/components/ProjectStrip.tsx src/components/FounderSection.tsx src/components/ProcessSection.tsx src/test/homepage-sections.test.tsx
git commit -m "Resequence the homepage and add the project strip, founder and process sections"
```

---

### Task 8: Copy pass

**Files:**
- Modify: `index.html`, `src/pages/Index.tsx` (matching `<Helmet>`)
- Modify: `src/components/HeroSection.tsx`
- Modify: `src/pages/ServicesPage.tsx`, `SeoCompanyPage.tsx`, `EcommerceWebsiteDesignPage.tsx`, `UiUxDesignPage.tsx`, `SocialMediaPage.tsx`
- Test: `src/test/copy.test.ts`

**Interfaces:**
- Consumes: nothing. Text only.

- [ ] **Step 1: Write the failing test**

```ts
test("homepage copy names the country at most once", () => {
  const html = readFileSync("index.html", "utf-8");
  const body = html.split("<!-- JSON-LD")[0];      // metadata only, not structured data
  expect((body.match(/Cameroon/g) ?? []).length).toBeLessThanOrEqual(1);
});

test("service page standfirsts do not list continents", () => {
  for (const f of ["ServicesPage", "SeoCompanyPage", "UiUxDesignPage"]) {
    const src = readFileSync(`src/pages/${f}.tsx`, "utf-8");
    expect(src).not.toMatch(/across Cameroon and Africa/);
  }
});

test("city pages keep their geography", () => {
  const src = readFileSync("src/data/cities.mjs", "utf-8");
  expect(src).toContain("Buea");
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run src/test/copy.test.ts`
Expected: FAIL — "across Cameroon and Africa" present.

- [ ] **Step 3: Shorten the hero headline**

To something that fits Unbounded at `6vw` on a 360px screen. The spec's example is "Websites and apps built to sell." Keep the rotating role span if it still reads well at the new weight; drop it if it does not, and say which in the commit.

- [ ] **Step 4: Rewrite the standfirsts**

Remove "Based in Buea, serving businesses across Cameroon and Africa" and its variants from the homepage description and the five service pages. Say what the service does instead. Leave titles that target a geo keyword alone — `/mobile-app-development/` and the city pages.

- [ ] **Step 5: Run tests and build**

Run: `npx vitest run && npm run build`
Expected: PASS. Confirm in `dist/` that every route still has a title and description.

- [ ] **Step 6: Commit**

```bash
git add index.html src/pages src/components/HeroSection.tsx src/test/copy.test.ts
git commit -m "Take the reflexive geography out of the homepage and service pages"
```

---

## Self-review notes

- **Spec coverage:** type (1), header/footer (2), pricing (3), enquiry form (4–6), homepage order (7), copy (8). Client logos are deliberately absent — the spec records that Bless has none on file. Colour is unchanged by design, covered only by the token rename in Task 1.
- **Not covered, by choice:** the spacing scale and which sections use ink mode are left to the builder, as the spec says. `/connect` is out of scope.
- **Interface consistency:** `submitEnquiry` and `Enquiry` are defined in Task 4 and consumed in Tasks 5 and 6 under the same names; `listEnquiries` is added in Task 6 to the same module.
- **Proportion:** the spec is ~200 lines and the plan is ~330, which is in range. No task carries a function body the signature and tests already determine.
