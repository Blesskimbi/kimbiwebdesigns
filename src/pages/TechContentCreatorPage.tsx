import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/ContactSection";
import FloatingChat from "@/components/FloatingChat";
import ScrollToTop from "@/components/ScrollToTop";
import LenisSmoothScroll from "@/components/LenisSmoothScroll";
import { SOCIAL_URLS } from "@/data/socials.mjs";
import {
  AUDIENCE,
  AUDIENCE_AS_OF,
  COLLABORATIONS,
  FEATURED_VIDEOS,
  TOPICS,
} from "@/data/creator.mjs";

/**
 * /tech-content-creator-cameroon/
 *
 * The secondary identity, deliberately on its own page rather than mixed into
 * the homepage. Bless is hired as a developer; the content is how people find
 * him. Putting "content creator" on the homepage competes with the developer
 * keywords the whole site is being pointed at, so this page carries it alone
 * and the About page and footer link to it.
 *
 * The <Helmet> block below does nothing at runtime — see the note in
 * scripts/gen-routes.mjs — but it is what the build scrapes for this route's
 * title, description and canonical, so it has to be here and has to be right.
 */

const WHATSAPP =
  "https://wa.me/237670270529?text=Hi%20Bless%2C%20I%27d%20like%20to%20talk%20about%20a%20collaboration.";

const PLATFORM_URL: Record<string, string> = {
  tiktok: SOCIAL_URLS.tiktok,
  linkedin: SOCIAL_URLS.linkedin,
  facebook: SOCIAL_URLS.facebook,
  instagram: SOCIAL_URLS.instagram,
};

const TechContentCreatorPage = () => (
  <LenisSmoothScroll>
    <Helmet>
      <title>Tech Content Creator in Cameroon | Bless Kimbi</title>
      <meta
        name="description"
        content="Bless Kimbi makes short tech videos from Cameroon for an audience of 13,000+ on TikTok. See the topics and ways to collaborate."
      />
      <link rel="canonical" href="https://blesskimbi.com/tech-content-creator-cameroon/" />
      <meta name="robots" content="index, follow" />
      <meta property="og:title" content="Tech Content Creator in Cameroon | Bless Kimbi" />
      <meta
        property="og:description"
        content="Short tech videos from Buea, Cameroon, for an audience of 13,000+ on TikTok. Topics, audience and ways to work together."
      />
      <meta property="og:url" content="https://blesskimbi.com/tech-content-creator-cameroon/" />
      <meta property="og:type" content="website" />
      <meta property="og:image" content="https://blesskimbi.com/og-image.png" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Tech Content Creator in Cameroon | Bless Kimbi" />
      <meta
        name="twitter:description"
        content="Short tech videos from Buea, Cameroon. Topics, audience and ways to work together."
      />
      <meta name="twitter:image" content="https://blesskimbi.com/og-image.png" />
    </Helmet>

    <Navbar />
    <div className="relative min-h-screen bg-background overflow-x-clip">
      <main className="pt-32 pb-20 relative z-10">

        {/* ── Hero ─────────────────────────────────────────────────────────── */}
        <section className="max-w-4xl mx-auto px-6 text-center mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-widest mb-6">
            Content &amp; Collaborations
          </span>
          <h1 className="heading-serif text-3xl sm:text-5xl md:text-6xl mb-5">
            Bless Kimbi, Tech Content Creator{" "}
            <span className="text-gradient-primary">in Cameroon</span>
          </h1>
          <p className="text-muted-foreground font-body text-base md:text-xl max-w-2xl mx-auto leading-relaxed mb-8">
            I&apos;m a developer and tech content creator based in Buea. I make short videos about
            technology and about building software, mostly for people who are either learning to
            build or deciding what to build next.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={SOCIAL_URLS.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-green px-8 py-4 text-base"
            >
              Watch on TikTok
              <ArrowRight size={16} />
            </a>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-outline-navy px-8 py-4 text-base">
              Work with me
            </a>
          </div>
        </section>

        {/* ── Audience ─────────────────────────────────────────────────────── */}
        <section className="max-w-3xl mx-auto px-6 mb-24">
          <h2 className="heading-serif text-2xl md:text-3xl mb-3">Where to follow me</h2>
          <p className="text-muted-foreground font-body leading-relaxed mb-6">
            Figures as of {AUDIENCE_AS_OF}, written as floors rather than exact counts. TikTok is
            where most of the work happens.
          </p>
          {/* A table rather than four stat cards: these are four values of the
              same measure, which is what a table is for, and it is the shape an
              assistant reads back correctly when asked about the audience. */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border">
                  <th className="font-display font-bold text-navy text-sm py-3 pr-4">Platform</th>
                  <th className="font-display font-bold text-navy text-sm py-3 pr-4">Handle</th>
                  <th className="font-display font-bold text-navy text-sm py-3">Followers</th>
                </tr>
              </thead>
              <tbody>
                {AUDIENCE.map(({ platform, handle, followers, key }) => (
                  <tr key={platform} className="border-b border-border/60">
                    <td className="py-3 pr-4">
                      <a
                        href={PLATFORM_URL[key]}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-body text-sm text-navy font-semibold hover:text-primary transition-colors"
                      >
                        {platform}
                      </a>
                    </td>
                    <td className="py-3 pr-4 font-body text-sm text-muted-foreground">{handle}</td>
                    <td className="py-3 font-body text-sm text-navy tabular-nums">{followers}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ── Featured videos. Rendered only once there are some. ──────────── */}
        {FEATURED_VIDEOS.length > 0 && (
          <section className="max-w-5xl mx-auto px-6 mb-24">
            <h2 className="heading-serif text-2xl md:text-3xl mb-6">A few to start with</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {FEATURED_VIDEOS.map(({ url, title, summary }: { url: string; title: string; summary: string }) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="internal-card h-full hover:border-primary transition-colors"
                >
                  <Play className="w-5 h-5 text-primary mb-3" />
                  <h3 className="font-display font-bold text-navy text-base mb-2">{title}</h3>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed">{summary}</p>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* ── Topics ───────────────────────────────────────────────────────── */}
        <section className="max-w-5xl mx-auto px-6 mb-24">
          <div className="text-center mb-12">
            <span className="text-primary font-body text-sm tracking-widest uppercase mb-4 block">
              What I talk about
            </span>
            <h2 className="heading-serif text-3xl md:text-4xl">The three things, mostly</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {TOPICS.map(({ title, text }) => (
              <div key={title} className="internal-card h-full">
                <h3 className="font-display font-bold text-navy text-lg mb-3">{title}</h3>
                <p className="text-muted-foreground font-body text-sm leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Collaborations ───────────────────────────────────────────────── */}
        <section className="max-w-5xl mx-auto px-6 mb-24">
          <div className="text-center mb-12">
            <span className="text-primary font-body text-sm tracking-widest uppercase mb-4 block">
              Work with me
            </span>
            <h2 className="heading-serif text-3xl md:text-4xl">Ways we can work together</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3 mb-10">
            {COLLABORATIONS.map(({ title, text }) => (
              <div key={title} className="internal-card h-full">
                <h3 className="font-display font-bold text-navy text-lg mb-3">{title}</h3>
                <p className="text-muted-foreground font-body text-sm leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-green px-8 py-4 text-base">
              Send me a message on WhatsApp
              <ArrowRight size={16} />
            </a>
          </div>
        </section>

        {/* ── Back to the day job ──────────────────────────────────────────── */}
        <section className="max-w-3xl mx-auto px-6 mb-10">
          <div className="internal-card">
            <h2 className="font-display font-bold text-navy text-lg mb-3">
              Looking for a developer rather than a creator?
            </h2>
            <p className="text-muted-foreground font-body text-sm leading-relaxed mb-5">
              The videos are the side of this people see first. The work is building websites, web
              apps and mobile apps for businesses and founders in Cameroon and abroad.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/" className="btn-outline-navy">
                What I build
              </Link>
              <Link to="/projects/" className="btn-outline-navy">
                See my work
              </Link>
            </div>
          </div>
        </section>

      </main>
      <Footer />
      <FloatingChat />
      <ScrollToTop />
    </div>
  </LenisSmoothScroll>
);

export default TechContentCreatorPage;
