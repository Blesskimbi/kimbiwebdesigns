import { Helmet } from "react-helmet-async";
import { CheckCircle, Smartphone, Monitor, Tablet, Palette, Server, Upload, ChevronRight, Check, X, Zap } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/ContactSection";
import FloatingChat from "@/components/FloatingChat";
import ScrollToTop from "@/components/ScrollToTop";
import LenisSmoothScroll from "@/components/LenisSmoothScroll";
import RelatedReading from "@/components/RelatedReading";
import { RELATED_READING } from "@/data/related-reading.mjs";
import { mobileAppFaqs as faqs } from "@/data/seo-faqs.mjs";
import { approxFcfa } from "@/data/pricing.mjs";

const WHATSAPP = "https://wa.me/237670270529?text=Hi%20Bless%2C%20I%20am%20interested%20in%20Mobile%20App%20Development.%20Can%20we%20discuss%3F";

const WHATSAPP_BASIC    = "https://wa.me/237670270529?text=Hi%20Bless%2C%20I%20am%20interested%20in%20the%20Basic%20App%20package%20(%24800).%20Can%20we%20discuss%3F";
const WHATSAPP_STANDARD = "https://wa.me/237670270529?text=Hi%20Bless%2C%20I%20am%20interested%20in%20the%20Standard%20App%20package%20(%241%2C500).%20Can%20we%20discuss%3F";
const WHATSAPP_CUSTOM   = "https://wa.me/237670270529?text=Hi%20Bless%2C%20I%20am%20interested%20in%20a%20Custom%20App%20project.%20Can%20we%20discuss%3F";

const services = [
  {
    icon: Monitor,
    title: "Cross-Platform Development (React Native or Flutter)",
    desc: "One codebase, two platforms. I build with React Native or Flutter so your product ships on iOS and Android at the same time, which costs far less than two separate native apps. Which of the two I reach for depends on your project, and I will tell you why.",
  },
  {
    icon: Tablet,
    title: "iOS App Development",
    desc: "Native-feeling iOS applications built for iPhone and iPad, following Apple's Human Interface Guidelines so the app reads as an iOS app rather than a port.",
  },
  {
    icon: Smartphone,
    title: "Android App Development",
    desc: "Smooth, performant Android apps built for the full range of devices your users carry. Optimised for the Google Play Store and real-world usage patterns.",
  },
  {
    icon: Palette,
    title: "App UI/UX Design",
    desc: "Great apps start with great design. I design the interface in Figma before a line of code is written, so the build phase is fast and you know what you are getting.",
  },
  {
    icon: Server,
    title: "API & Backend Integration",
    desc: "I connect your app to the backend, third-party APIs and databases it needs: authentication, payments including cards, PayPal and Mobile Money, real-time data and push notifications.",
  },
  {
    icon: Upload,
    title: "App Store Publishing",
    desc: "I handle the full submission for both the Apple App Store and Google Play, including screenshots, metadata, compliance review and launch coordination.",
  },
];

const reasons = [
  {
    title: "One codebase, two platforms, saving time and budget",
    desc: "React Native and Flutter both let one codebase deploy to iOS and Android. That is roughly half the development time and cost of building two separate native apps.",
  },
  {
    title: "Native-feeling performance",
    desc: "React Native compiles to actual native components, not a web view. Your users get the smooth, responsive experience they expect from a premium app.",
  },
  {
    title: "Full-stack capability (frontend + backend)",
    desc: "I am a full-stack developer, so the screen you see and the server behind it are built by the same person. Nothing gets lost between a frontend team and a backend team, because there is not one of each.",
  },
  {
    title: "Post-launch support and updates",
    desc: "The work does not end at launch. Ongoing support packages cover bug fixes, OS updates, new features and store re-submissions as your product changes.",
  },
];

const pricingTiers = [
  {
    name: "Basic App",
    price: "$800",
    usd: 800,
    period: "one-time",
    description: "For startups and small businesses needing a simple, functional app.",
    featured: false,
    badge: undefined,
    whatsapp: WHATSAPP_BASIC,
    features: [
      { text: "Up to 5 screens", included: true },
      { text: "React Native (iOS + Android)", included: true },
      { text: "Basic UI design", included: true },
      { text: "Firebase auth & database", included: true },
      { text: "App Store publishing", included: false },
      { text: "API integrations", included: false },
      { text: "Post-launch support", included: false },
    ],
  },
  {
    name: "Standard App",
    price: "$1,500",
    usd: 1500,
    period: "one-time",
    description: "For businesses ready to ship a full-featured, polished product.",
    featured: true,
    badge: "Most Popular",
    whatsapp: WHATSAPP_STANDARD,
    features: [
      { text: "Up to 15 screens", included: true },
      { text: "React Native (iOS + Android)", included: true },
      { text: "Custom UI/UX design", included: true },
      { text: "Auth, database & push notifications", included: true },
      { text: "App Store publishing", included: true },
      { text: "API integrations", included: true },
      { text: "Post-launch support", included: false },
    ],
  },
  {
    name: "Custom App",
    price: "Custom Quote",
    usd: undefined,
    period: "",
    description: "For complex products with custom backend, advanced features, or enterprise needs.",
    featured: false,
    badge: undefined,
    whatsapp: WHATSAPP_CUSTOM,
    features: [
      { text: "Unlimited screens", included: true },
      { text: "Custom architecture & backend", included: true },
      { text: "Premium UI/UX design", included: true },
      { text: "All integrations & APIs", included: true },
      { text: "App Store publishing", included: true },
      { text: "Post-launch support included", included: true },
      { text: "Priority delivery", included: true },
    ],
  },
];



const cameroonRealities = [
  {
    title: "Mobile Money, not just cards",
    desc: "Cards are not how everyone pays. For a lot of markets Mobile Money, MTN MoMo and Orange Money among them, is the default rather than the alternative, and building card-first then adding it later is the expensive way round.",
  },
  {
    title: "Android first, and older Android",
    desc: "Most of your users are on mid-range Android phones, not the newest iPhone. I test on devices like the ones your customers actually hold, because that is where performance problems show up.",
  },
  {
    title: "Download size and data cost are real barriers",
    desc: "An app has to be downloaded, then updated, on paid data and a phone that may already be full. Keeping the build small is not housekeeping here, it is whether people install it at all.",
  },
  {
    title: "It has to survive a bad connection",
    desc: "Signal drops indoors, in crowds and in traffic, which is exactly where people use their phones. Anything important works offline and syncs when the connection returns, rather than showing an error.",
  },
];

const MobileAppPage = () => (
  <LenisSmoothScroll>
    <Helmet>
      <title>Mobile App Developer in Cameroon | Bless Kimbi</title>
      <meta
        name="description"
        content="Mobile app developer in Cameroon building iOS and Android apps with React Native and Flutter. Mobile Money payments, Android-first, built to launch."
      />
      <link rel="canonical" href="https://blesskimbi.com/mobile-app-development/" />
      <meta name="robots" content="index, follow" />
      <meta property="og:title" content="Mobile App Developer in Cameroon | Bless Kimbi" />
      <meta property="og:description" content="Mobile app developer in Cameroon. iOS and Android apps with React Native and Flutter, Mobile Money payments, App Store publishing and post-launch support." />
      <meta property="og:url" content="https://blesskimbi.com/mobile-app-development/" />
      <meta property="og:type" content="website" />
      <meta property="og:image" content="https://blesskimbi.com/og-image.png" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Mobile App Developer in Cameroon | Bless Kimbi" />
      <meta name="twitter:description" content="iOS and Android apps built in Cameroon with React Native and Flutter. Mobile Money ready, built to launch." />
      <meta name="twitter:image" content="https://blesskimbi.com/og-image.png" />
    </Helmet>

    <Navbar />
    <div className="relative min-h-screen bg-background overflow-x-clip">
      <main className="pt-32 pb-20 relative z-10">

        {/* ── Hero ─────────────────────────────────────────────────────────── */}
        <section className="max-w-4xl mx-auto px-6 text-center mb-20">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-widest mb-6">
            App Development Services
          </span>
          <h1 className="heading-serif text-3xl sm:text-5xl md:text-6xl mb-5">
            Mobile App Developer{" "}
            <span className="text-gradient-primary">in Cameroon</span>
          </h1>
          <p className="text-muted-foreground font-body text-base md:text-xl max-w-2xl mx-auto leading-relaxed mb-8">
            I build iOS and Android apps for businesses and founders worldwide. One codebase with
            React Native or Flutter, the payment methods your customers actually use, and
            everything from the design to the store listing handled in one place.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-green px-8 py-4 text-base"
            >
              Start Your App Project
              <ChevronRight size={18} />
            </a>
            <a
              href="/services/"
              className="btn-outline-navy px-8 py-4 text-base"
            >
              View All Services
            </a>
          </div>
        </section>

        {/* ── What I Offer ──────────────────────────────────────────────────── */}
        <section className="max-w-6xl mx-auto px-6 mb-24">
          <div className="text-center mb-14">
            <span className="text-primary font-body text-sm tracking-widest uppercase mb-4 block">
              What I Offer
            </span>
            <h2 className="heading-serif text-3xl md:text-5xl mb-4">
              Mobile App Services
            </h2>
            <p className="text-muted-foreground font-body max-w-xl mx-auto text-base leading-relaxed">
              End-to-end mobile app development, from initial concept and UI design through to
              store submission and ongoing updates.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="internal-card hover:border-primary/30 transition-colors duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon size={20} className="text-primary" />
                </div>
                <h3 className="internal-card-title">{title}</h3>
                <p className="internal-card-text">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Built for Cameroon ────────────────────────────────────────────
            The page used to read as though it had been written for any market
            anywhere: React Native, App Store, push notifications, and nothing
            about the country named in the search it is trying to rank for.
            These four points are the ones that actually change how an app gets
            built here, and they are the reason to hire someone who works here. */}
        <section className="max-w-5xl mx-auto px-6 mb-24">
          <div className="text-center mb-14">
            <span className="text-primary font-body text-sm tracking-widest uppercase mb-4 block">
              Built for this market
            </span>
            <h2 className="heading-serif text-3xl md:text-5xl mb-4">
              The things most app projects get wrong
            </h2>
            <p className="text-muted-foreground font-body max-w-2xl mx-auto text-base leading-relaxed">
              An app built on fast wifi and a new iPhone behaves differently in the hands of the
              people who will actually use it. These four decide whether it gets installed and
              kept.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {cameroonRealities.map(({ title, desc }) => (
              <div key={title} className="internal-card h-full">
                <h3 className="font-display font-bold text-navy text-lg mb-3">{title}</h3>
                <p className="text-muted-foreground font-body text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Why me ───────────────────────────────────────────────────────── */}
        <section className="max-w-5xl mx-auto px-6 mb-24">
          <div className="text-center mb-14">
            <span className="text-primary font-body text-sm tracking-widest uppercase mb-4 block">
              Why Me
            </span>
            <h2 className="heading-serif text-3xl md:text-5xl mb-4">
              Why Work With Me on Your App
            </h2>
            <p className="text-muted-foreground font-body max-w-xl mx-auto">
              Building a mobile app is a significant investment. Here is what you get from working
              with one developer who covers the whole thing.
            </p>
          </div>
          <div className="space-y-5">
            {reasons.map(({ title, desc }) => (
              <div
                key={title}
                className="flex items-start gap-4 internal-card hover:border-primary/20 transition-colors duration-300"
              >
                <CheckCircle size={20} className="text-primary mt-0.5 shrink-0" />
                <div>
                  <h3 className="internal-card-title mb-1">{title}</h3>
                  <p className="internal-card-text">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Pricing ───────────────────────────────────────────────────────── */}
        <section className="max-w-6xl mx-auto px-6 mb-24">
          <div className="text-center mb-16">
            <span className="section-label">Pricing Plans</span>
            <h2 className="heading-serif text-3xl md:text-5xl mb-5 heading-underline">
              Transparent <span className="text-gold">Pricing</span>
            </h2>
            <p className="text-muted-foreground font-body max-w-xl mx-auto">
              Project-based pricing to fit your scope. All figures are starting rates. Contact us for an accurate quote.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6 items-stretch">
            {pricingTiers.map((tier) => (
              <div
                key={tier.name}
                className={`marsha-card flex flex-col overflow-hidden relative ${tier.featured ? "ring-2 ring-gold scale-[1.02]" : ""}`}
              >
                {tier.badge && (
                  <div className="bg-primary text-white text-xs font-bold text-center py-2 flex items-center justify-center gap-1">
                    <Zap size={11} /> {tier.badge}
                  </div>
                )}
                <div className={`p-7 flex flex-col flex-1 ${tier.featured ? "bg-primary text-white" : ""}`}>
                  <p className={`font-body font-bold text-sm uppercase tracking-widest mb-3 ${tier.featured ? "text-white/80" : "text-primary"}`}>
                    {tier.name}
                  </p>
                  <div className="mb-4">
                    <span className={`font-display font-bold text-3xl ${tier.featured ? "text-white" : "text-navy"}`}>
                      {tier.price}
                    </span>
                    {tier.period && (
                      <span className={`text-sm ml-1 ${tier.featured ? "text-white/70" : "text-muted-foreground font-body"}`}>{tier.period}</span>
                    )}
                    {/* Priced in dollars, read in francs — the rest of the site
                        quotes FCFA, so a Cameroonian visitor was converting in
                        their head to compare. */}
                    {tier.usd !== undefined && (
                      <span className={`block font-body text-sm mt-1 ${tier.featured ? "text-white/70" : "text-muted-foreground"}`}>
                        {approxFcfa(tier.usd)}
                      </span>
                    )}
                  </div>
                  <p className={`text-sm leading-relaxed mb-6 font-body ${tier.featured ? "text-white/85" : "text-muted-foreground"}`}>{tier.description}</p>
                  <div className={`h-px mb-6 ${tier.featured ? "bg-white/20" : "bg-border"}`} />
                  <ul className="space-y-3 flex-1 mb-8">
                    {tier.features.map((feat) => (
                      <li key={feat.text} className="flex items-start gap-2.5 text-sm">
                        {feat.included ? (
                          <Check size={15} className={`mt-0.5 shrink-0 ${tier.featured ? "text-white" : "text-primary"}`} />
                        ) : (
                          <X size={15} className={`mt-0.5 shrink-0 ${tier.featured ? "text-white/55" : "text-muted-foreground/50"}`} />
                        )}
                        <span className={feat.included ? (tier.featured ? "text-white" : "text-navy font-body") : (tier.featured ? "text-white/55 line-through" : "text-muted-foreground/50 line-through font-body")}>
                          {feat.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={tier.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={tier.featured ? "btn-green w-full text-center !py-3.5" : "btn-outline-primary w-full text-center !py-3.5"}
                  >
                    Get a Quote
                  </a>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-muted-foreground font-body text-sm mt-10">
            All prices are starting rates. Complex projects are scoped individually.{" "}
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">
              Message me for a custom quote.
            </a>
          </p>
        </section>

        {/* ── FAQ ───────────────────────────────────────────────────────────── */}
        <section className="max-w-3xl mx-auto px-6 mb-20">
          <div className="text-center mb-12">
            <span className="text-primary font-body text-sm tracking-widest uppercase mb-4 block">
              Frequently Asked Questions
            </span>
            <h2 className="heading-serif text-3xl md:text-4xl">
              Mobile App Development FAQs
            </h2>
          </div>
          <div className="space-y-4">
            {faqs.map(({ q, a }) => (
              <details
                key={q}
                className="group internal-card !p-0 overflow-hidden"
              >
                <summary className="flex items-center justify-between gap-4 px-6 py-5 cursor-pointer list-none text-navy font-semibold font-body hover:text-primary transition-colors">
                  {q}
                  <span className="shrink-0 text-muted-foreground group-open:rotate-45 transition-transform duration-200 text-xl leading-none">+</span>
                </summary>
                <p className="px-6 pb-5 text-muted-foreground font-body leading-relaxed text-sm border-t border-border pt-4">
                  {a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* ── CTA ───────────────────────────────────────────────────────────── */}
        <section className="max-w-2xl mx-auto px-6 text-center mb-10">
          <h2 className="heading-serif text-3xl md:text-4xl mb-4">
            Ready to build your app?
          </h2>
          <p className="text-muted-foreground font-body mb-8 leading-relaxed">
            Tell us about your idea and we'll scope out the project, timeline, and cost.
            No commitment required.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-green px-10 py-4 text-base"
            >
              Discuss Your App Idea
              <ChevronRight size={18} />
            </a>
            <a
              href="/contact/"
              className="btn-outline-navy px-8 py-4 text-base"
            >
              Contact Us
            </a>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mt-8 text-sm text-muted-foreground font-body">
            <a href="/services/" className="hover:text-primary transition-colors underline underline-offset-4">All Services</a>
            <span className="text-border hidden sm:inline">·</span>
            <a href="/ui-ux-design/" className="hover:text-primary transition-colors underline underline-offset-4">UI/UX Design</a>
            <span className="text-border hidden sm:inline">·</span>
            <a href="/social-media-management/" className="hover:text-primary transition-colors underline underline-offset-4">Social Media Management</a>
            <span className="text-border hidden sm:inline">·</span>
            <a href="/ecommerce-website-design-in-cameroon/" className="hover:text-primary transition-colors underline underline-offset-4">E-commerce Solutions</a>
          </div>
        </section>


        {/* Contextual links into the blog. Every service page linked to
            /blog/ and no further, which left most posts reachable only
            from the listing. See src/data/related-reading.mjs. */}
        <RelatedReading items={RELATED_READING["/mobile-app-development/"]} />

      </main>
      <FloatingChat />
      <ScrollToTop />
    </div>
  </LenisSmoothScroll>
);

export default MobileAppPage;
