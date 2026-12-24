// Writes public/sitemap.xml and public/rss.xml from the site's own posts and projects.
// Run `pnpm feeds:generate` after adding a post or project. Needs Node 22.18+ (imports .ts files).
import { readFileSync, writeFileSync } from "node:fs";
import { archiveProjectsData, projectsData } from "../src/components/projects/ProjectsData.ts";
import { posts } from "../src/data/blog.ts";
import { PERSON_NAME, SITE_BRAND, SITE_URL } from "../src/lib/seo.ts";

const file = (name) => new URL(`../public/${name}`, import.meta.url);
const escape = (text) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

const byDate = [...posts].sort((a, b) => b.iso.localeCompare(a.iso));
const today = new Date().toISOString().slice(0, 10);

// Pages without a date of their own keep the one already in the sitemap. Edit it there when
// the page really changes.
const known = new Map(
  [
    ...readFileSync(file("sitemap.xml"), "utf8").matchAll(
      /<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g,
    ),
  ].map((match) => [match[1], match[2]]),
);

const pages = [
  "/",
  "/projects",
  "/blog",
  "/hacks",
  "/certificates",
  "/ai-security-projects",
  "/competitive-programming-platforms",
  ...[...projectsData, ...archiveProjectsData]
    .filter((project) => project.slug && project.seoTitle && !project.isMinimal && !project.isLarge)
    .map((project) => `/projects/${project.slug}`),
];
const urls = [
  ...pages.map((path) => [`${SITE_URL}${path}`, known.get(`${SITE_URL}${path}`) ?? today]),
  ...byDate.map((post) => [`${SITE_URL}/blog/${post.slug}`, post.modifiedIso ?? post.iso]),
];

writeFileSync(
  file("sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([loc, date]) => `  <url><loc>${loc}</loc><lastmod>${date}</lastmod></url>`).join("\n")}
</urlset>
`,
);

const items = byDate.map((post) => {
  const url = `${SITE_URL}/blog/${post.slug}`;
  return `    <item>
      <title>${escape(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(`${post.iso}T12:00:00Z`).toUTCString()}</pubDate>
      <description>${escape(post.seoDescription ?? post.summary)}</description>
    </item>`;
});
writeFileSync(
  file("rss.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${SITE_BRAND} · ${PERSON_NAME} · Blog</title>
    <link>${SITE_URL}/blog</link>
    <description>Hackathons, projects, AI security and the ICPC HUE community, by ${PERSON_NAME}.</description>
    <language>en-us</language>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${items.join("\n")}
  </channel>
</rss>
`,
);
console.log(`${urls.length} pages in sitemap.xml, ${items.length} posts in rss.xml`);
