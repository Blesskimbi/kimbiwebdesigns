/**
 * Structured data for every route, emitted into the static HTML by
 * scripts/gen-routes.mjs.
 *
 * Why it lives here and not in the page components: `react-helmet-async` is
 * inert in this app — nothing a <Helmet> declares ever reaches the document —
 * so JSON-LD written in the pages was never served to anyone. Building it here
 * puts it in the raw HTML instead, which is what crawlers read first and what
 * bots that never execute JavaScript read at all.
 *
 * FAQ content is imported from the same module the pages render from, so the
 * markup and the visible page can never disagree.
 */

import {
  communityFaqs,
  ecommerceFaqs,
  mobileAppFaqs,
  seoCompanyFaqs,
  socialMediaFaqs,
  uiUxFaqs,
} from "../src/data/seo-faqs.mjs";
import { cities, cityPath } from "../src/data/cities.mjs";
import { SAME_AS } from "../src/data/socials.mjs";
import { AUDIENCE, TOPICS } from "../src/data/creator.mjs";
import { plans as mentorshipPlans } from "../src/data/mentorship.mjs";

const BASE = "https://blesskimbi.com";

/** The site-wide entities, defined once in index.html and referenced by @id. */
const PERSON_ID = `${BASE}/#person`;
const BUSINESS_ID = `${BASE}/#localbusiness`;

const provider = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Bless Kimbi",
  url: BASE,
};

const CM_AREAS = ["Cameroon", "Yaoundé", "Douala", "Buea", "Africa", "Europe"];

const faqPage = (faqs) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
});

const service = ({ serviceType, name, path, description, areaServed = CM_AREAS, extra = {} }) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType,
  name,
  provider,
  areaServed,
  url: `${BASE}${path}`,
  description,
  ...extra,
});

/**
 * Location pages. Each one gets a Service scoped to that city plus the FAQs
 * the page actually renders, both built from src/data/cities.mjs so the markup
 * and the visible page cannot disagree.
 */
const CITY_SCHEMAS = Object.fromEntries(
  cities.map((city) => [
    cityPath(city.slug),
    [
      faqPage(city.faqs),
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Web Design and Development",
        name: `Web Design in ${city.name}`,
        provider,
        areaServed: {
          "@type": "City",
          name: city.name,
          address: {
            "@type": "PostalAddress",
            addressLocality: city.name,
            addressRegion: city.region,
            addressCountry: "CM",
          },
        },
        url: `${BASE}${cityPath(city.slug)}`,
        description: city.description,
      },
    ],
  ]),
);

/* ── Per-route schemas ──────────────────────────────────────────────────── */

/**
 * The homepage is deliberately absent: index.html already carries a richer
 * LocalBusiness, Person and WebSite block, and repeating them here would give
 * the page two competing definitions of the same entity.
 */
export const STATIC_SCHEMAS = {
  ...CITY_SCHEMAS,

  "/services/": [
    service({
      serviceType: "Web Design & Development",
      name: "Web Design & Development Services",
      path: "/services/",
      description:
        "Professional web design, SEO, social media management and mobile app development for businesses across Cameroon and Africa.",
      areaServed: ["Cameroon", "Africa", "Europe", "Worldwide"],
      extra: {
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Web Design Services",
          itemListElement: [
            "Custom Web Design",
            "SEO Optimisation",
            "E-commerce Development",
            "Mobile App Development",
            "Social Media Management",
          ].map((name) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name },
          })),
        },
      },
    }),
  ],

  "/projects/": [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Web Design Portfolio by Bless Kimbi",
      description:
        "Portfolio of web design and development projects by Bless Kimbi for businesses across Cameroon and Africa.",
      url: `${BASE}/projects/`,
      author: provider,
    },
  ],

  "/blog/": [
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      "@id": `${BASE}/blog/#blog`,
      name: "Bless Kimbi Blog",
      description:
        "Practical guides on web design, SEO and digital marketing for businesses in Cameroon and Africa.",
      url: `${BASE}/blog/`,
      inLanguage: "en",
      publisher: { "@id": PERSON_ID },
    },
  ],

  "/about/": [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: "About Bless Kimbi",
      url: `${BASE}/about/`,
      description:
        "The process, skills and experience behind Bless Kimbi, full-stack developer and web designer based in Buea, Cameroon.",
      inLanguage: "en",
      mainEntity: {
        ...provider,
        jobTitle: ["Full-Stack Developer", "Mobile App Developer", "Web Designer"],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Buea",
          addressRegion: "South West",
          addressCountry: "CM",
        },
      },
    },
  ],

  /**
   * The link in bio page. ProfilePage is the type Google documents for exactly
   * this — one page that is about a person and lists where else to find them —
   * and the sameAs list is the one thing on the page a crawler cannot infer
   * from the markup, since every profile link is an outbound anchor.
   */
  "/connect/": [
    {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      name: "Bless Kimbi | All My Links",
      url: `${BASE}/connect/`,
      description:
        "Software Developer, Founder and Tech Creator. The portfolio, projects, socials and contact links for Bless Kimbi, all in one place.",
      inLanguage: "en",
      mainEntity: {
        ...provider,
        jobTitle: ["Full-Stack Developer", "Mobile App Developer", "Web Designer", "Tech Content Creator"],
        image: `${BASE}/blesskimbi.png`,
        description:
          "Building digital experiences, exploring technology and sharing my journey along the way.",
        worksFor: { "@id": BUSINESS_ID },
        sameAs: SAME_AS,
      },
    },
  ],

  "/contact/": [
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      name: "Contact Bless Kimbi",
      url: `${BASE}/contact/`,
      description:
        "Get a free quote for your website from Bless Kimbi, web designer based in Buea, Cameroon.",
      inLanguage: "en",
      mainEntity: {
        "@type": "LocalBusiness",
        "@id": BUSINESS_ID,
        name: "Bless Kimbi Web Developer",
        url: BASE,
        telephone: "+237670270529",
        email: "blesskimbi10@gmail.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Buea",
          addressLocality: "Buea",
          addressRegion: "South West",
          addressCountry: "CM",
        },
        areaServed: [
          { "@type": "Country", name: "Cameroon" },
          { "@type": "Continent", name: "Africa" },
        ],
      },
    },
  ],

  "/community/": [
    faqPage(communityFaqs),
    // The free beginner's guide. It is the page's own content now rather than
    // a PDF behind a download button, so it is declared as an Article with the
    // PDF as an alternate copy — that keeps "free web development guide"
    // queries matching on something that is actually readable in the result.
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": `${BASE}/community/#guide`,
      name: "The Beginner's Guide to Web Development",
      headline: "The Beginner's Guide to Web Development",
      description:
        "A free guide for complete beginners: what web development is, the no-code and code paths, a step-by-step learning roadmap, free tools and resources, beginner projects, learning alongside AI, handling imposter syndrome, and how to get your first paying client.",
      author: provider,
      publisher: provider,
      mainEntityOfPage: `${BASE}/community/`,
      url: `${BASE}/community/#guide`,
      inLanguage: "en",
      isAccessibleForFree: true,
      genre: "Web Development",
      about: ["Web Development", "HTML", "CSS", "JavaScript", "Freelancing"],
      audience: { "@type": "Audience", audienceType: "Beginner web developers" },
      associatedMedia: {
        "@type": "MediaObject",
        name: "The Beginner's Guide to Web Development (PDF)",
        contentUrl: `${BASE}/beginners-guide-to-web-development-bless-kimbi.pdf`,
        encodingFormat: "application/pdf",
      },
    },
    // The mentorship itself. Built from src/data/mentorship.mjs so the offers
    // here are the same figures the price switcher renders, and the CFA price
    // is declared alongside the dollar one because that is what people in the
    // franc zone actually pay.
    {
      "@context": "https://schema.org",
      "@type": "Course",
      "@id": `${BASE}/community/#mentorship`,
      name: "Web Development Mentorship with Bless Kimbi",
      description:
        "One-on-one web development mentorship: building websites with no-code tools like WordPress, using AI to work faster, live sessions, real projects, and how to find and price your first client. A longer custom plan covers coding with HTML, CSS and JavaScript.",
      provider,
      url: `${BASE}/community/`,
      inLanguage: "en",
      educationalLevel: "Beginner",
      teaches: [
        "Web development",
        "WordPress",
        "No-code website building",
        "HTML",
        "CSS",
        "JavaScript",
        "Working with AI tools",
        "Freelancing and finding clients",
      ],
      audience: { "@type": "Audience", audienceType: "Beginner web developers" },
      hasCourseInstance: mentorshipPlans
        .filter((plan) => plan.usd)
        .map((plan) => ({
          "@type": "CourseInstance",
          name: `${plan.name} mentorship plan`,
          description: plan.duration,
          courseMode: "online",
          courseWorkload: plan.id === "one-month" ? "P1M" : "P2M",
          location: { "@type": "VirtualLocation", url: `${BASE}/community/` },
          instructor: provider,
          offers: [
            {
              "@type": "Offer",
              price: String(plan.usd),
              priceCurrency: "USD",
              availability: "https://schema.org/LimitedAvailability",
              url: `${BASE}/community/#pricing`,
            },
            {
              "@type": "Offer",
              price: String(plan.xaf),
              priceCurrency: "XAF",
              availability: "https://schema.org/LimitedAvailability",
              url: `${BASE}/community/#pricing`,
            },
          ],
        })),
    },
  ],

  "/seo-company-in-cameroon/": [
    faqPage(seoCompanyFaqs),
    service({
      serviceType: "SEO Services",
      name: "SEO Company in Cameroon",
      path: "/seo-company-in-cameroon/",
      description:
        "Professional SEO services for businesses in Cameroon and across Africa. Keyword research, on-page SEO, local SEO, and technical audits.",
    }),
  ],

  "/ecommerce-website-design-in-cameroon/": [
    faqPage(ecommerceFaqs),
    service({
      serviceType: "E-commerce Website Design",
      name: "E-commerce Website Design in Cameroon",
      path: "/ecommerce-website-design-in-cameroon/",
      description:
        "Custom e-commerce website design for businesses in Cameroon. Mobile Money integration, SEO, and mobile-first development.",
    }),
  ],

  "/social-media-management/": [
    faqPage(socialMediaFaqs),
    service({
      serviceType: "Social Media Management",
      name: "Social Media Management Services",
      path: "/social-media-management/",
      description:
        "Professional social media management: content strategy, post design, scheduling, community management, analytics, and paid campaigns.",
    }),
  ],

  "/mobile-app-development/": [
    faqPage(mobileAppFaqs),
    service({
      serviceType: "Mobile App Development",
      name: "Mobile App Development in Cameroon",
      path: "/mobile-app-development/",
      description:
        "Mobile app development in Cameroon: iOS and Android apps built with React Native or Flutter, with MTN Mobile Money and Orange Money payments, UI/UX design, backend integration and App Store publishing.",
    }),
  ],

  /**
   * The content-creation page.
   *
   * A second ProfilePage would fight /connect/'s, so this is a WebPage whose
   * mainEntity points at the same Person by @id and adds only what is true
   * here: the creator job title and the audience figures. The follower counts
   * come from src/data/creator.mjs, so the markup and the visible table cannot
   * disagree — which matters more than usual, because a number a reader can
   * check against a live profile is the easiest kind of claim to get wrong.
   */
  "/tech-content-creator-cameroon/": [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Tech Content Creator in Cameroon",
      url: `${BASE}/tech-content-creator-cameroon/`,
      description:
        "Bless Kimbi makes short tech videos from Buea, Cameroon, about web and mobile development, developer tools and getting started in tech.",
      inLanguage: "en",
      mainEntity: {
        ...provider,
        jobTitle: "Tech Content Creator",
        worksFor: { "@id": BUSINESS_ID },
        sameAs: SAME_AS,
        knowsAbout: TOPICS.map((t) => t.title),
        interactionStatistic: AUDIENCE.map(({ platform, followers }) => ({
          "@type": "InteractionCounter",
          interactionType: "https://schema.org/FollowAction",
          name: platform,
          // "about 13,000" is the honest form for a public page, but
          // InteractionCounter wants a number, so the digits are pulled out.
          userInteractionCount: Number(followers.replace(/[^0-9]/g, "")),
        })),
      },
    },
  ],

  "/ui-ux-design/": [
    faqPage(uiUxFaqs),
    service({
      serviceType: "UI/UX Design",
      name: "UI/UX Design Services",
      path: "/ui-ux-design/",
      description:
        "Professional UI/UX design services: user research, wireframing, visual UI design, design systems, and Figma developer handoff.",
    }),
  ],
};

/* ── Detail pages ───────────────────────────────────────────────────────── */

/** BlogPosting, plus a FAQPage when the post defines FAQs, for one blog route. */
export function blogSchemas({ path, title, description, image, imageSize, date, modified, tags, wordCount, faqs }) {
  const url = `${BASE}${path}`;

  const article = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: title,
    description,
    // Dimensions only when they were actually read off the file. A cover
    // uploaded to Supabase storage is not measurable at build time, and
    // declaring 1200x630 for an image that is not those dimensions is a
    // false statement in structured data.
    image: { "@type": "ImageObject", url: image, ...(imageSize ?? {}) },
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: {
      ...provider,
      // The full set, not the two it used to name. A post's author is the
      // same entity as the homepage's Person, so the profiles it points at
      // should not be a subset that disagrees with the other blocks.
      sameAs: SAME_AS,
    },
    publisher: {
      "@type": "Organization",
      "@id": BUSINESS_ID,
      name: "Bless Kimbi Web Developer",
      url: BASE,
      logo: { "@type": "ImageObject", url: `${BASE}/blesskimbi.png`, width: 400, height: 400 },
    },
    inLanguage: "en",
    ...(date ? { datePublished: date } : {}),
    ...(date || modified ? { dateModified: modified || date } : {}),
    ...(tags?.length ? { keywords: tags.join(", ") } : {}),
    ...(wordCount
      ? { wordCount, timeRequired: `PT${Math.max(1, Math.round(wordCount / 200))}M` }
      : {}),
  };

  return faqs?.length ? [article, faqPage(faqs)] : [article];
}

/** CreativeWork for one project route. */
export function projectSchemas({
  path,
  title,
  description,
  image,
  tags,
  liveUrl,
  clientName,
  completedDate,
}) {
  const url = `${BASE}${path}`;

  return [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: title,
      headline: title,
      description,
      url,
      inLanguage: "en",
      ...(image ? { image } : {}),
      ...(tags?.length ? { keywords: tags.join(", ") } : {}),
      creator: provider,
      // The projects table has carried these three all along and the page has
      // rendered them for just as long, but the markup never mentioned them.
      // They are the facts that distinguish a case study from a screenshot:
      // the thing is live at an address anyone can open, it was made for a
      // named client, and it was finished on a date.
      //
      // sameAs rather than url for the live site: url is already this page,
      // and the deployed site is a different web page about the same work.
      ...(liveUrl ? { sameAs: liveUrl } : {}),
      ...(completedDate ? { dateCreated: completedDate } : {}),
      ...(clientName
        ? { about: { "@type": "Organization", name: clientName } }
        : {}),
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
    },
  ];
}
