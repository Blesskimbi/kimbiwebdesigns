import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, Link2 } from "lucide-react";
import { PROFILE } from "@/data/connect-links";

/**
 * Copies the page's own URL, with a toast.
 *
 * Two things this has to survive, because the traffic here comes from TikTok
 * and Instagram bios:
 *   - the in-app browsers those links open, where navigator.clipboard is
 *     sometimes missing or throws, hence the execCommand fallback;
 *   - the toast outliving the component, hence the cleared timeout.
 *
 * The toast is local rather than the app's Sonner instance: Sonner is themed
 * for the cream site and lands bottom-right, and this page is the one surface
 * on the site that is white and blush.
 */
const COPIED_FOR = 2200;

/** Clipboard API where it exists, a hidden textarea where it does not. */
async function writeToClipboard(text: string) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Permission denied or an insecure context — fall through.
  }

  try {
    const el = document.createElement("textarea");
    el.value = text;
    el.setAttribute("readonly", "");
    el.style.position = "fixed";
    el.style.opacity = "0";
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(el);
    return ok;
  } catch {
    return false;
  }
}

const CopyProfileLink = () => {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => () => clearTimeout(timer.current), []);

  const onCopy = async () => {
    const ok = await writeToClipboard(PROFILE.url);
    if (!ok) return;
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), COPIED_FOR);
  };

  // Announced politely so a screen reader hears the result without the toast
  // stealing focus.
  const toast = (
    <div
      role="status"
      aria-live="polite"
      className={
        copied
          ? "connect-toast fixed bottom-6 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-full border border-[var(--connect-tint-200)] bg-[var(--connect-ink)] px-4 py-2.5 text-[13px] font-medium text-pure-white shadow-[0_12px_34px_-12px_rgba(22,20,26,0.5)]"
          : "sr-only"
      }
    >
      {copied ? "Profile link copied to clipboard" : ""}
    </div>
  );

  return (
    <>
      <button type="button" onClick={onCopy} className="connect-copy">
        {copied ? <Check size={14} aria-hidden="true" /> : <Link2 size={14} aria-hidden="true" />}
        {copied ? "Link copied" : "Copy my link"}
      </button>

      {/* Portalled to the body on purpose. The entrance animations on this
          page are CSS animations whose keyframes carry a transform, and an
          element running one of those becomes the containing block for any
          fixed-position descendant — so rendered in place, the toast anchored
          itself to the small box around this button instead of the viewport.
          Guarded for the prerender, which has no document until it mounts. */}
      {typeof document === "undefined" ? toast : createPortal(toast, document.body)}
    </>
  );
};

export default CopyProfileLink;
