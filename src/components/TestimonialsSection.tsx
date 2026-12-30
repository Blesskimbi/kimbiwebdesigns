import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

/**
 * Client feedback, on the ink ground.
 *
 * Rebuilt because the previous version had two real faults rather than a
 * styling preference.
 *
 * The rating pill was `bg-white` with `text-navy` inside it. Tailwind's white
 * is remapped to cream in this repo, and the ink-mode rules in index.css
 * retarget every `.text-navy` inside `.section-navy` to cream — so it was
 * cream text on a cream pill, invisible. The override is scoped to the
 * section, not to the ground each element actually sits on, so any
 * deliberately light surface inside a dark section hits this. The fix is to
 * stop fighting the system: the pill is now the same dark surface as the
 * cards, which is what ink mode already expects.
 *
 * And the section ended in a "Find us" card with a map and a Get directions
 * link. There is no premises to find — this is a service-area business with no
 * public address by design — and the pin sat at Google's derived centroid for
 * a country-wide service area, roughly 490 km from Buea. A direction link to
 * the middle of nowhere is worse than no map. The full version still lives on
 * the contact page.
 *
 * What is left is the thing that actually does the work: three real clients,
 * their words, and a route to the reviews.
 */

const testimonials = [
  {
    quote:
      "Super impressed with the design quality. Everything feels modern, responsive, and user-friendly. They also helped me understand how to manage my site after delivery.",
    name: "FiHof",
    role: "CEO, FiHof Foundation",
  },
  {
    quote:
      "I've worked with a few designers before, but this was by far the smoothest experience. Great communication and even better results.",
    name: "Vibecraftstudios",
    role: "MC & Event Host",
  },
  {
    quote:
      "My online presence completely changed after they re-built my E-commerce store. It now looks like a real brand, not just a small business page.",
    name: "Shopfluxx",
    role: "Owner, Shopfluxx",
  },
];

/** The Google Business Profile reviews, where the rating can be checked. */
const GOOGLE_REVIEWS =
  "https://www.google.com/maps/place/Bless+Kimbi+Web+Developer/@7.3493886,6.9938171,2861775m/data=!3m1!1e3!4m16!1m7!3m6!1s0x2bbd72378f7a550b:0xdddc2079f054ced9!2sBless+Kimbi+Web+Developer!8m2!3d7.3696175!4d12.2940041!16s%2Fg%2F11zck5qn46!3m7!1s0x2bbd72378f7a550b:0xdddc2079f054ced9!8m2!3d7.3696175!4d12.2940041!9m1!1b1!16s%2Fg%2F11zck5qn46!5m1!1e1?entry=ttu";

const Stars = ({ size = 13 }: { size?: number }) => (
  <span className="flex gap-0.5" aria-hidden="true">
    {[...Array(5)].map((_, i) => (
      <Star key={i} size={size} className="fill-gold text-gold" />
    ))}
  </span>
);

const TestimonialsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    containScroll: "trimSnaps",
  });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((i: number) => emblaApi?.scrollTo(i), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headingRef.current, {
        scrollTrigger: { trigger: headingRef.current, start: "top 85%" },
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-navy">
      <div className="max-w-5xl mx-auto">
        <div ref={headingRef} className="text-center mb-14">
          <span className="section-label">Client feedback</span>
          <h2 className="heading-serif text-3xl md:text-5xl mb-5 heading-underline">
            What my <span className="text-gold">clients say</span>
          </h2>
          {/* The same dark surface as the cards, so ink mode's text rules land
              the right way round, and the rating names where it can be
              checked rather than floating free. */}
          <a
            href={GOOGLE_REVIEWS}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full border border-background/15 bg-background/[0.06] px-5 py-2.5 transition-colors hover:border-background/35"
          >
            <Stars size={14} />
            <span className="font-body text-sm font-semibold text-navy">5.0 on Google</span>
            <span className="font-body text-sm text-muted-foreground">Read the reviews</span>
          </a>
        </div>

        <div className="relative">
          <div ref={emblaRef} className="overflow-hidden">
            <div className="flex gap-5">
              {testimonials.map((t) => (
                <figure
                  key={t.name}
                  className="marsha-card flex-none w-full md:w-[calc(50%-10px)] p-7 md:p-8 flex flex-col"
                >
                  {/* A quote mark rather than an invented avatar: the initials
                      circle implied a photo nobody has, and three coloured
                      discs were the loudest thing in the section. */}
                  <span
                    aria-hidden="true"
                    className="font-display text-gold text-5xl leading-none mb-3 select-none"
                  >
                    &ldquo;
                  </span>
                  <blockquote className="font-body text-navy text-[15px] md:text-base leading-[1.75] flex-1">
                    {t.quote}
                  </blockquote>
                  <figcaption className="mt-6 pt-5 border-t border-border flex items-center justify-between gap-4">
                    <span>
                      <span className="block font-display font-bold text-navy text-sm">
                        {t.name}
                      </span>
                      <span className="block font-body text-muted-foreground text-xs mt-0.5">
                        {t.role}
                      </span>
                    </span>
                    <Stars />
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <button
            onClick={scrollPrev}
            className="absolute -left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-background/20 bg-navy text-navy items-center justify-center transition-colors hover:border-background/50 hidden lg:flex"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={scrollNext}
            className="absolute -right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-background/20 bg-navy text-navy items-center justify-center transition-colors hover:border-background/50 hidden lg:flex"
            aria-label="Next testimonial"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        <div className="flex justify-center gap-2 mt-9">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              onClick={() => scrollTo(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === selectedIndex
                  ? "w-7 bg-gold"
                  : "w-1.5 bg-background/25 hover:bg-background/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
