import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Users, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import AboutSection from "@/components/AboutSection";
import ProcessSection from "@/components/ProcessSection";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import FloatingChat from "@/components/FloatingChat";
import ScrollToTop from "@/components/ScrollToTop";
import LenisSmoothScroll from "@/components/LenisSmoothScroll";

const AboutPage = () => (
  <LenisSmoothScroll>
    <Helmet>
      <title>About Bless Kimbi | Web Designer & Developer in Cameroon</title>
      <meta
        name="description"
        content="Learn about Bless Kimbi, web designer and developer based in Cameroon. My process, skills, experience, and the free dev mentorship community I run."
      />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href="https://blesskimbi.com/about/" />
      <meta property="og:title" content="About Bless Kimbi | Web Designer & Developer in Cameroon" />
      <meta
        property="og:description"
        content="Learn about Bless Kimbi, web designer and developer based in Cameroon. My process, skills, experience, and the free dev mentorship community I run."
      />
      <meta property="og:url" content="https://blesskimbi.com/about/" />
      <meta property="og:type" content="website" />
      <meta property="og:image" content="https://blesskimbi.com/og-image.png" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="About Bless Kimbi | Web Designer & Developer in Cameroon" />
      <meta
        name="twitter:description"
        content="Learn about Bless Kimbi, web designer and developer based in Cameroon. My process, skills, experience, and the free dev mentorship community I run."
      />
      <meta name="twitter:image" content="https://blesskimbi.com/og-image.png" />
    </Helmet>

    <Navbar />
    <div className="relative min-h-screen bg-background overflow-x-clip">

      <main>
        <AboutSection isPage />
        <ProcessSection />
        <SkillsSection />
        <ExperienceSection />

        {/* ── The other half of the work ───────────────────────────────────
            The content creation is deliberately not on the homepage, where it
            would compete with the developer keywords the site is pointed at.
            The audit's instruction was to link it from About and the footer,
            which is also where someone reading about him would look for it. */}
        <section className="section-white border-t border-border">
          <div className="max-w-4xl mx-auto px-6">
            <div className="internal-card">
              <span className="section-label">Beyond client work</span>
              <h2 className="heading-serif text-2xl md:text-3xl mb-4">
                I also make <span className="text-primary">tech content</span>
              </h2>
              <p className="text-muted-foreground font-body leading-relaxed mb-6 max-w-2xl">
                Alongside the client work I make short videos about technology and about building
                software, mostly on TikTok. It is how most of the people I end up working with
                found me in the first place.
              </p>
              <Link
                to="/tech-content-creator-cameroon/"
                className="btn-outline-navy inline-flex items-center gap-2"
              >
                See the content side <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        <section className="section-cta border-t border-border">
          <div className="max-w-4xl mx-auto text-center px-6">
            <div className="marsha-card p-8 md:p-12">
              <Users size={28} strokeWidth={1.5} className="text-navy mx-auto mb-6" aria-hidden="true" />
              <span className="section-label">Give Back</span>
              <h2 className="heading-serif text-3xl md:text-4xl mb-4">
                Free Dev Mentorship <span className="text-primary">Community</span>
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8 font-body leading-relaxed">
                I run a free WhatsApp community for beginners and aspiring developers who want
                to learn web and mobile development, get code reviews, and grow together.
              </p>
              <Link to="/community/" className="btn-green inline-flex items-center gap-2">
                Explore the Community <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <FloatingChat />
      <ScrollToTop />
    </div>
  </LenisSmoothScroll>
);

export default AboutPage;
