import type { AppProps } from "next/app";
import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import dynamic from "next/dynamic";
import { Inter, Inter_Tight } from "next/font/google";
import MotionRoot from "@/components/launch/MotionRoot";

// Self-hosted Inter with a size-matched fallback: no layout shift when the font loads,
// and no render-blocking request to Google Fonts.
const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
// Display cut for headlines: tighter, heavier, used only at large sizes.
const interTight = Inter_Tight({ subsets: ["latin"], weight: ["600", "700"], display: "swap", variable: "--font-display" });

// Pixel, the site mascot. Client-only so it never affects server HTML or first paint.
const Pixel = dynamic(() => import("@/components/mascot/Pixel"), { ssr: false });

import "@/styles/globals.css";
import "@/styles/launch.css";

const App = ({ Component, pageProps }: AppProps) => {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <style jsx global>{`
          :root { --font-inter: ${inter.style.fontFamily}; --font-display: ${interTight.style.fontFamily}; }
        `}</style>
        <MotionRoot />
        <Navbar />
        <main id="main-content" tabIndex={-1}>
          <Component {...pageProps} />
        </main>
        <Footer />
        <Pixel />
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
