import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Heart, Info } from "lucide-react";
import ConnectProfile from "@/components/connect/ConnectProfile";
import ConnectLinkCard from "@/components/connect/ConnectLinkCard";
import { CONNECT_LINKS, visibleLinks } from "@/data/connect-links";

/**
 * /connect — the link in bio page.
 *
 * Deliberately standalone: no navbar, no site footer (SiteFooterGate skips
 * this path), no smooth-scroll rig. It is the first thing someone sees after
 * tapping a link in a TikTok or Instagram bio, so it loads as little as it can
 * and everything above the fold is one screen on a phone.
 *
 * What it shows comes entirely from src/data/connect-links.ts.
 *
 * The <Helmet> block is inert at runtime in this app — see the note at the top
 * of scripts/schema.mjs — but scripts/gen-routes.mjs parses it at build time to
 * write the real <head> for /connect/, so the canonical, title and description
 * here are what actually ships.
 */

const TITLE = "Bless Kimbi | All My Links";
const DESCRIPTION =
  "Software Developer, Founder and Tech Creator. My portfolio, projects, socials and the fastest way to work with me — all in one place.";

const ConnectPage = () => {
  // The site's <body> is cream. Swapped while this page is mounted and put
  // back on the way out, so leaving for /projects does not strand a white
  // body under a cream page.
  useEffect(() => {
    document.body.classList.add("connect-body");
    return () => document.body.classList.remove("connect-body");
  }, []);

  const links = visibleLinks(CONNECT_LINKS);
  const featured = links.filter((l) => l.featured);
  const rest = links.filter((l) => !l.featured);

  return (
    <>
      <Helmet>
        <title>Bless Kimbi | All My Links</title>
        <meta
          name="description"
          content="Software Developer, Founder and Tech Creator. My portfolio, projects, socials and the fastest way to work with me — all in one place."
        />
        <link rel="canonical" href="https://blesskimbi.com/connect/" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Bless Kimbi | All My Links" />
        <meta
          property="og:description"
          content="Software Developer, Founder and Tech Creator. My portfolio, projects, socials and the fastest way to work with me — all in one place."
        />
        <meta property="og:url" content="https://blesskimbi.com/connect/" />
        {/* gen-routes carries this one through; the rest of the site is "website". */}
        <meta property="og:type" content="profile" />
        <meta property="og:image" content="https://blesskimbi.com/og-image.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Bless Kimbi | All My Links" />
        <meta
          name="twitter:description"
          content="Software Developer, Founder and Tech Creator. My portfolio, projects, socials and the fastest way to work with me — all in one place."
        />
        <meta name="twitter:image" content="https://blesskimbi.com/og-image.png" />
      </Helmet>

      {/* connect-scope carries the page's colour tokens. Nothing outside this
          element can see them. */}
      <div className="connect-scope relative min-h-screen bg-pure-white font-body">
        <div className="connect-backdrop" aria-hidden="true" />

        <main className="relative z-10 mx-auto w-full max-w-[33rem] px-5 pb-16 pt-14 sm:px-6 sm:pt-20">
          <ConnectProfile />

          {featured.length > 0 && (
            <section aria-label="Featured" className="mt-9 space-y-3">
              {featured.map((link, i) => (
                <ConnectLinkCard key={link.id} link={link} delayMs={300 + i * 60} />
              ))}
            </section>
          )}

          <section aria-label="Links" className="mt-3 space-y-3">
            {rest.map((link, i) => (
              <ConnectLinkCard
                key={link.id}
                link={link}
                // Picks up where the featured block left off, capped so the
                // last card is never waiting a noticeable amount of time.
                delayMs={Math.min(360 + (featured.length + i) * 55, 900)}
              />
            ))}
          </section>

          {/* WhatsApp, and anything else that hands off to another app, fails
              to open from inside the TikTok and Instagram in-app browsers:
              they intercept the redirect and show an error rather than
              handing it to the system. Nothing on this page can fix that, so
              it tells the visitor the one thing that does. */}
          <aside className="connect-note mt-5 animate-in fade-in fill-mode-both duration-500 motion-reduce:animate-none" style={{ animationDelay: "900ms" }}>
            <Info size={16} className="connect-note-icon" aria-hidden="true" />
            <span>
              <span className="connect-note-title">A link not opening?</span>
              <span className="connect-note-body">
                TikTok and Instagram open links inside their own browser, which can
                block WhatsApp. Tap the <strong>three-dots menu</strong> in the
                corner, choose <strong>Open in browser</strong> to switch to Safari
                or Chrome, then tap the link again.
              </span>
            </span>
          </aside>

          <footer className="mt-12 flex flex-col items-center gap-2 text-center">
            <p className="inline-flex items-center gap-1.5 text-[0.8rem] text-[var(--connect-ink-faint)]">
              Made with
              <Heart size={12} className="fill-[var(--connect-accent)] text-[var(--connect-accent)]" aria-label="love" />
              by Bless Kimbi
            </p>
            <Link
              to="/"
              className="text-[0.75rem] font-medium text-[var(--connect-ink-soft)] underline decoration-[var(--connect-tint-200)] decoration-2 underline-offset-4 transition-colors hover:text-[var(--connect-accent-deep)]"
            >
              blesskimbi.com
            </Link>
          </footer>
        </main>
      </div>
    </>
  );
};

export default ConnectPage;
