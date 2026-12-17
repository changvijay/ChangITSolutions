import Link from "next/link";
import { ArrowRight, Globe, Sparkles, Star } from "lucide-react";
import { BRAND } from "@/lib/site";
import HeroSplit, { HeroActions, HeroLede, HeroPill, heroTitleStyle } from "@/components/launch/HeroSplit";

/** Homepage hero: the terminal ships the five real products. */
export default function HeroTerminal() {
  return (
    <HeroSplit
      lines={[
        { cmd: "./deploy_solution.sh" },
        ...["LIC Webdesk Hub", "CRMPROMAX", "SnapQ", "Room Booking Pro", "Menu ProMax"].map((p) => ({ label: p, value: "Ready" })),
      ]}
    >
      <HeroPill>
        <Sparkles className="h-4 w-4 text-[var(--lagoon)]" aria-hidden="true" />
        <Star className="h-4 w-4 text-[#f5b700]" aria-hidden="true" />
        <span>Trusted worldwide</span>
        <b>5.0 ★</b>
      </HeroPill>

      <h1 className="lx-focus mb-7">
        <span className="mb-5 block text-[clamp(1rem,1.5vw,1.2rem)] font-semibold tracking-[-0.014em] text-[#a1a1a6]" style={{ ["--i" as string]: 0 }}>
          {BRAND}: Software Development Company in Bengaluru
        </span>
        <span className="lx-display pb-[0.06em] text-white" style={{ ["--i" as string]: 1, ...heroTitleStyle }}>
          Transform Your Business with <span className="hx-accent">Innovative</span> IT Solutions
        </span>
      </h1>

      <HeroLede>
        Custom CRM, ERP systems, and cutting-edge web applications designed to{" "}
        <span className="font-semibold text-white">streamline operations</span> and{" "}
        <span className="font-semibold text-white">accelerate growth</span>
      </HeroLede>

      <HeroActions>
        <Link href="/Contact" className="lx-btn lx-btn--light">
          <span>Start Your Project</span>
          <ArrowRight aria-hidden="true" />
        </Link>
        <Link href="/Services" className="lx-btn lx-btn--ghost">
          <Globe aria-hidden="true" />
          <span>Explore Services</span>
        </Link>
      </HeroActions>
    </HeroSplit>
  );
}
