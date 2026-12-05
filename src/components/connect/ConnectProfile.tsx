import OptimisedImage from "@/components/OptimisedImage";
import CopyProfileLink from "@/components/connect/CopyProfileLink";
import { PROFILE, SOCIALS } from "@/data/connect-links";

/**
 * The top of /connect: portrait, name, what I do, one line of introduction,
 * the social row and the copy-link button.
 *
 * The role line is stored as "Software Developer | Founder | Tech Creator" and
 * split here so the separators can be set in the accent without putting markup
 * in the data file.
 */
const ConnectProfile = () => {
  const roles = PROFILE.title.split("|").map((r) => r.trim());

  return (
    <header className="flex flex-col items-center text-center">
      <div className="connect-avatar-ring animate-in fade-in zoom-in-95 fill-mode-both duration-700 motion-reduce:animate-none">
        <OptimisedImage
          src={PROFILE.avatar}
          alt="Bless Kimbi"
          width={1080}
          height={1080}
          /* The LCP element of the page: never lazy, and fetched ahead of the
             link cards below it. */
          loading="eager"
          // Lowercase and spread, matching HeroSection: React 18.3 does not
          // know fetchPriority, and the camelCase form logs a recognition
          // warning that Lighthouse counts against Best Practices.
          {...({ fetchpriority: "high" } as Record<string, string>)}
          decoding="async"
          className="h-[104px] w-[104px] rounded-full border-2 border-pure-white object-cover sm:h-[120px] sm:w-[120px]"
        />
      </div>

      <h1 className="mt-5 text-[1.75rem] leading-[1.15] tracking-[-0.03em] text-[var(--connect-ink)] sm:text-[2rem] animate-in fade-in slide-in-from-bottom-2 fill-mode-both duration-700 motion-reduce:animate-none">
        {PROFILE.name}
      </h1>

      {/* Sized with clamp so the three roles stay on one line on a phone and
          stop growing past 12.5px on a desktop. Wrapped, the separator lands
          at the start of the second line and reads as a typo. */}
      <p className="mt-2.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[clamp(0.62rem,2.6vw,0.78rem)] font-medium uppercase tracking-[0.1em] text-[var(--connect-ink-soft)] animate-in fade-in fill-mode-both duration-700 motion-reduce:animate-none" style={{ animationDelay: "100ms" }}>
        {roles.map((role, i) => (
          <span key={role} className="inline-flex items-center gap-2">
            {i > 0 && <span aria-hidden="true" className="text-[var(--connect-accent)]">&bull;</span>}
            {role}
          </span>
        ))}
      </p>

      <p className="mt-4 max-w-[30rem] text-[0.95rem] leading-relaxed text-[var(--connect-ink-soft)] animate-in fade-in fill-mode-both duration-700 motion-reduce:animate-none" style={{ animationDelay: "150ms" }}>
        {PROFILE.intro}
      </p>

      <nav
        aria-label="Social profiles"
        className="mt-6 flex flex-wrap items-center justify-center gap-2 animate-in fade-in fill-mode-both duration-700 motion-reduce:animate-none" style={{ animationDelay: "200ms" }}
      >
        {SOCIALS.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="connect-social"
            title={label}
          >
            <Icon size={17} />
            <span className="sr-only">{label}</span>
          </a>
        ))}
      </nav>

      <div className="mt-5 animate-in fade-in fill-mode-both duration-700 motion-reduce:animate-none" style={{ animationDelay: "250ms" }}>
        <CopyProfileLink />
      </div>
    </header>
  );
};

export default ConnectProfile;
