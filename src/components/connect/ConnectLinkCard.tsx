import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import OptimisedImage from "@/components/OptimisedImage";
import type { ConnectLink } from "@/data/connect-links";

/**
 * One row of the /connect page.
 *
 * Internal destinations (anything starting with "/") route through React
 * Router so a visitor arriving from a bio link does not pay for a second full
 * page load. Everything else is an outbound link in a new tab with
 * noopener — these are social profiles, so the tab that opened them must not
 * be reachable from them.
 *
 * Both branches render the same inner markup, so there is one place to change
 * how a card looks.
 */

type Props = { link: ConnectLink; delayMs?: number };

const ConnectLinkCard = ({ link, delayMs = 0 }: Props) => {
  const { title, description, icon: Icon, url, thumbnail, featured } = link;
  const isInternal = url.startsWith("/");

  const body = (
    <>
      <span className="connect-tile" aria-hidden="true">
        {thumbnail ? (
          <OptimisedImage
            src={thumbnail}
            alt=""
            width={48}
            height={48}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        ) : (
          <Icon size={featured ? 22 : 19} />
        )}
      </span>

      <span className="min-w-0 flex-1">
        {/* The wrapper is block so the accessible name computed from the
            card's contents gets a boundary here — inline, "Start here" runs
            straight into the title and a screen reader says one word. */}
        {featured && (
          <span className="mb-1.5 block">
            <span className="connect-featured-pill">Start here</span>
          </span>
        )}
        {/* Colour lives in the stylesheet, not here: the featured card is
            inverted onto the ink and retargets these three classes in one
            rule, the way .section-navy does for the rest of the site. */}
        <span className="connect-title">{title}</span>
        {description && <span className="connect-desc">{description}</span>}
      </span>

      {/* The arrow is the only moving part on hover. */}
      <ArrowUpRight size={17} aria-hidden="true" className="connect-arrow" />
    </>
  );

  // fill-mode-both matters: without it the staggered delay would leave every
  // card painted at its final position for a frame before the animation ran.
  const className = [
    "group",
    featured ? "connect-card-featured" : "connect-card",
    "animate-in fade-in slide-in-from-bottom-3 fill-mode-both duration-500 motion-reduce:animate-none",
  ].join(" ");

  if (isInternal) {
    return (
      <Link to={url} className={className} style={{ animationDelay: `${delayMs}ms` }}>
        {body}
      </Link>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      style={{ animationDelay: `${delayMs}ms` }}
    >
      {body}
    </a>
  );
};

export default ConnectLinkCard;
