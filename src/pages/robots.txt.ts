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
  const content = [
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "",
    `Sitemap: ${baseUrl}/sitemap.xml`,
    "",
  ].join("\n");

  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader(
    "Cache-Control",
    "public, s-maxage=86400, stale-while-revalidate=43200",
  );
  res.write(content);
  res.end();

  return { props: {} };
};

export default function Robots() {
  return null;
}
