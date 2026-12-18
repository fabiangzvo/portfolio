import { GetServerSideProps } from "next";

function resolveBaseUrl(req: Parameters<GetServerSideProps>[0]["req"]): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.URL;
  if (envUrl) {
    return envUrl.replace(/\/+$/, "");
  }
  const protoHeader = req.headers["x-forwarded-proto"];
  const proto = Array.isArray(protoHeader)
    ? protoHeader[0]
    : protoHeader || "https";
  const host = req.headers["x-forwarded-host"] || req.headers.host || "localhost:3000";
  return `${proto}://${host}`;
}

export const getServerSideProps: GetServerSideProps = async ({ req, res }) => {
  const baseUrl = resolveBaseUrl(req);
  const lastMod = new Date().toISOString().split("T")[0];

  const routes = [
    { lang: "es", url: `${baseUrl}/` },
    { lang: "en", url: `${baseUrl}/en` },
    { lang: "pt", url: `${baseUrl}/pt` },
  ];

  const alternateLinks = [
    ...routes.map(
      (r) =>
        `    <xhtml:link rel="alternate" hreflang="${r.lang}" href="${r.url}" />`,
    ),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}/" />`,
  ].join("\n");

  const urlEntries = routes
    .map(
      (r) => `  <url>
    <loc>${r.url}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${r.lang === "es" ? "1.0" : "0.9"}</priority>
${alternateLinks}
  </url>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlEntries}
</urlset>`;

  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader(
    "Cache-Control",
    "public, s-maxage=86400, stale-while-revalidate=43200",
  );
  res.write(xml);
  res.end();

  return { props: {} };
};

export default function Sitemap() {
  return null;
}
