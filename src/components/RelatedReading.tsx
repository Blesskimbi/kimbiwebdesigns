import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

/**
 * "Related reading" — contextual links from a service or location page into
 * the blog.
 *
 * See src/data/related-reading.mjs for why this exists: before it, no service
 * or city page linked to a single post, so most of the blog was reachable only
 * from the listing page.
 *
 * Deliberately plain. The job is to be a credible route onward for a reader
 * part-way through deciding something, not a feed widget — so the labels say
 * what the reader gets rather than repeating the post's headline, and there are
 * never more than three.
 */

export type ReadingItem = { slug: string; label: string; note: string };

const RelatedReading = ({
  items,
  heading = "Related reading",
}: {
  items: ReadingItem[];
  heading?: string;
}) => {
  if (!items?.length) return null;

  return (
    <section className="max-w-3xl mx-auto px-6 mb-20">
      <h2 className="heading-serif text-2xl md:text-3xl mb-6">{heading}</h2>
      <ul className="grid gap-3">
        {items.map(({ slug, label, note }) => (
          <li key={slug}>
            <Link
              to={`/blog/${slug}/`}
              className="block internal-card !py-4 hover:border-primary transition-colors"
            >
              <span className="flex items-center justify-between gap-3">
                <span className="font-body text-navy text-sm font-semibold">{label}</span>
                <ArrowRight className="w-4 h-4 text-muted-foreground shrink-0" />
              </span>
              <span className="block font-body text-muted-foreground text-sm mt-1 leading-snug">
                {note}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default RelatedReading;
