import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import ServicesSection from "@/components/ServicesSection";
import CaseStudiesSection from "@/components/CaseStudiesSection";
import PricingSection from "@/components/PricingSection";
import RelatedReading from "@/components/RelatedReading";
import { RELATED_READING } from "@/data/related-reading.mjs";
import ContactSection from "@/components/ContactSection";
import FloatingChat from "@/components/FloatingChat";
import ScrollToTop from "@/components/ScrollToTop";
import LenisSmoothScroll from "@/components/LenisSmoothScroll";

const ServicesPage = () => (
    <LenisSmoothScroll>
        <Helmet>
            <title>Web Design &amp; Development Services | Bless Kimbi, Cameroon</title>
            <meta name="description" content="Professional web design, SEO, social media management &amp; mobile app development. Based in Buea, helping businesses across Cameroon and Africa grow online." />
            <meta name="robots" content="index, follow" />
            <link rel="canonical" href="https://blesskimbi.com/services/" />
            <meta property="og:title" content="Web Design &amp; Development Services | Bless Kimbi" />
            <meta property="og:description" content="Professional web design, SEO, social media management &amp; mobile app development. Based in Buea, helping businesses across Cameroon and Africa grow online." />
            <meta property="og:url" content="https://blesskimbi.com/services/" />
            <meta property="og:type" content="website" />
            <meta property="og:image" content="https://blesskimbi.com/og-image.png" />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content="Web Design &amp; Development Services | Bless Kimbi" />
            <meta name="twitter:description" content="Professional web design, SEO optimization, social media management, mobile app development and more. Based in Buea, serving businesses across Cameroon and Africa." />
            <meta name="twitter:image" content="https://blesskimbi.com/og-image.png" />
        </Helmet>

        <Navbar />
        <div className="relative min-h-screen bg-background overflow-x-clip">
            <div className="pt-20">
                {/* pb-2 left eight pixels between this heading and the dark
                    section below it, so the H1 read as jammed against the band
                    rather than introducing it. It needs room to be a title. */}
                <div className="max-w-6xl mx-auto px-6 pt-12 pb-16 md:pb-20 text-center">
                    <span className="section-label">Services</span>
                    <h1 className="heading-serif text-4xl sm:text-5xl md:text-6xl mb-5">
                        Web Design &amp; <span className="text-gradient-primary">Development Services</span>
                    </h1>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-body leading-relaxed">
                        Websites, online stores, web apps and mobile apps, with the SEO groundwork done
                        during the build. For businesses and founders wherever they are.
                    </p>
                </div>
                <ServicesSection isPage />
                <CaseStudiesSection />
                <PricingSection />
                {/* Contextual links into the blog. See
                    src/data/related-reading.mjs — before this, no service page
                    linked to a single post. */}
                <RelatedReading items={RELATED_READING["/services/"]} />
                <ContactSection />
            </div>
            <FloatingChat />
            <ScrollToTop />
        </div>
    </LenisSmoothScroll>
);

export default ServicesPage;
