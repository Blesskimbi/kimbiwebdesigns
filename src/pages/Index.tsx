import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WhatIBuildSection from "@/components/WhatIBuildSection";
import ServicesSection from "@/components/ServicesSection";
import ProjectsSection from "@/components/ProjectsSection";
import ValuePropsSection from "@/components/ValuePropsSection";
import StatsBarSection from "@/components/StatsBarSection";
import BlogPreviewSection from "@/components/BlogPreviewSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FaqSection from "@/components/FaqSection";
import LenisSmoothScroll from "@/components/LenisSmoothScroll";
import FloatingChat from "@/components/FloatingChat";
import ScrollToTop from "@/components/ScrollToTop";

const Index = () => {
  return (
    <LenisSmoothScroll>
      <Helmet>
        <title>Bless Kimbi | Full-Stack Developer &amp; Web Designer in Cameroon</title>
        <meta name="description" content="Bless Kimbi is a full-stack developer and web designer in Cameroon building websites, web apps and mobile apps. Based in Buea." />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <link rel="canonical" href="https://blesskimbi.com/" />
        <meta property="og:title" content="Bless Kimbi | Full-Stack Developer &amp; Web Designer in Cameroon" />
        <meta property="og:description" content="Bless Kimbi is a full-stack developer and web designer in Cameroon building websites, web apps and mobile apps. Based in Buea." />
        <meta property="og:url" content="https://blesskimbi.com/" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://blesskimbi.com/og-image.png" />
        <meta name="twitter:title" content="Bless Kimbi | Full-Stack Developer &amp; Web Designer in Cameroon" />
        <meta name="twitter:description" content="Bless Kimbi is a full-stack developer and web designer in Cameroon building websites, web apps and mobile apps. Based in Buea." />
        <meta name="twitter:image" content="https://blesskimbi.com/og-image.png" />
      </Helmet>
      <Navbar />
      <div className="relative min-h-screen bg-background overflow-x-clip">
        <HeroSection />
        {/* The plain statement of what he does, before anything that sells it. */}
        <WhatIBuildSection />
        <ServicesSection />
        <ProjectsSection />
        <ValuePropsSection />
        <StatsBarSection />
        <BlogPreviewSection />
        <TestimonialsSection />
        <FaqSection />
        <FloatingChat />
        <ScrollToTop />
      </div>
    </LenisSmoothScroll>
  );
};

export default Index;
