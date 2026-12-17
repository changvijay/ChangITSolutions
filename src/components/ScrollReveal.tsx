import type { CSSProperties, ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  /** Stagger in ms. Capped so long lists never feel slow. */
  delay?: number;
  className?: string;
  animation?: "fade" | "scale" | "slide-up" | "slide-left" | "slide-right";
  as?: "div" | "li" | "span" | "article";
  style?: CSSProperties;
}

/**
 * Reveals its children once, the first time they scroll into view.
 * The work is done by MotionRoot (one shared IntersectionObserver) and launch.css;
 * without JavaScript or with reduced motion, content is simply visible.
 */
export const ScrollReveal = ({
  children,
  delay = 0,
  className = "",
  animation = "slide-up",
  as: Tag = "div",
  style,
}: ScrollRevealProps) => (
  <Tag
    data-reveal={animation}
    className={className}
    style={{ ...style, ["--d" as string]: `${Math.min(delay, 480)}ms` }}
  >
    {children}
  </Tag>
);
