import Head from "next/head";
import { BRAND, OG_IMAGE, absoluteUrl } from "@/lib/site";

type Props = {
  /** Full <title>. Keep under ~60 characters and include the brand. */
  title: string;
  /** Meta description. Keep around 140-160 characters. */
  description: string;
  /** Path of the canonical URL, e.g. "/Services". */
  path: string;
  /** JSON-LD objects for this page. */
  schema?: object[];
  noindex?: boolean;
};

/**
 * Per-page SEO tags. Every tag has a `key`, so each page renders exactly one title,
 * description and canonical (no duplicates from _document).
 */
export default function Seo({ title, description, path, schema = [], noindex }: Props) {
  const url = absoluteUrl(path);
  return (
    <Head>
      <title key="title">{title}</title>
      <meta key="description" name="description" content={description} />
      <link key="canonical" rel="canonical" href={url} />
      <meta
        key="robots"
        name="robots"
        content={noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"}
      />

      <meta key="og:type" property="og:type" content="website" />
      <meta key="og:site_name" property="og:site_name" content={BRAND} />
      <meta key="og:locale" property="og:locale" content="en_IN" />
      <meta key="og:url" property="og:url" content={url} />
      <meta key="og:title" property="og:title" content={title} />
      <meta key="og:description" property="og:description" content={description} />
      <meta key="og:image" property="og:image" content={OG_IMAGE} />
      <meta key="og:image:width" property="og:image:width" content="1200" />
      <meta key="og:image:height" property="og:image:height" content="630" />
      <meta key="og:image:alt" property="og:image:alt" content={`${BRAND} logo`} />

      <meta key="twitter:card" name="twitter:card" content="summary_large_image" />
      <meta key="twitter:title" name="twitter:title" content={title} />
      <meta key="twitter:description" name="twitter:description" content={description} />
      <meta key="twitter:image" name="twitter:image" content={OG_IMAGE} />

      {schema.map((s, i) => (
        <script
          key={`ld-${i}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}
    </Head>
  );
}
