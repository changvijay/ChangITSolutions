import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import { Menu, X, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/About" },
  { name: "Services", path: "/Services" },
  { name: "Products", path: "/Products" },
  { name: "Contact", path: "/Contact" },
];

/** Translucent launch bar. Every page opens on a black stage, so the bar is dark glass throughout. */
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();
  const currentPath = router.asPath.split(/[?#]/)[0];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [currentPath]);

  // Lock page scroll while the full-screen menu is open; Escape closes it.
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsMobileMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isMobileMenuOpen]);

  return (
    <nav
      aria-label="Main navigation"
      className={cn(
        "fixed inset-x-0 top-0 z-50 text-[#f5f5f7] transition-[background-color,border-color,backdrop-filter] duration-500",
        isScrolled || isMobileMenuOpen
          ? "bg-black/75 backdrop-blur-2xl backdrop-saturate-150 border-b border-white/10"
          : "bg-black/20 backdrop-blur-md border-b border-transparent"
      )}
    >
      <div className="lx-wrap">
        <div className="flex h-[64px] items-center justify-between gap-6">
          <Link href="/" className="group flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-[var(--lagoon)]">
            <span className="relative block h-10 w-10 overflow-hidden rounded-full ring-1 ring-white/15 transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:rotate-[20deg]">
              <Image src="/logo.png" alt="Chang IT Solutions Logo" width={40} height={40} priority className="h-full w-full object-cover" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[17px] font-semibold tracking-[-0.02em]">Chang IT Solutions</span>
              <span className="mt-1 text-[10px] font-medium tracking-[0.12em] text-white/55">INNOVATION & EXCELLENCE</span>
            </span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const active = currentPath === link.path;
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-[14px] font-medium tracking-[-0.01em] transition-colors duration-300",
                    active ? "text-white" : "text-white/65 hover:text-white"
                  )}
                >
                  {link.name}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-4 -bottom-[1px] h-px origin-left bg-[var(--lagoon)] transition-transform duration-500",
                      active ? "scale-x-100" : "scale-x-0"
                    )}
                  />
                </Link>
              );
            })}
          </div>

          <div className="hidden md:block">
            <Link href="/Contact" className="lx-btn lx-btn--light !min-h-[38px] !px-5 !text-[14px]">
              Get Started
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            className="-mr-2 grid h-11 w-11 place-items-center rounded-full text-white transition-colors hover:bg-white/10 md:hidden"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Full-screen sheet on phones */}
      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-x-0 bottom-0 top-[64px] bg-black/95 backdrop-blur-2xl transition-[opacity,visibility] duration-500 md:hidden",
          isMobileMenuOpen ? "visible opacity-100" : "invisible opacity-0"
        )}
      >
        <div className="lx-wrap flex h-full flex-col pb-10 pt-6">
          <div className="flex flex-col">
            {navLinks.map((link, index) => (
              <Link
                key={link.path}
                href={link.path}
                tabIndex={isMobileMenuOpen ? 0 : -1}
                className={cn(
                  "font-display border-b border-white/10 py-4 text-[34px] font-semibold tracking-[-0.035em] transition-[opacity,transform] duration-700 ease-[cubic-bezier(.16,1,.3,1)]",
                  currentPath === link.path ? "text-white" : "text-white/70",
                  isMobileMenuOpen ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
                )}
                style={{ transitionDelay: isMobileMenuOpen ? `${80 + index * 50}ms` : "0ms" }}
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="mt-auto">
            <Link href="/Contact" tabIndex={isMobileMenuOpen ? 0 : -1} className="lx-btn lx-btn--light lx-btn--block">
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
