/**
 * The content-creation side of the business, as data.
 *
 * Kept out of the page component for the usual reason — scripts/schema.mjs
 * needs the same figures for the Person markup — and for one specific to this
 * page: follower counts go stale, and a page that states them has to be easy
 * to correct. One file, two numbers to change, no component touched.
 *
 * The counts are Bless's own figures, confirmed 28 Dec 2026 (the audit's
 * numbers were already out of date by then, which is the whole argument for
 * keeping them in one file).
 *
 * Written as floors — "13,000+", "600+" — rather than precise counts. A
 * precise "13,427" invites someone to check it against a profile that changed
 * yesterday and find it wrong; a floor stays true as the account grows, which
 * is the only direction it should be going.
 */

/** When the figures below were last confirmed. Shown on the page. */
export const AUDIENCE_AS_OF = "December 2026";

export const AUDIENCE = [
  { platform: "TikTok", handle: "@blesskimbi", followers: "13,000+", key: "tiktok" },
  { platform: "LinkedIn", handle: "Bless Kimbi", followers: "700+", key: "linkedin" },
  { platform: "Facebook", handle: "Buildwithkimbi", followers: "600+", key: "facebook" },
  { platform: "Instagram", handle: "@blesskimbi", followers: "300", key: "instagram" },
];

/** What the videos are actually about. */
export const TOPICS = [
  {
    title: "Web and mobile development",
    text: "How the things people use every day are actually built, taken apart in a way that makes sense whether or not you write code.",
  },
  {
    title: "Tools for developers",
    text: "What I use day to day, what earns its place and what I dropped after a week.",
  },
  {
    title: "Getting started in tech",
    text: "The route in from where most people here are starting, without pretending it is quicker or easier than it is.",
  },
];

/** The kinds of work I take on as a creator. */
export const COLLABORATIONS = [
  {
    title: "Product demos",
    text: "A developer tool, an app or a service shown honestly to an audience that builds things.",
  },
  {
    title: "Tech brand campaigns",
    text: "Short-form video for brands selling to developers or to people getting into tech.",
  },
  {
    title: "Speaking at events",
    text: "Talks and panels on building software in Cameroon, for conferences, universities and community events.",
  },
];

/**
 * Featured videos.
 *
 * Empty until Bless picks them, and the page renders the section only when it
 * is not — an "as featured in" shelf with nothing on it is worse than no shelf.
 * Each entry: { url, title, summary }. The written summary matters more than
 * the embed: a crawler and an assistant can read the words, not the video.
 */
export const FEATURED_VIDEOS = [];
