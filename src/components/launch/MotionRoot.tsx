import { useEffect } from "react";
import { useRouter } from "next/router";

/**
 * The site's whole motion engine, mounted once in _app. No animation library:
 *  - [data-reveal]   gets .is-in once when it enters the viewport (IntersectionObserver).
 *  - [data-tilt]     gets --mx/--my (-1..1) from the pointer (fine pointers only).
 *  - [data-scrolly]  gets --sy = px scrolled past its top (hero parallax).
 *  - [data-progress] gets --p = 0..1 for how far it has been read (sticky stories).
 *  - .lx-spot        gets --spot-x/--spot-y under the pointer (tile spotlight).
 * Everything is written as CSS variables inside a single rAF, so React never re-renders.
 * With prefers-reduced-motion, nothing is hidden and nothing moves.
 */
export default function MotionRoot() {
  const { asPath } = useRouter();

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      root.classList.remove("lx-motion");
      document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-in"));
      return;
    }
    root.classList.add("lx-motion");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    // Wait a frame so the new page's DOM is in place after a route change.
    const raf0 = requestAnimationFrame(() => {
      document.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => io.observe(el));
    });

    // Scroll-linked variables
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      document.querySelectorAll<HTMLElement>("[data-scrolly]").forEach((el) => {
        const top = el.getBoundingClientRect().top;
        if (top < vh && top > -vh * 1.5) el.style.setProperty("--sy", String(Math.max(0, -top)));
      });
      document.querySelectorAll<HTMLElement>("[data-progress]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        const p = (vh * 0.62 - r.top) / Math.max(1, r.height);
        el.style.setProperty("--p", String(Math.min(1, Math.max(0, p)).toFixed(4)));
      });
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    // Pointer: tilt for heroes, spotlight for tiles. Mouse/pen only.
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let pending: PointerEvent | null = null;
    const applyPointer = () => {
      const e = pending;
      pending = null;
      if (!e) return;
      const target = e.target as Element | null;
      const tilt = target?.closest?.<HTMLElement>("[data-tilt]");
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        tilt.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
        tilt.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
      }
      const spot = target?.closest?.<HTMLElement>(".lx-spot");
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--spot-x", `${e.clientX - r.left}px`);
        spot.style.setProperty("--spot-y", `${e.clientY - r.top}px`);
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      if (!pending) requestAnimationFrame(applyPointer);
      pending = e;
    };
    const onLeave = (e: PointerEvent) => {
      const el = e.target as HTMLElement;
      if (el?.hasAttribute?.("data-tilt")) {
        el.style.setProperty("--mx", "0");
        el.style.setProperty("--my", "0");
      }
    };
    if (fine) {
      document.addEventListener("pointermove", onPointer, { passive: true });
      document.addEventListener("pointerleave", onLeave, true);
    }

    return () => {
      cancelAnimationFrame(raf0);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("pointermove", onPointer);
      document.removeEventListener("pointerleave", onLeave, true);
    };
  }, [asPath]);

  return null;
}
