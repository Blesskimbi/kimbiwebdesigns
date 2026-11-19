import { useEffect, useState } from "react";
import { Check, Star } from "lucide-react";
import {
  CFA_CODES,
  CURRENCIES,
  CURRENCY_ORDER_TOP,
  RATES_DATE,
  applyLink,
  plans,
} from "@/data/mentorship.mjs";

/** Sentinel for "my currency isn't listed, let me type the rate myself". */
const OTHER = "OTHER";
const STORE_KEY = "bk-cur";

/** Currencies written tight against their symbol: "€38", not "€ 38". */
const TIGHT_SYMBOLS = ["EUR", "GBP"];

/**
 * Whole units above 100, two decimals below. A price of "KSh 3,528.40" reads
 * as false precision on an approximate rate, and "€ 38.19" under-reads as
 * "€38" if the decimals are dropped.
 */
const fmt = (n: number) =>
  n.toLocaleString(
    "en-US",
    n >= 100
      ? { minimumFractionDigits: 0, maximumFractionDigits: 0 }
      : { minimumFractionDigits: 2, maximumFractionDigits: 2 },
  );

const group = (n: number) => n.toLocaleString("en-US");

/** The picker: the currencies people actually ask in, then everything else. */
const restOfCurrencies = Object.keys(CURRENCIES)
  .filter((code) => !CURRENCY_ORDER_TOP.includes(code))
  .sort((a, b) => CURRENCIES[a].name.localeCompare(CURRENCIES[b].name));

interface MentorshipPricingProps {
  /** Where the Free plan's button goes: straight into the WhatsApp group. */
  communityLink: string;
}

const MentorshipPricing = ({ communityLink }: MentorshipPricingProps) => {
  // Remembering the choice matters here: most visitors arrive from a WhatsApp
  // link, look at the prices, leave to think about it, and come back.
  const [code, setCode] = useState("USD");
  const [otherCode, setOtherCode] = useState("");
  const [otherRate, setOtherRate] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORE_KEY);
      if (saved && CURRENCIES[saved]) setCode(saved);
    } catch {
      /* private mode, or storage blocked — the dollar default is fine */
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORE_KEY, code);
    } catch {
      /* nothing to do: the page works either way */
    }
  }, [code]);

  const isOther = code === OTHER;
  const isCfa = CFA_CODES.includes(code);
  const manualRate = parseFloat(otherRate);
  const hasManualRate = isOther && manualRate > 0;
  const symbol = isOther ? otherCode.toUpperCase().trim() : CURRENCIES[code].symbol;
  const rate = isOther ? manualRate : CURRENCIES[code].rate;

  /** The big number on a card, plus the line of base prices under it. */
  const priceFor = (plan: (typeof plans)[number]) => {
    if (plan.usd === null) return { main: "Let's talk", ref: "Price agreed together", small: true };
    if (plan.usd === 0) return { main: "Free", ref: "No payment", small: false };

    const ref = `$${plan.usd} USD · ${group(plan.xaf)} FCFA`;
    if (isCfa) return { main: `${symbol} ${group(plan.xaf)}`, ref, small: false };
    if (code === "USD") return { main: `$${plan.usd}`, ref, small: false };
    if (isOther && !hasManualRate) return { main: `$${plan.usd}`, ref, small: false };

    const gap = TIGHT_SYMBOLS.includes(code) ? "" : " ";
    const prefix = isOther ? (symbol ? `${symbol} ` : "") : `${symbol}${gap}`;
    return { main: `≈ ${prefix}${fmt(plan.usd * rate)}`, ref, small: false };
  };

  const rateNote = isCfa
    ? "Fixed local price for the CFA franc zone."
    : code === "USD"
      ? "Base price in US dollars."
      : isOther
        ? "Enter how many units of your currency equal 1 US dollar (check Google or your bank) to see your price."
        : `Approximate, using mid-market rates from ${RATES_DATE}. Your bank or transfer service may use a slightly different rate.`;

  return (
    <>
      <div className="marsha-card !rounded-2xl p-5 sm:p-6 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
          <label htmlFor="mentorship-currency" className="font-body font-semibold text-navy text-sm shrink-0">
            Show prices in
          </label>
          <select
            id="mentorship-currency"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="font-body text-[15px] text-navy bg-background border border-border rounded-xl px-3 py-2.5 w-full sm:w-auto sm:min-w-[280px]"
          >
            {CURRENCY_ORDER_TOP.map((c) => (
              <option key={c} value={c}>
                {c} — {CURRENCIES[c].name}
              </option>
            ))}
            <option disabled>──────────</option>
            {restOfCurrencies.map((c) => (
              <option key={c} value={c}>
                {c} — {CURRENCIES[c].name}
              </option>
            ))}
            <option value={OTHER}>Other currency — enter the rate yourself</option>
          </select>
          {isOther && (
            <div className="flex flex-wrap items-center gap-2">
              <input
                value={otherCode}
                onChange={(e) => setOtherCode(e.target.value)}
                maxLength={5}
                placeholder="Code, e.g. BWP"
                aria-label="Currency code"
                className="font-body text-[15px] text-navy bg-background border border-border rounded-xl px-3 py-2.5 w-[150px]"
              />
              <span className="font-body text-sm text-muted-foreground">1 USD =</span>
              <input
                value={otherRate}
                onChange={(e) => setOtherRate(e.target.value)}
                type="number"
                min="0"
                step="any"
                placeholder="rate"
                aria-label="Units per US dollar"
                className="font-body text-[15px] text-navy bg-background border border-border rounded-xl px-3 py-2.5 w-[110px]"
              />
            </div>
          )}
        </div>
        <p className="font-body text-xs text-muted-foreground mt-3 leading-relaxed">{rateNote}</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {plans.map((plan) => {
          const price = priceFor(plan);
          const href = plan.id === "free" ? communityLink : applyLink(plan.waPlan);
          return (
            <div
              key={plan.id}
              className={`marsha-card flex flex-col ${plan.featured ? "ring-2 ring-gold" : ""}`}
            >
              {plan.badge && (
                <div className="bg-gold text-background font-body text-xs font-semibold uppercase tracking-widest text-center py-2 flex items-center justify-center gap-1.5">
                  <Star size={12} aria-hidden="true" /> {plan.badge}
                </div>
              )}
              <div className="p-6 flex flex-col flex-1">
                <p className="font-body font-semibold text-navy">{plan.name}</p>
                <p className="font-body text-sm text-muted-foreground">{plan.duration}</p>
                <p
                  className={`font-display font-bold text-navy leading-tight mt-4 break-words ${price.small ? "text-2xl" : "text-3xl"}`}
                >
                  {price.main}
                </p>
                <p className="font-body text-xs text-muted-foreground mt-1 min-h-[1.25rem]">{price.ref}</p>
                <ul className="space-y-2.5 flex-1 my-6">
                  {plan.features.map((feature: string) => (
                    <li key={feature} className="flex items-start gap-2.5 font-body text-sm text-navy">
                      <Check size={15} className="text-gold mt-1 shrink-0" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${plan.featured ? "btn-green" : "btn-outline-navy"} w-full text-center justify-center`}
                >
                  {plan.cta}
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default MentorshipPricing;
