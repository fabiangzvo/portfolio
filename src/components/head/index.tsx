import React, { useMemo } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import { useTranslations } from "next-intl";

const OG_LOCALE_MAP: Record<string, string> = {
  es: "es_CO",
  en: "en_US",
  pt: "pt_BR",
};

function getBaseUrl(siteUrlProp?: string): string {
  const candidate = siteUrlProp || process.env.NEXT_PUBLIC_SITE_URL;
  if (candidate) {
    return candidate.replace(/\/+$/, "");
  }
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }
  return "https://fabiangzvo.netlify.app";
}

function buildLocaleUrl(
  baseUrl: string,
  locale: string,
  defaultLocale: string,
  cleanPath: string,
): string {
  const prefix = locale === defaultLocale ? "" : `/${locale}`;
  const path = cleanPath === "/" ? "" : cleanPath;
  const full = `${baseUrl}${prefix}${path}`;
  return full || "/";
}

function MainPageHead({ siteUrl }: { siteUrl?: string }) {
  const router = useRouter();
  const seo = useTranslations("seo");

  const locale = router.locale || "es";
  const defaultLocale = router.defaultLocale || "es";
  const locales = router.locales || ["es", "en", "pt"];
  const cleanPath = (router.asPath || "/").split(/[?#]/)[0] || "/";

  const baseUrl = getBaseUrl(siteUrl);
  const canonicalUrl = buildLocaleUrl(baseUrl, locale, defaultLocale, cleanPath);
  const ogImageUrl = baseUrl ? `${baseUrl}/portfolio.jpeg` : "/portfolio.jpeg";

  const title = seo("title");
  const description = seo("description");
  const keywords = seo("keywords");
  const jobTitle = seo("jobTitle");
  const ogLocale = OG_LOCALE_MAP[locale] || "es_CO";

  const jsonLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "ProfilePage",
          "@id": `${canonicalUrl}#profilepage`,
          url: canonicalUrl,
          name: title,
          description,
          inLanguage: locale,
          mainEntity: {
            "@id": `${baseUrl || ""}#person`,
          },
        },
        {
          "@type": "Person",
          "@id": `${baseUrl || ""}#person`,
          name: "Fabián Guzmán Otavo",
          givenName: "Fabián",
          familyName: "Guzmán Otavo",
          alternateName: ["fabiangzvo", "Fabian Guzman Otavo", "Fabian Guzman"],
          jobTitle,
          description,
          url: baseUrl || canonicalUrl,
          image: ogImageUrl,
          sameAs: [
            "https://www.linkedin.com/in/fabiangzvo",
            "https://github.com/fabiangzvo",
          ],
          alumniOf: {
            "@type": "CollegeOrUniversity",
            name: "Institución Universitaria EAM",
          },
          knowsLanguage: ["es", "en", "pt"],
          knowsAbout: [
            "Software Engineering",
            "Full Stack Web Development",
            "Frontend Development",
            "Backend Architecture",
            "TypeScript",
            "JavaScript",
            "React",
            "Next.js",
            "Node.js",
            "NestJS",
            "Golang",
            "Vue.js",
            "PostgreSQL",
            "Hasura",
            "Firebase",
            "Google Cloud Platform",
            "Tailwind CSS",
          ],
        },
      ],
    }),
    [baseUrl, canonicalUrl, description, jobTitle, locale, ogImageUrl, title],
  );

  return (
    <Head>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="Fabián Guzmán Otavo" />
      <meta name="creator" content="Fabián Guzmán Otavo" />
      <meta
        name="robots"
        content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      />
      <meta name="theme-color" content="#0f0e17" />

      {/* Canonical & Multilingual hreflang tags */}
      {baseUrl && <link rel="canonical" href={canonicalUrl} />}
      {baseUrl &&
        locales.map((loc) => (
          <link
            key={loc}
            rel="alternate"
            hrefLang={loc}
            href={buildLocaleUrl(baseUrl, loc, defaultLocale, cleanPath)}
          />
        ))}
      {baseUrl && (
        <link
          rel="alternate"
          hrefLang="x-default"
          href={buildLocaleUrl(baseUrl, defaultLocale, defaultLocale, cleanPath)}
        />
      )}

      <link rel="icon" href="/favicon.ico" />
      <link rel="manifest" href="/site.webmanifest" />

      {/* Open Graph (LinkedIn, WhatsApp, Facebook) */}
      <meta property="og:type" content="profile" />
      <meta property="og:site_name" content="Fabián Guzmán Otavo | Portfolio" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {baseUrl && <meta property="og:url" content={canonicalUrl} />}
      <meta property="og:image" content={ogImageUrl} />
      <meta
        property="og:image:alt"
        content="Fabián Guzmán Otavo - Full Stack Software Engineer"
      />
      <meta property="og:image:width" content="878" />
      <meta property="og:image:height" content="361" />
      <meta property="og:locale" content={ogLocale} />
      {locales
        .filter((loc) => loc !== locale)
        .map((loc) => (
          <meta
            key={loc}
            property="og:locale:alternate"
            content={OG_LOCALE_MAP[loc] || loc}
          />
        ))}
      <meta property="profile:first_name" content="Fabián" />
      <meta property="profile:last_name" content="Guzmán Otavo" />
      <meta property="profile:username" content="fabiangzvo" />

      {/* Twitter / X Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImageUrl} />
      <meta name="twitter:creator" content="@fabiangzvo" />

      {/* Schema.org Structured Data (Person + ProfilePage) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </Head>
  );
}

export default MainPageHead;
