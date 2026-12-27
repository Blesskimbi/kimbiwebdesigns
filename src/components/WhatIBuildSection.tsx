import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { STARTING_PRICE } from "@/data/pricing.mjs";
import { cities, cityPath } from "@/data/cities.mjs";

gsap.registerPlugin(ScrollTrigger);

/**
 * The plain-facts block, sitting directly under the hero.
 *
 * Everything else on the homepage sells: "conversion-focused", "real results",
 * "why work with me". None of it answers the two questions a stranger — or an
 * assistant being asked who Bless Kimbi is — actually needs answered: what does
 * he build, and what does he build it with. The audit found "full-stack" and
 * "mobile developer" appeared nowhere on the homepage at all.
 *
 * So this is deliberately unpersuasive. Short lists of checkable nouns, in the
 * order someone evaluating him would want them, high enough up the page that a
 * crawler reading only the first screenful still gets the whole answer.
 */

const BUILDS = [
  "Business websites",
  "Online stores with Mobile Money payments",
  "Web applications",
  "Mobile apps",
];

/** The stack, in the order it comes up on a project. */
const TOOLS = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Python",
  "PostgreSQL",
  "Flutter",
];

const STEPS = [
  { n: "01", label: "Agree the goal", text: "What the site has to do, and for whom." },
  { n: "02", label: "Design it", text: "Layout and look, approved before anything is built." },
  { n: "03", label: "Build it", text: "Custom code, mobile-first, SEO done during the build." },
  { n: "04", label: "Test and launch", text: "Checked on real phones and connections, then handed over." },
];

const WHATSAPP =
  "https://wa.me/237670270529?text=Hi%20Bless%2C%20I%27d%20like%20a%20quote%20for%20a%20project.";

const WhatIBuildSection = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-fact-col]", {
        scrollTrigger: { trigger: sectionRef.current, start: "top 82%" },
        opacity: 0,
        y: 28,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-white border-t border-border" id="what-i-build">
      <div className="max-w-6xl mx-auto">
        <span className="section-label">What I Do</span>
        <h2 className="heading-serif text-3xl md:text-4xl mb-5 heading-underline">
          A full-stack developer in <span className="text-gold">Buea, Cameroon</span>
        </h2>
        <p className="text-muted-foreground font-body leading-relaxed mb-12 max-w-2xl">
          I build websites, web apps and mobile apps for businesses and founders in Cameroon and
          abroad. Projects start from {STARTING_PRICE}, and you get an itemised quote before
          anything begins.
        </p>

        <div className="grid md:grid-cols-3 gap-10 lg:gap-14">
          <div data-fact-col>
            <h3 className="font-display font-bold text-lg text-navy mb-4">What I build</h3>
            <ul className="space-y-2.5">
              {BUILDS.map((item) => (
                <li
                  key={item}
                  className="font-body text-navy text-sm md:text-base pl-4 border-l-2 border-gold/40 leading-snug"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div data-fact-col>
            <h3 className="font-display font-bold text-lg text-navy mb-4">Tools I use</h3>
            {/* Chips rather than a list: a stack is a set, not a sequence, and
                a reader scans it for one name rather than reading it through. */}
            <ul className="flex flex-wrap gap-2">
              {TOOLS.map((tool) => (
                <li
                  key={tool}
                  className="font-body text-sm text-navy bg-muted border border-border rounded-full px-3 py-1"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </div>

          <div data-fact-col>
            <h3 className="font-display font-bold text-lg text-navy mb-4">How a project runs</h3>
            <ol className="space-y-3">
              {STEPS.map((step) => (
                <li key={step.n} className="flex gap-3">
                  <span className="font-display text-gold text-xs font-bold pt-1 tabular-nums">
                    {step.n}
                  </span>
                  <span>
                    <span className="block font-body font-semibold text-navy text-sm">
                      {step.label}
                    </span>
                    <span className="block font-body text-muted-foreground text-sm leading-snug">
                      {step.text}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* The location pages were reachable only from the footer. Buea is the
            best-performing page on the site after the homepage — 219
            impressions at position 13.8 — and nothing in the body of the
            homepage pointed at it. Buea leads because it is the one he is
            actually in. */}
        <div className="mt-12 pt-8 border-t border-border">
          <h3 className="font-display font-bold text-lg text-navy mb-4">Where I work</h3>
          <ul className="flex flex-wrap gap-2">
            {cities.map(({ slug, name }: { slug: string; name: string }) => (
              <li key={slug}>
                <Link
                  to={cityPath(slug)}
                  className="inline-block font-body text-sm text-navy border border-border rounded-full px-4 py-1.5 hover:border-primary hover:text-primary transition-colors"
                >
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-3 items-center mt-10">
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn-green">
            Get a quote on WhatsApp <ArrowRight size={14} />
          </a>
          <a href="/projects/" className="btn-outline-navy">
            See my work
          </a>
        </div>
      </div>
    </section>
  );
};

export default WhatIBuildSection;
