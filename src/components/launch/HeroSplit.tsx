import type { ReactNode } from "react";

/** One line in the hero terminal: either a command (`$ cmd`) or a result row (✓ label ..... value). */
export type TermLine = { cmd: string } | { label: string; value?: string };

type Props = {
  /** Left column: pill, h1, lede, actions. */
  children: ReactNode;
  /** Title in the terminal's window bar. */
  title?: string;
  lines: TermLine[];
  /** Shorter hero for documents (legal pages). */
  short?: boolean;
};

/**
 * The site-wide hero: copy on the left, a terminal on the right that "runs" something
 * from the page. Same stage on every page; only the terminal's lines change.
 * The terminal is decorative (aria-hidden) and only repeats words already on the site.
 */
export default function HeroSplit({ children, title = "chang-it-solutions — zsh", lines, short }: Props) {
  return (
    <section className={`hx-d ${short ? "hx-d--short" : ""}`} data-tilt>
      <div className="hx-d__glow" aria-hidden="true" />
      <div className="lx-wrap relative z-[1] grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
        <div className="min-w-0 max-w-[640px] lg:col-span-6">{children}</div>

        <div className="min-w-0 lg:col-span-6" aria-hidden="true">
          <div className="hx-term">
            <div className="hx-term__bar"><i /><i /><i /><span>{title}</span></div>
            <div className="hx-term__body">
              {lines.map((line, i) =>
                "cmd" in line ? (
                  <div key={i} className="hx-term__line hx-term__cmd" style={{ ["--n" as string]: i }}>
                    <span className="text-[var(--lagoon)]">$</span> {line.cmd}
                  </div>
                ) : (
                  <div key={i} className="hx-term__line" style={{ ["--n" as string]: i }}>
                    <span className="text-[#30d158]">✓</span>
                    <span className="min-w-0 truncate">{line.label}</span>
                    {line.value && (
                      <>
                        <span className="hx-term__dots" />
                        <span className="text-[#30d158]">{line.value}</span>
                      </>
                    )}
                  </div>
                )
              )}
              <div className="hx-term__line" style={{ ["--n" as string]: lines.length }}>
                <span className="text-[var(--lagoon)]">$</span> <span className="hx-term__cursor" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Shared pieces for the left column so every page's hero reads the same. */
export function HeroPill({ children }: { children: ReactNode }) {
  return (
    <div className="lx-rise mb-7 flex" style={{ ["--d" as string]: "80ms" }}>
      <span className="hx-pill">{children}</span>
    </div>
  );
}

export function HeroLede({ children }: { children: ReactNode }) {
  return (
    <p className="lx-rise mb-10 max-w-[44ch] text-[clamp(1.1rem,1.6vw,1.35rem)] leading-[1.45] text-[#a1a1a6]" style={{ ["--d" as string]: "380ms" }}>
      {children}
    </p>
  );
}

export function HeroActions({ children }: { children: ReactNode }) {
  return (
    <div className="lx-rise flex flex-wrap gap-3" style={{ ["--d" as string]: "520ms" }}>
      {children}
    </div>
  );
}

export const heroTitleStyle = { fontSize: "clamp(2.6rem, 5.4vw, 5.25rem)" };
