/**
 * Bless's social profiles, in one place.
 *
 * These URLs were written out by hand in five separate files — index.html's
 * LocalBusiness and Person blocks, three sameAs lists in scripts/schema.mjs,
 * the navbar and src/data/connect-links.ts — and had drifted. Two were simply
 * wrong: facebook.com/blesskimbi and youtube.com/@blesskimbi are not his
 * accounts (confirmed 27 Dec 2026), so every sameAs on the site was pointing
 * Google at profiles that are not him. A sameAs to the wrong profile is worse
 * than no sameAs: it is how a search engine decides which accounts belong to
 * the entity, and a bad one weakens the whole set.
 *
 * sameAs is also the one thing on a page a crawler cannot work out for itself,
 * which is why the audit put "link every social profile to the site" near the
 * top — "bless kimbi" already averages position 2.4, so the profiles and the
 * site need to read as one identity.
 *
 * Plain .mjs so the Node build scripts import it directly, same as cities.mjs.
 *
 * index.html cannot import this — it is static HTML, parsed before any module
 * runs — so its two JSON-LD blocks keep a hand copy. If a URL changes here,
 * change it there too; it is the only file that cannot be wired up.
 */

export const SOCIAL_URLS = {
  tiktok: "https://www.tiktok.com/@blesskimbi",
  instagram: "https://instagram.com/blesskimbi",
  linkedin: "https://www.linkedin.com/in/bless-kimbi-09413936a/",
  github: "https://github.com/Blesskimbi",
  facebook: "https://www.facebook.com/buildwithkimm",
  youtube: "https://www.youtube.com/@Tangirkim",
};

/**
 * The order schema.org sameAs lists them in: the accounts with the most
 * activity first, since that is the order a reader of the markup would rank
 * them by. Order carries no weight for Google, but a consistent one makes the
 * lists diffable against each other.
 */
export const SAME_AS = [
  SOCIAL_URLS.tiktok,
  SOCIAL_URLS.instagram,
  SOCIAL_URLS.linkedin,
  SOCIAL_URLS.github,
  SOCIAL_URLS.facebook,
  SOCIAL_URLS.youtube,
];
