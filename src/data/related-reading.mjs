/**
 * Which blog posts each service and location page should point at.
 *
 * A link audit of the built site on 27 Dec 2026 found that not one service or
 * city page linked to a single blog post. Every one of them linked to /blog/
 * and stopped there, which meant thirteen posts were reachable only from the
 * listing page: five of them had exactly one inbound internal link on the whole
 * site. Posts that nothing points at are posts Google treats as unimportant,
 * however good they are.
 *
 * The label and note are written for the page the link sits on rather than
 * copied from the post's own title, because the useful thing to say about the
 * website-cost guide differs depending on whether someone arrived looking for
 * a price, a developer in Buea, or an online store.
 *
 * Slugs are checked against the published posts at build time in
 * gen-routes.mjs, so retiring or renaming a post surfaces as a build warning
 * rather than a dead link — the same guard the city `work` lists use.
 *
 * CITY_READING is shared by every location page: the three questions a local
 * business asks are always what it costs, how to be found locally, and why
 * the site feels slow on a phone.
 */

const POSTS = {
  cost: {
    slug: "website-cost-cameroon-2025",
    label: "What a website costs in Cameroon",
    note: "Every tier in FCFA, and what each one actually buys.",
  },
  gbp: {
    slug: "google-business-profile-cameroon",
    label: "Getting found in local search",
    note: "The Google Business Profile setup that does most of the work for a local business.",
  },
  speed: {
    slug: "fast-website-cameroon-mobile-networks",
    label: "Why your site is slow on mobile data",
    note: "Where the megabytes go, and what to cut first.",
  },
  hiring: {
    slug: "choose-a-web-design-agency-in-2026",
    label: "How to choose who builds it",
    note: "Reading a portfolio, the contract terms, and the red flags worth walking away from.",
  },
  affordable: {
    slug: "affordable-web-developer-cameroon-small-business",
    label: "Affordable does not mean cheap",
    note: "What a small business should expect to pay, and what the cheap quote leaves out.",
  },
  agency: {
    slug: "web-design-agency-in-cameroon",
    label: "Agency, freelancer or DIY builder",
    note: "How the three compare on price, speed and what you end up owning.",
  },
  momo: {
    slug: "mobile-money-payment-gateway-cameroon",
    label: "Mobile Money payment gateways compared",
    note: "Real fees for MTN MoMo and Orange Money, including the government levy.",
  },
  hosting: {
    slug: "web-hosting-cameroon-cm-vs-com",
    label: ".cm or .com for a Cameroonian business",
    note: "Which domain to buy, where to host, and what to keep in your own name.",
  },
  needWebsite: {
    slug: "why-cameroonian-business-needs-website",
    label: "Why a Cameroonian business needs a website",
    note: "What a page of your own does that a Facebook page cannot.",
  },
  trends: {
    slug: "web-design-trends-africa-2026",
    label: "Web design trends worth following",
    note: "Which ones change how a site performs, and which are just fashion.",
  },
  africaServices: {
    slug: "best-web-design-services-businesses-africa-2026",
    label: "What good web design services include",
    note: "The work that should be in the build rather than quoted as an extra.",
  },
};

/** Every location page gets these three. */
export const CITY_READING = [POSTS.cost, POSTS.gbp, POSTS.speed];

/** Service pages, keyed by route. */
export const RELATED_READING = {
  "/services/": [POSTS.cost, POSTS.hiring, POSTS.affordable],
  "/seo-company-in-cameroon/": [POSTS.gbp, POSTS.africaServices, POSTS.speed],
  "/ecommerce-website-design-in-cameroon/": [POSTS.momo, POSTS.needWebsite, POSTS.hosting],
  "/mobile-app-development/": [POSTS.momo, POSTS.speed, POSTS.cost],
  "/ui-ux-design/": [POSTS.trends, POSTS.speed, POSTS.africaServices],
  "/social-media-management/": [POSTS.needWebsite, POSTS.gbp, POSTS.agency],
};

/** Flat list of every slug referenced here, for the build-time check. */
export const ALL_READING_SLUGS = [
  ...new Set([
    ...CITY_READING.map((p) => p.slug),
    ...Object.values(RELATED_READING).flat().map((p) => p.slug),
  ]),
];
