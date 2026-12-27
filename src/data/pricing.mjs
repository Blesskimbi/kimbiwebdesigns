/**
 * The one price ladder.
 *
 * Before this file there were four different answers to "what does Bless Kimbi
 * charge to start?" on the same site:
 *
 *   /web-designer-in-buea/      from 150,000 FCFA   (and Bamenda, same words)
 *   /blog/website-cost-cameroon-2025/  Tier 1 from 150,000 FCFA
 *   /blog/web-design-agency-in-cameroon/  "starting from 300,000 FCFA"
 *   /services/                  Basic tier at $320, about 190,000 FCFA
 *
 * A visitor comparing two pages found two prices, and Google saw a site that
 * contradicts itself on its own central commercial fact. Confirmed with Bless
 * on 27 Dec 2026: the real floor is 150,000 FCFA.
 *
 * Plain .mjs so the Node build scripts (schema.mjs, gen-routes.mjs) import it
 * directly, same as cities.mjs.
 *
 * The blog posts in posts/*.md cannot import this — they are markdown, and the
 * live bodies come from the Supabase `posts` table. For those the figures are
 * written out by hand and have to be kept in step with this file; the numbers
 * here are the ones they must match.
 */

import { CURRENCIES } from "./mentorship.mjs";

/** Grouped with thin spaces the way the rest of the site writes figures. */
const group = (n) => n.toLocaleString("en-US");

export const PRICES = {
  /** A simple business site: a few pages, mobile-first, contact form. */
  simple: 150_000,
  /** A fuller professional site with the SEO groundwork done during the build. */
  professional: 400_000,
  /** An online store with Mobile Money, products, orders and an admin panel. */
  ecommerce: 1_200_000,
};

/** "150,000 FCFA" — for dropping into a sentence. */
export const fcfa = (amount) => `${group(amount)} FCFA`;

/** The floor, which is the figure most pages need. */
export const STARTING_PRICE = fcfa(PRICES.simple);

/**
 * The ladder as one sentence, used verbatim in the city page FAQs so every
 * location gives the identical answer.
 */
export const PRICE_LADDER_SENTENCE =
  `a simple business site starts from around ${fcfa(PRICES.simple)}, ` +
  `a fuller professional site with SEO from around ${fcfa(PRICES.professional)}, ` +
  `and e-commerce from around ${fcfa(PRICES.ecommerce)}`;

/**
 * The /services packages are priced in US dollars, which left a Cameroonian
 * visitor converting in their head to compare them against the FCFA figures on
 * every other page. This shows both.
 *
 * The rate is the one mentorship.mjs already uses — derived from the CFA
 * franc's fixed peg to the euro, not a quote that goes stale — and the result
 * is rounded to the nearest 10,000 so it reads as the approximation it is
 * rather than implying a precision the conversion does not have.
 */
export const usdToFcfa = (usd) =>
  Math.round((usd * CURRENCIES.XAF.rate) / 10_000) * 10_000;

/** "≈ 190,000 FCFA" — the second line under a dollar price. */
export const approxFcfa = (usd) => `≈ ${fcfa(usdToFcfa(usd))}`;
