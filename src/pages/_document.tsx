import { Html, Head, Main, NextScript } from "next/document";
import { organizationSchema } from "@/lib/site";

// Only site-wide tags live here. Title, description, canonical and Open Graph tags are
// per page (src/components/Seo.tsx): tags in _document cannot be overridden by pages,
// which previously produced two canonicals on every page, one pointing at the homepage.
export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="UTF-8" />

        {/* Favicons: Google shows a 48px-multiple favicon next to the result */}
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#1e40af" />

        <link rel="dns-prefetch" href="https://assets.calendly.com" />
        <link href="https://assets.calendly.com/assets/external/widget.css" rel="stylesheet" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
