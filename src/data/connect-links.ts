import type { ComponentType } from "react";
import {
  BookOpen, Briefcase, Facebook, Github, Globe, Instagram, LayoutGrid,
  Linkedin, MessageCircle, Users, type LucideIcon,
} from "lucide-react";
import { TikTokIcon, YoutubeIcon } from "@/components/icons/BrandIcons";

/**
 * The /connect link-in-bio page, as data.
 *
 * This file is the only thing that needs editing to change what the page
 * shows: reorder, retitle, swap a URL, hide a card or promote one to the
 * featured slot without touching a component. The page sorts by `order` and
 * drops anything `active: false`, so a link can be parked rather than
 * deleted.
 *
 * The URLs are the ones already used by the navbar, the footer and the
 * sameAs block in index.html — one set of profiles across the whole site.
 */

/**
 * Any icon that takes `size` and `className`: a lucide glyph, or one of the
 * hand-rolled brand marks in components/icons. Written as a union rather than
 * one shared shape because lucide's components carry propTypes that declare
 * `size` as string | number, which no narrower signature accepts.
 */
export type ConnectIcon = LucideIcon | ComponentType<{ size?: number; className?: string }>;

export type ConnectLink = {
  /** Stable key. Also used for analytics labels if that is ever added. */
  id: string;
  title: string;
  /** One short line under the title. Optional — several links need none. */
  description?: string;
  icon: ConnectIcon;
  /** A path starting with "/" routes internally; anything else opens a tab. */
  url: string;
  /** Square image shown in place of the icon tile. Optional. */
  thumbnail?: string;
  /** Rendered large, above the list. More than one is allowed. */
  featured?: boolean;
  /** false keeps the entry here but off the page. */
  active: boolean;
  order: number;
};

export const PROFILE = {
  name: "Bless Kimbi",
  /** Shown under the name, split on "|" so the separators can be styled. */
  title: "Software Developer | Founder | Tech Creator",
  intro:
    "Building digital experiences, exploring technology and sharing my journey along the way.",
  avatar: "/blesskimbi.png",
  /** What the copy button puts on the clipboard. */
  url: "https://blesskimbi.com/connect",
} as const;

/**
 * The icon row under the intro. Social profiles only — WhatsApp is a card
 * rather than an icon here, both because it is a conversation and not a feed,
 * and because six icons is what fits on one line on a 360px phone. A seventh
 * wraps onto a row by itself and looks like a mistake.
 */
export const SOCIALS: { label: string; href: string; icon: ConnectIcon }[] = [
  { label: "Instagram", href: "https://instagram.com/blesskimbi", icon: Instagram },
  { label: "TikTok", href: "https://www.tiktok.com/@blesskimbi", icon: TikTokIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/bless-kimbi-09413936a/", icon: Linkedin },
  { label: "Facebook", href: "https://www.facebook.com/blesskimbi", icon: Facebook },
  { label: "GitHub", href: "https://github.com/Blesskimbi", icon: Github },
  { label: "YouTube", href: "https://www.youtube.com/@blesskimbi", icon: YoutubeIcon },
];

const WHATSAPP_DM =
  "https://wa.me/237670270529?text=Hi%20Bless%2C%20let%27s%20discuss%20my%20project.";

/** The Everythx community WhatsApp group. */
const COMMUNITY_GROUP = "https://chat.whatsapp.com/GarXmDaTt5568CK4ZtFkfE";

/** The free beginner's guide, which is the /community page's own content. */
const GUIDE = "/community/";

export const CONNECT_LINKS: ConnectLink[] = [
  {
    id: "portfolio",
    title: "My Portfolio",
    description: "Web design and development work",
    icon: Globe,
    // Site-relative rather than https://blesskimbi.com: this page is already
    // on that domain, so routing beats a full page reload.
    url: "/",
    featured: true,
    active: true,
    order: 1,
  },
  {
    id: "community",
    title: "Everythx Tech Community",
    description: "Join the WhatsApp community",
    icon: Users,
    url: COMMUNITY_GROUP,
    active: true,
    order: 2,
  },
  {
    id: "guide",
    title: "Free Web Development Guide",
    description: "The beginner's roadmap, free to read",
    icon: BookOpen,
    url: GUIDE,
    active: true,
    order: 3,
  },
  {
    id: "projects",
    title: "My Projects",
    description: "Case studies and live sites",
    icon: LayoutGrid,
    url: "/projects/",
    active: true,
    order: 4,
  },
  {
    id: "work-with-me",
    title: "Work With Me",
    description: "Start a website or app project",
    icon: Briefcase,
    url: "/contact/",
    active: true,
    order: 5,
  },
  {
    id: "whatsapp",
    title: "WhatsApp Me",
    description: "Fastest way to reach me",
    icon: MessageCircle,
    url: WHATSAPP_DM,
    active: true,
    order: 6,
  },
  {
    id: "tiktok",
    title: "TikTok",
    description: "@blesskimbi — tech and builds",
    icon: TikTokIcon,
    url: "https://www.tiktok.com/@blesskimbi",
    active: true,
    order: 7,
  },
  {
    id: "instagram",
    title: "Instagram",
    description: "@blesskimbi — the day to day",
    icon: Instagram,
    url: "https://instagram.com/blesskimbi",
    active: true,
    order: 8,
  },
  {
    id: "linkedin",
    title: "LinkedIn",
    description: "Let's connect professionally",
    icon: Linkedin,
    url: "https://www.linkedin.com/in/bless-kimbi-09413936a/",
    active: true,
    order: 9,
  },
  {
    id: "facebook",
    title: "Facebook",
    icon: Facebook,
    url: "https://www.facebook.com/blesskimbi",
    active: true,
    order: 10,
  },
  {
    id: "github",
    title: "GitHub",
    description: "Code, experiments and open source",
    icon: Github,
    url: "https://github.com/Blesskimbi",
    active: true,
    order: 11,
  },
];

/** Active links in display order. */
export const visibleLinks = (links: ConnectLink[] = CONNECT_LINKS) =>
  links.filter((l) => l.active).sort((a, b) => a.order - b.order);
