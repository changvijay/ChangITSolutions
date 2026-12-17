"use client";
import HeroSplit, { HeroActions, HeroLede } from "@/components/launch/HeroSplit";

import Head from "next/head";
import Link from "next/link";
import { BRAND } from "@/lib/site";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { Home as HomeIcon, ArrowLeft } from "lucide-react";

const NotFound = () => {
  const router = useRouter();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", router.asPath);
  }, [router.asPath]);

  return (
    <div className="min-h-screen">
      <Head>
        <title key="title">{`Page not found | ${BRAND}`}</title>
        <meta key="robots" name="robots" content="noindex, follow" />
      </Head>
      <HeroSplit
        lines={[{ cmd: "./open_page" }, { label: "Page Not Found", value: "404" }]}
      >
        <h1 className="lx-focus mb-4">
          <span className="lx-display text-white" style={{ ["--i" as string]: 0, fontSize: "clamp(6rem, 16vw, 11rem)" }}>
            <span className="hx-accent">404</span>
          </span>
        </h1>
        <h2 className="lx-h2 lx-rise mb-6 text-white" style={{ ["--d" as string]: "200ms" }}>
          Page Not Found
        </h2>
        <HeroLede>
          Oops! The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </HeroLede>
        <HeroActions>
          <Link href="/" className="lx-btn lx-btn--light">
            <HomeIcon aria-hidden="true" />
            Go to Homepage
          </Link>
          <button type="button" onClick={() => window.history.back()} className="lx-btn lx-btn--ghost">
            <ArrowLeft aria-hidden="true" />
            Go Back
          </button>
        </HeroActions>
      </HeroSplit>
    </div>
  );
};

export default NotFound;
