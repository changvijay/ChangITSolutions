// Pixel, the site mascot: which face to show, and what to say when clicked.
// Ported from the CMS landing page mascot (via ChangMarketReport). Lines rewritten for Chang IT Solutions.

export const MASCOT_NAME = "Pixel";

export type Mood =
  | "clicked" | "dizzy" | "shy" | "excited" | "surprised" | "sleepy" | "playful"
  | "wow" | "love" | "thinking" | "happy";

export type Section = "home" | "services" | "products" | "about" | "contact" | "legal" | "other";

export const CLICK_MS = 2500; // happy face after a click
export const SLEEP_MS = 10000; // no pointer or scroll for this long: falls asleep
export const SURPRISE_MS = 700; // quick surprised blink on waking

export interface MoodState {
  now: number;
  clickedAt: number; // -Infinity when never clicked
  lastActivity: number; // last pointer move or scroll
  wokeAt: number; // when it last woke from sleep
  overMascot: boolean;
  overCta: boolean;
  fastPointer: boolean;
  dizzy: boolean; // just did a flip after the mouse was shaken
  section: Section;
}

const SECTION_MOOD: Partial<Record<Section, Mood>> = {
  products: "wow",
  services: "thinking",
  about: "love",
};

/**
 * Highest priority first: a click, a dizzy flip, being caught, a button, sleep, waking,
 * a fast chase, then the page on screen.
 */
export function pickMood(s: MoodState): Mood {
  if (s.now - s.clickedAt < CLICK_MS) return "clicked";
  if (s.dizzy) return "dizzy";
  if (s.overMascot) return "shy";
  if (s.overCta) return "excited";
  if (s.now - s.lastActivity >= SLEEP_MS) return "sleepy";
  if (s.now - s.wokeAt < SURPRISE_MS) return "surprised";
  if (s.fastPointer) return "playful";
  return SECTION_MOOD[s.section] ?? "happy";
}

/**
 * The mouse was shaken: at least four left/right direction changes at speed within the window.
 * `turns` holds the times of recent direction changes.
 */
export function isShake(turns: number[], now: number, windowMs = 900): boolean {
  return turns.filter((t) => now - t <= windowMs).length >= 4;
}

export const LINES: Record<Section, string[]> = {
  home: [
    `Hi, I am ${MASCOT_NAME}, the robot at Chang IT Solutions. Press me any time.`,
    "Custom software, web apps, mobile apps. I was built here too.",
    "Have an idea for an app? The free consultation button is right there.",
  ],
  services: [
    "CRM, ERP, chatbots, consulting. Pick one, or let us help you pick.",
    "Every project starts with discovery. We ask a lot of questions. So do I.",
    "Good software fits your business, not the other way round.",
  ],
  products: [
    "These products are ready to use, and we can tailor them to you.",
    "Restaurant menus, room bookings, agent CRMs. I tested every button.",
    "Want a demo? Book a call and we will walk you through it.",
  ],
  about: [
    "This is where I live. Nice to meet you.",
    "Real people in Bengaluru build everything here. I just supervise.",
    "Questions about us? The contact page reaches the team.",
  ],
  contact: [
    "Tell us what you want to build. We reply quickly.",
    "Prefer talking? Call or WhatsApp works too.",
    "No idea is too small. Mine was to follow your cursor.",
  ],
  legal: [
    "The fine print. I read it twice so you can read it once.",
    "Questions about your data? Email us and we will help.",
  ],
  other: [
    `Hi, I am ${MASCOT_NAME}. Press me any time for a tip.`,
    "I follow your cursor. It is my favourite toy.",
    "Scroll on, I will keep watch.",
  ],
};

/** The line for the n-th click (0 based) on a page. Every third click also offers a page link. */
export function lineFor(section: Section, clickIndex: number): { text: string; showCta: boolean } {
  const lines = LINES[section] ?? LINES.other;
  const i = ((clickIndex % lines.length) + lines.length) % lines.length;
  return { text: lines[i], showCta: clickIndex % 3 === 2 };
}

/** Maps a route to a mascot section. */
export function sectionFromPath(path: string): Section {
  const p = path.split(/[?#]/)[0].toLowerCase();
  if (p === "/") return "home";
  if (p.startsWith("/services")) return "services";
  if (p.startsWith("/products")) return "products";
  if (p.startsWith("/about")) return "about";
  if (p.startsWith("/contact")) return "contact";
  if (/^\/(privacy-policy|terms-of-service)/.test(p)) return "legal";
  return "other";
}
