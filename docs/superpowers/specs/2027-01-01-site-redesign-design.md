# blesskimbi.com redesign — design

1 Jan 2027

## Intent

Bless wants the site to read as an international software brand rather than a
Cameroonian web shop. The trigger was not the typeface: it was that the site
names Buea and Cameroon so often that an overseas visitor would reasonably
conclude he only works locally. He does not.

cyprogram.com is the structural and behavioural reference, chosen by Bless. Not
its look — its shape: what the homepage contains, in what order, how the header
behaves, how someone gets in touch, and how pricing is presented without
publishing a figure.

The content itself is staying. The December SEO work rewrote most of it and
Bless considers it settled. This is a visual and structural change with a copy
pass, not a content rewrite.

## Goals

- Reads as international. Geography appears where it earns its keep, not as a
  reflex.
- A bolder, more confident type system: Unbounded for headings, Manrope for
  everything else.
- A real enquiry path. Today there is none — only an email address and a phone
  number — so every lead depends on the visitor taking the initiative.
- Pricing presented as fixed quotes rather than published figures.
- Header reduced to a logo and one action; navigation carried by the footer.

## Non-goals

- Changing the palette. Cream, ink and orange stay exactly as they are.
- Rewriting blog posts or project descriptions.
- Touching `/connect`, which deliberately sits outside the house style.
- Adding a CMS, a framework migration, or a component library change.

## Anti-goals

These would make the redesign a failure even if it looked right.

- **Losing the December SEO work.** Titles, descriptions, canonicals, JSON-LD,
  the 404, the 301, internal links and the sitemap are all produced by build
  scripts that read page files. A redesign that reshuffles those files without
  respecting `gen-routes.mjs` breaks metadata silently.
- **Breaking ink mode.** `.section-navy` retargets every colour inside it. New
  components that hardcode colours will be invisible on the dark ground — this
  already happened once, to the testimonials rating pill.
- **Shipping blank images again.** `OptimisedImage` assumes a WebP twin exists
  for every local raster. `verify-assets.mjs` guards it; it must keep passing.
- **Losing the price content that ranks.** See the pricing decision below.

## Constraints

- Vite + React 18 SPA, React Router 6, Tailwind + shadcn. 37 prerendered
  routes, growing to 70 when Supabase is reachable at build time.
- Metadata is scraped from each page's `<Helmet>` block by
  `scripts/gen-routes.mjs`. `react-helmet-async` does nothing at runtime. A new
  or moved page needs its metadata handled there.
- Two build guards must keep passing: `verify-routing.mjs` and
  `verify-assets.mjs`.
- Fonts load from `fonts.googleapis.com`. Unbounded and Manrope are both there,
  so no new host is needed.
- **`seo/feedback-round-2` is not merged.** Production is still running round-1
  code. This work branches off round 2 and that must land first, or the two
  tangle.

## Approaches

Four directions were mocked up in Bless's own palette and content.

| | Type | What it said | Why not |
|---|---|---|---|
| A | Archivo 900 | Editorial authority, orange as a rule | Recommended, not chosen |
| **B** | **Geist + mono → Unbounded + Manrope** | **Engineered: mono labels, functional accent** | **Chosen** |
| C | Bricolage Grotesque | Studio statement, orange as a full-bleed block | Most polarising, ages fastest |
| D | Inter Tight 800 | The current site, heavier | Least memorable |

Bless chose B and supplied his own type stack, which replaces Geist with
Unbounded for display and Manrope for body. The mono labels that made B read as
engineered are kept, because Unbounded is distinctive enough to need something
plain around it.

## Decisions

### Type

```
h1, h2, h3   Unbounded 600/800, letter-spacing -0.02em
body         Manrope 400/500/700
small labels Geist Mono — section eyebrows, numbering, "Fixed quote"
h1           clamp(2rem, 6vw, 4rem), line-height 1.15
```

Unbounded stays off anything under ~16px; it stops being readable. The three
font-family roles in `tailwind.config.ts` (`display`, `body`, `accent`) all
currently point at Instrument Sans and get rewired.

**Headlines get shorter.** Unbounded is wide. The current homepage H1 names
three roles and would run to four lines on a phone at this scale. Headlines are
rewritten to earn their width — "Websites and apps built to sell." rather than a
list of job titles.

### Colour

Unchanged. One tidy-up: the token names lie — `--navy` is a near-black warm
brown, `--gold` is a vivid orange, `--teal` is also black. They get renamed to
`--ink`, `--orange` and deleted respectively, with the old names aliased for one
release so nothing breaks mid-change.

### Header and navigation

Header becomes a logo plus a single "Get a quote" button. No menu, no
hamburger. All navigation moves to the footer, which grows to four columns on
the ink ground: brand blurb, Services, Site, Social.

Crawling is unaffected, since the footer renders on every page. The cost is a
reader on a blog post having no visible way back without scrolling. Mitigated by
keeping the persistent quote button and the floating WhatsApp bubble.

### Pricing

Every tier keeps its name and scope and loses its figure, reading **"Fixed
quote"** — cyprogram's actual pattern. Applies to `/services` (four USD tiers),
`/mobile-app-development/` (three) and `/social-media-management/` (three).

**Figures stay in two places, as my call rather than Bless's instruction:**

1. The city page FAQs ("from around 150,000 FCFA").
2. `/blog/website-cost-cameroon-2025/`, an article built entirely on price
   tiers.

Both exist because people search for prices, and the cost guide is one of the
better-ranking pages on the site. Stripping them would throw away the December
work and the traffic with it. Flagged to Bless; reversible if he disagrees.

`src/data/pricing.mjs` therefore stays as the single source for those two, and
stops feeding the service tables.

### Enquiry form

New, because the site has none. Fields follow cyprogram exactly:

| Field | Type | Required |
|---|---|---|
| Full name | text | yes |
| Company | text | no |
| Email | email | yes |
| WhatsApp | text | no |
| Service | select | yes |
| Budget | select | yes |
| Project details | textarea | yes |

Service options are Bless's six services plus "Something else". Budget options
are **qualitative, not numeric** — "Not sure yet / Small project / Growing
business / Large or custom project" — which is how cyprogram qualifies a lead
without publishing a price, and is the same decision as "Fixed quote".

Heading "Tell us about your project" becomes first person. Submit reads "Send
enquiry". WhatsApp sits beside the form as a parallel route, not a replacement.

**Submissions go to a new Supabase `enquiries` table**, my call: Supabase is
already in the stack, the dashboard can list them, and it adds no vendor. It
needs an anon INSERT-only policy — anon must never be able to read enquiries
back — plus a honeypot field and a timestamp check for spam. The form appears on
the homepage and on `/contact/`.

### Homepage order

cyprogram's sequence, mapped onto existing components:

```
header (logo + quote)
hero                    shorter headline, status line, two CTAs
project strip           NEW — thumbnails, high up, before explanation
services                existing, re-typed
selected work           existing ProjectsSection
founder                 NEW on the homepage — photo + short story from /about
stats                   existing (50+ / 6 / 24h)
process                 four steps
testimonials            existing, already rebuilt
pricing                 tiers, "Fixed quote"
FAQ                     existing
enquiry form            NEW
footer                  navigation
```

Client logos are deliberately absent: cyprogram runs 17 and Bless has none on
file. Raised with him rather than faked.

### Copy

A pass over the homepage and service pages to remove reflexive geography.
Cameroon stays in: city page copy, the structured data, and the cost guide.
It comes out of: homepage hero and description, service page standfirsts, and
section headings that name it for no reason.

## What's left to the builder

- The spacing scale. Unbounded at 800 needs more air than Instrument Sans did;
  section padding gets revisited per component rather than globally.
- Which sections use ink mode. The current alternation was tuned to the old
  type and will need re-judging.
- Whether the project strip is a marquee or a static grid. Depends on how many
  covers read well at thumbnail size.
- Exact mono usage. Geist Mono is specified for labels; how far it extends into
  metadata is a judgement call while building.
