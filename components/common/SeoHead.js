import Head from "next/head";

const SITE_URL = "https://avienai.com";
const SITE_NAME = "Avien AI";

export default function SeoHead({
  title,
  description,
  path = "/",
  noindex = false,
  structuredData,
  image = "/logo.png",
  imageAlt = `${SITE_NAME} logo`,
  type = "website",
}) {
  const canonicalUrl = `${SITE_URL}${path}`;
  const imageUrl = /^https?:\/\//i.test(image)
    ? image
    : `${SITE_URL}${image.startsWith("/") ? image : `/${image}`}`;
  const safeStructuredData = structuredData
    ? JSON.stringify(structuredData).replace(/</g, "\\u003c")
    : null;

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />
      {noindex && <meta name="robots" content="noindex,follow" />}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:locale" content="en_US" />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:alt" content={imageAlt} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
      <meta name="twitter:image:alt" content={imageAlt} />
      {safeStructuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeStructuredData }}
        />
      )}
    </Head>
  );
}
