import { NextResponse, type NextRequest } from "next/server";

// Canonical URLs use capitalised paths (/Services, /About...). People and other sites often
// type or link them in lowercase, which used to 404. Send every case variant, plus a few
// legacy paths, to the one canonical URL with a permanent (301/308) redirect.
const CANONICAL: Record<string, string> = {
  "/services": "/Services",
  "/about": "/About",
  "/contact": "/Contact",
  "/products": "/Products",
  "/home": "/",
  "/index": "/",
  "/privacy-policy": "/privacy-policy",
  "/terms-of-service": "/terms-of-service",
};

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const trimmed = pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  const target = CANONICAL[trimmed.toLowerCase()];
  if (!target || target === pathname) return NextResponse.next();

  const url = req.nextUrl.clone();
  url.pathname = target;
  return NextResponse.redirect(url, 308);
}

export const config = {
  // Skip Next internals, API routes and files with an extension.
  matcher: ["/((?!_next/|api/|.*\\.[a-zA-Z0-9]+$).*)"],
};
