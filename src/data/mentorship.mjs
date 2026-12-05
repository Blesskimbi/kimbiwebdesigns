/**
 * The mentorship plans and the currency table behind the price switcher on
 * /community/.
 *
 * It lives in src/data as .mjs for the same reason the cities and the SEO FAQs
 * do: scripts/schema.mjs imports the plans to build the Course and Offer
 * markup, so the structured data and the prices a visitor actually sees come
 * from one place and cannot drift apart.
 */

/** WhatsApp number in international format, digits only. */
export const MENTORSHIP_WHATSAPP = "237670270529";

/** When the rates below were last checked. Shown next to converted prices. */
export const RATES_DATE = "19 Nov 2026";

// The CFA franc is pegged to the euro at a fixed 655.957, so its dollar rate
// is derived rather than quoted on its own.
const EUR = 0.909039;
const CFA = EUR * 655.957;

/**
 * Units of each currency per 1 US dollar. Mid-market and approximate — the
 * page says so, and the only exact prices are the USD base and the CFA franc.
 */
export const CURRENCIES = {
  USD: { name: "US Dollar", symbol: "$", rate: 1 },
  XAF: { name: "Central African CFA franc (Cameroon, Gabon, Chad, Congo…)", symbol: "FCFA", rate: CFA },
  XOF: { name: "West African CFA franc (Senegal, Côte d'Ivoire…)", symbol: "CFA", rate: CFA },
  NGN: { name: "Nigerian Naira", symbol: "₦", rate: 1345 },
  GHS: { name: "Ghanaian Cedi", symbol: "GH₵", rate: 11.5 },
  KES: { name: "Kenyan Shilling", symbol: "KSh", rate: 128.6 },
  ZAR: { name: "South African Rand", symbol: "R", rate: 17.28 },
  UGX: { name: "Ugandan Shilling", symbol: "USh", rate: 3650 },
  TZS: { name: "Tanzanian Shilling", symbol: "TSh", rate: 2450 },
  RWF: { name: "Rwandan Franc", symbol: "FRw", rate: 1450 },
  EGP: { name: "Egyptian Pound", symbol: "E£", rate: 48.5 },
  MAD: { name: "Moroccan Dirham", symbol: "MAD", rate: 9.9 },
  ETB: { name: "Ethiopian Birr", symbol: "Br", rate: 155 },
  ZMW: { name: "Zambian Kwacha", symbol: "ZK", rate: 24 },
  BWP: { name: "Botswana Pula", symbol: "P", rate: 14.13 },
  MUR: { name: "Mauritian Rupee", symbol: "Rs", rate: 46.84 },
  LYD: { name: "Libyan Dinar", symbol: "LD", rate: 6.47 },
  EUR: { name: "Euro", symbol: "€", rate: EUR },
  GBP: { name: "British Pound", symbol: "£", rate: 0.759863 },
  CAD: { name: "Canadian Dollar", symbol: "CA$", rate: 1.429271 },
  AUD: { name: "Australian Dollar", symbol: "A$", rate: 1.489406 },
  NZD: { name: "New Zealand Dollar", symbol: "NZ$", rate: 1.809586 },
  CHF: { name: "Swiss Franc", symbol: "CHF", rate: 0.842111 },
  SEK: { name: "Swedish Krona", symbol: "kr", rate: 10.139388 },
  NOK: { name: "Norwegian Krone", symbol: "kr", rate: 9.683988 },
  DKK: { name: "Danish Krone", symbol: "kr", rate: 6.794631 },
  PLN: { name: "Polish Zloty", symbol: "zł", rate: 4.016244 },
  CZK: { name: "Czech Koruna", symbol: "Kč", rate: 22.204282 },
  HUF: { name: "Hungarian Forint", symbol: "Ft", rate: 336.090783 },
  RON: { name: "Romanian Leu", symbol: "lei", rate: 4.861783 },
  ISK: { name: "Icelandic Krona", symbol: "kr", rate: 124.724637 },
  TRY: { name: "Turkish Lira", symbol: "₺", rate: 50.462612 },
  RUB: { name: "Russian Ruble", symbol: "₽", rate: 81.832846 },
  ILS: { name: "Israeli Shekel", symbol: "₪", rate: 3.290066 },
  AED: { name: "UAE Dirham", symbol: "AED", rate: 3.6725 },
  SAR: { name: "Saudi Riyal", symbol: "SAR", rate: 3.75 },
  QAR: { name: "Qatari Riyal", symbol: "QAR", rate: 3.64 },
  KWD: { name: "Kuwaiti Dinar", symbol: "KD", rate: 0.311518 },
  BHD: { name: "Bahraini Dinar", symbol: "BD", rate: 0.376 },
  OMR: { name: "Omani Rial", symbol: "OMR", rate: 0.384791 },
  INR: { name: "Indian Rupee", symbol: "₹", rate: 93.291317 },
  PKR: { name: "Pakistani Rupee", symbol: "Rs", rate: 276.556183 },
  LKR: { name: "Sri Lankan Rupee", symbol: "Rs", rate: 332.9669 },
  NPR: { name: "Nepalese Rupee", symbol: "Rs", rate: 149.336076 },
  CNY: { name: "Chinese Yuan", symbol: "¥", rate: 6.668015 },
  JPY: { name: "Japanese Yen", symbol: "¥", rate: 159.927106 },
  KRW: { name: "South Korean Won", symbol: "₩", rate: 1327.774701 },
  HKD: { name: "Hong Kong Dollar", symbol: "HK$", rate: 7.845422 },
  TWD: { name: "Taiwan Dollar", symbol: "NT$", rate: 32.921992 },
  SGD: { name: "Singapore Dollar", symbol: "S$", rate: 1.289544 },
  MYR: { name: "Malaysian Ringgit", symbol: "RM", rate: 4.113044 },
  THB: { name: "Thai Baht", symbol: "฿", rate: 33.889674 },
  IDR: { name: "Indonesian Rupiah", symbol: "Rp", rate: 18261.094611 },
  PHP: { name: "Philippine Peso", symbol: "₱", rate: 63.685475 },
  KZT: { name: "Kazakhstani Tenge", symbol: "₸", rate: 449.861397 },
  BRL: { name: "Brazilian Real", symbol: "R$", rate: 5.887025 },
  MXN: { name: "Mexican Peso", symbol: "MX$", rate: 18.887315 },
  ARS: { name: "Argentine Peso", symbol: "AR$", rate: 1559.723794 },
  CLP: { name: "Chilean Peso", symbol: "CLP$", rate: 1006.239115 },
  COP: { name: "Colombian Peso", symbol: "COL$", rate: 3365.377359 },
  TTD: { name: "Trinidad & Tobago Dollar", symbol: "TT$", rate: 6.783797 },
};

/** Pinned to the top of the picker: where the people who ask actually live. */
export const CURRENCY_ORDER_TOP = ["USD", "XAF", "XOF", "NGN", "GHS", "KES", "ZAR", "EUR", "GBP", "CAD"];

/** The CFA franc zone pays a round local figure, not a converted one. */
export const CFA_CODES = ["XAF", "XOF"];

/**
 * The plans. `usd` is the base price and `xaf` the fixed CFA franc price;
 * every other currency is converted from `usd`. A plan with a null price is
 * quoted case by case.
 */
export const plans = [
  {
    id: "free",
    name: "Free",
    duration: "Community access",
    usd: 0,
    xaf: 0,
    waPlan: "the Free plan (community access)",
    cta: "Join for free",
    featured: false,
    features: [
      "Join my tech community",
      "Attend my free live sessions when they hold",
      "Message me if you have a question",
      "This beginner's guide, to read and come back to",
    ],
  },
  {
    id: "one-month",
    name: "1 Month",
    duration: "Start building websites",
    usd: 42,
    xaf: 25000,
    waPlan: "the 1 Month plan",
    cta: "Choose 1 Month",
    featured: false,
    features: [
      "Build websites with no-code tools like WordPress",
      "Use AI tools to plan and build websites faster",
      "Coding advice and a curated list of videos to watch",
      "Live sessions with me",
      "Finish with real projects you built yourself",
    ],
  },
  {
    id: "two-months",
    name: "2 Months",
    duration: "More time, more support",
    usd: 84,
    xaf: 50000,
    waPlan: "the 2 Months plan",
    cta: "Choose 2 Months",
    featured: true,
    badge: "Best value",
    features: [
      "Everything in the 1 Month plan",
      "3 live sessions with me every week",
      "I'm available to answer your questions throughout",
      "Feedback on your projects, the way a professional would review them",
      "More projects and a portfolio you can show people",
      "How to find, price and talk to your first client",
    ],
  },
  {
    id: "custom",
    name: "Custom",
    duration: "Longer period · learn to code",
    usd: null,
    xaf: null,
    waPlan: "a Custom plan",
    cta: "DM me for a quote",
    featured: false,
    features: [
      "I teach you to code: HTML, CSS, JavaScript and beyond",
      "We plan together how you want to learn",
      "Longer than 2 months, at a pace that fits your life",
      "Web development only",
    ],
  },
];

/** The message I ask people to send, pre-filled per plan. */
export const applyTemplate = (plan) =>
  `Hello Bless, I'm interested in ${plan || "your web development mentorship"}.\n\n` +
  `Name: \nPlan: ${plan ? plan.replace(/^the |^a /, "") : ""}\n` +
  `Current level: \nWhat I want to achieve: \nHours per week I can commit: `;

/** wa.me link carrying that message. */
export const applyLink = (plan) =>
  `https://wa.me/${MENTORSHIP_WHATSAPP}?text=${encodeURIComponent(applyTemplate(plan))}`;
