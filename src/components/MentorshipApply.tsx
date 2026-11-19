import { useState } from "react";
import { Copy, MessageCircle } from "lucide-react";
import { MENTORSHIP_WHATSAPP, applyLink, applyTemplate } from "@/data/mentorship.mjs";

/** Pretty-printed version of the number the wa.me links use. */
const DISPLAY_NUMBER = "+237 675 126 845";

/**
 * The closing block of /community/: what to put in the first message, and the
 * two ways to send it. The copy button exists for the people who would rather
 * paste the template into their own chat than open a pre-filled one.
 */
interface MentorshipApplyProps {
  /** Section number, so the page owns the running order and this never drifts. */
  eyebrow: string;
}

const MentorshipApply = ({ eyebrow }: MentorshipApplyProps) => {
  const [copied, setCopied] = useState(false);

  const copyTemplate = async () => {
    try {
      await navigator.clipboard.writeText(applyTemplate(""));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard denied: the WhatsApp button next to it still works */
    }
  };

  return (
    <div className="rounded-[2rem] bg-navy text-background p-6 sm:p-10">
      <span className="font-body text-xs font-medium uppercase tracking-[0.18em] text-gold mb-4 block">
        {eyebrow}
      </span>
      <h2 className="font-display text-2xl md:text-4xl leading-tight mb-4">
        Ready to start? Message me on WhatsApp
      </h2>
      <p className="font-body text-background/75 leading-relaxed max-w-xl">
        If you are interested, send me <strong className="text-background">one clear, complete message</strong>.
        Messages like "hi" or "I want to learn" without details take much longer to answer.
      </p>

      <div className="rounded-2xl bg-background text-navy p-5 sm:p-6 my-7">
        <p className="font-body font-semibold text-gold mb-2">Please include:</p>
        <ol className="list-decimal pl-5 space-y-1 font-body text-sm text-muted-foreground">
          <li>Your full name</li>
          <li>The plan you want: Free, 1 Month, 2 Months or Custom</li>
          <li>Your current level (complete beginner is perfectly fine)</li>
          <li>What you want to achieve with web development</li>
          <li>How many hours a week you can commit</li>
        </ol>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <a
          href={applyLink("")}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-green w-full sm:w-auto px-8 py-4 text-base"
        >
          <MessageCircle size={20} aria-hidden="true" />
          Message me on WhatsApp
        </a>
        <button type="button" onClick={copyTemplate} className="btn-outline-white w-full sm:w-auto px-8 py-4 text-base">
          <Copy size={18} aria-hidden="true" />
          {copied ? "Copied" : "Copy a message template"}
        </button>
      </div>

      <dl className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-9 font-body text-sm">
        {[
          { label: "WhatsApp", value: DISPLAY_NUMBER, href: `https://wa.me/${MENTORSHIP_WHATSAPP}` },
          { label: "Email", value: "blesskimbi10@gmail.com", href: "mailto:blesskimbi10@gmail.com" },
          { label: "Website", value: "blesskimbi.com", href: "/" },
          { label: "Socials", value: "@blesskimbi", href: "https://www.tiktok.com/@blesskimbi" },
        ].map(({ label, value, href }) => (
          <div key={label}>
            <dt className="text-[11px] uppercase tracking-[0.1em] text-background/60">{label}</dt>
            <dd className="font-semibold mt-0.5 break-words">
              <a href={href} className="hover:text-gold transition-colors">
                {value}
              </a>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

export default MentorshipApply;
