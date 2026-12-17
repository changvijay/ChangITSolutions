import Link from "next/link";
import { Mail, Phone } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="lx-paper text-[13px] leading-[1.5] text-[#6e6e73]" aria-label="Site footer">
      <div className="lx-wrap pb-10 pt-16">
        <div className="grid grid-cols-1 gap-10 border-b border-black/10 pb-12 md:grid-cols-12">
          {/* Company Info */}
          <div className="md:col-span-5">
            <Link href="/" aria-label="Chang IT Solutions — Home" className="inline-block rounded">
              <h3 className="font-display mb-3 text-[28px] font-semibold tracking-[-0.03em] text-[#1d1d1f] transition-opacity hover:opacity-70">
                Chang IT Solutions
              </h3>
            </Link>
            <p className="max-w-[40ch] text-[15px] leading-relaxed">
              Custom software development company specializing in CRM systems, ERP platforms, and innovative web applications that accelerate business growth.
            </p>
          </div>

          {/* Quick Links */}
          <nav aria-label="Footer services navigation" className="md:col-span-3">
            <h4 className="mb-4 text-[13px] font-semibold text-[#1d1d1f]">Services</h4>
            <ul className="space-y-2.5">
              {[
                { href: "/Services", label: "Custom CRM Development" },
                { href: "/Services", label: "ERP System Solutions" },
                { href: "/Services", label: "Web Application Development" },
                { href: "/Services", label: "AI & API Integration" },
                { href: "/About", label: "About Us" },
                { href: "/Contact", label: "Contact Us" },
              ].map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="transition-colors hover:text-[#1d1d1f] hover:underline underline-offset-4">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact Info */}
          <div className="md:col-span-4">
            <h4 className="mb-4 text-[13px] font-semibold text-[#1d1d1f]">Contact Us</h4>
            <address className="not-italic">
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                  <a
                    href="mailto:info@changtechs.com"
                    className="transition-colors hover:text-[#1d1d1f]"
                    aria-label="Email us at info@changtechs.com"
                  >
                    info@changtechs.com
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                  <a
                    href="tel:+917010747878"
                    className="transition-colors hover:text-[#1d1d1f]"
                    aria-label="Call us at +91 7010747878"
                  >
                    +91 7010747878
                  </a>
                </li>
              </ul>
            </address>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-start justify-between gap-4 pt-6 sm:flex-row sm:items-center">
          <p>&copy; {currentYear} Chang IT Solutions. All rights reserved.</p>
          <nav aria-label="Footer legal links" className="flex gap-6">
            <Link href="/privacy-policy" className="transition-colors hover:text-[#1d1d1f]">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="transition-colors hover:text-[#1d1d1f]">
              Terms of Service
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
