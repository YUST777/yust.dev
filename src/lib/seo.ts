/**
 * Centralized SEO configuration and structured data builders.
 *
 * Goals:
 *  - One canonical source for site-wide URLs, social handles, and identity.
 *  - Reusable Schema.org JSON-LD builders for every route.
 *  - Stable @id references so Google connects the entity graph (Person ↔ WebSite ↔ WebPage ↔ BlogPosting).
 */

export const SITE_URL = "https://www.yust.dev";
/** The legal/real name. Used as Schema.org Person.name. */
export const PERSON_NAME = "Yousef Mohammed Salah";
/** The brand / display handle. Used as the site name and what people search for. */
export const SITE_BRAND = "yust.dev";
/** Backward-compatible alias kept so older imports don't break. */
export const SITE_NAME = SITE_BRAND;

export const SITE_TITLE_LONG = "Yousef Mohammed Salah | AI & Cybersecurity Developer";
export const SITE_DESCRIPTION =
  "Yousef Mohammed Salah is an AI and cybersecurity student and full-stack developer in Egypt, creator of Bataa.app, Verdict.run, Sast.tech, and ICPC HUE.";
export const SITE_DESCRIPTION_SHORT =
  "AI security, full-stack development, and competitive programming projects by Yousef Mohammed Salah in Egypt.";

// Raise after changing thumbnails: X and LinkedIn keep a picture by its address
const THUMBNAIL_VERSION = "?v=2";
export const SOCIAL_IMAGE = `${SITE_URL}/static/images/og/home.jpg${THUMBNAIL_VERSION}`;
export const FAVICON = `${SITE_URL}/static/images/metadata.png`;

// Canonical handles (resolved from competing references in the codebase).
export const TWITTER_HANDLE = "@yust_dev";
export const X_URL = "https://x.com/yust_dev";
export const GITHUB_URL = "https://github.com/YUST777";
export const LINKEDIN_URL = "https://www.linkedin.com/in/yousefmsm1/";
export const TELEGRAM_URL = "https://t.me/yousefmsm1";

// Project domains. Both icpchue.xyz and icpchue.com are legitimate; .xyz is the
// primary / live one based on the rest of the codebase, .com is the alternate.
export const ICPCHUE_PRIMARY = "https://icpchue.xyz";
export const ICPCHUE_ALT = "https://icpchue.com";

// Stable @id anchors so Schema.org graph stays connected across pages.
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export const KEYWORDS = [
  "yust.dev",
  "yust dev",
  "Yousef Mohammed Salah",
  "Yousef Salah",
  "Yousef Mohammed",
  "Yousef Horus",
  "Yousef ICPC",
  "Yousef Verdict",
  "Yust",
  "yust777",
  "businessduck",
  "Bataa",
  "bataa.app",
  "GENOVATE 2026",
  "Verdict.run",
  "ICPC HUE",
  "icpchue",
  "Sast.tech",
  "SWRMZ",
  "swrmz.tech",
  "Band.ai",
  "AI Agents",
  "Gifts Charts",
  "Zero Threat",
  "AI security",
  "cybersecurity student",
  "full-stack developer",
  "competitive programming",
  "Horus University",
  "Damietta",
  "Egypt software engineer",
  "AI cybersecurity Egypt",
].join(", ");

export interface BlogPostMeta {
  slug: string;
  title: string;
  seoTitle?: string;
  date: string; // human-readable (e.g. "Apr 23, 2026")
  iso: string; // ISO 8601 publish date (e.g. "2026-04-23")
  modifiedIso?: string;
  summary: string;
  category?: string;
  keywords?: string[];
  content?: string;
  image?: string; // absolute URL preferred
}

/** The Person entity. The cornerstone of personal-name SEO. */
export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: PERSON_NAME,
    alternateName: [
      "yust.dev",
      "Yust",
      "Yüst",
      "businessduck",
      "yust777",
      "YUST777",
      "Yousef Mohammed",
      "Yousef Salah",
      "Yousef Horus",
    ],
    url: SITE_URL,
    image: `${SITE_URL}/static/images/yousef-profile.webp`,
    jobTitle: "Full-Stack Developer",
    hasOccupation: {
      "@type": "Occupation",
      name: "AI and Cybersecurity Student and Full-Stack Developer",
      occupationLocation: { "@type": "Country", name: "Egypt" },
    },
    description:
      "Yousef Mohammed Salah (yust.dev) — AI & Cybersecurity student and Full-Stack Developer. Creator of Bataa.app, Verdict.run, Sast.tech, SWRMZ, and co-president and founder of ICPC HUE.",
    knowsAbout: [
      "Software Engineering",
      "Full-Stack Development",
      "Cybersecurity",
      "Artificial Intelligence",
      "Competitive Programming",
      "Penetration Testing",
      "AI Agents",
      "TypeScript",
      "React",
      "Next.js",
      "Python",
    ],
    nationality: { "@type": "Country", name: "Egypt" },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Damietta",
      addressCountry: "EG",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Horus University in Egypt",
      url: "https://horus.edu.eg",
    },
    memberOf: {
      "@id": ORGANIZATION_ID,
      "@type": "Organization",
      name: "ICPC HUE",
      url: ICPCHUE_PRIMARY,
    },
    award: [
      "1st Place — GENOVATE 2026 Hackathon (EdTech Track)",
      "2nd Place — GDG Delta Egypt Hackathon 4.0",
      "3rd Place — LUXSAI AI Hackathon",
      "3rd Place — Green Loop Hackathon 2026",
      "3rd Place — Sustainable Innovation National Summit",
    ],
    worksFor: {
      "@type": "Organization",
      name: "ICPC HUE",
      url: ICPCHUE_PRIMARY,
    },
    sameAs: [GITHUB_URL, LINKEDIN_URL, TELEGRAM_URL, X_URL],
  } as const;
}

/** The website entity shared by every page. */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_BRAND,
    alternateName: [PERSON_NAME, "Yust", "yust777", "businessduck"],
    description: SITE_DESCRIPTION_SHORT,
    inLanguage: "en",
    publisher: { "@id": PERSON_ID },
    author: { "@id": PERSON_ID },
  } as const;
}

/** Combined site-wide graph. Renders once in the root document. */
export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [personSchema(), websiteSchema()],
  };
}

/** WebPage with a stable @id. */
export function webPageSchema(opts: {
  url: string;
  name: string;
  description: string;
  type?: "WebPage" | "AboutPage" | "CollectionPage" | "ProfilePage";
}) {
  const type = opts.type ?? "WebPage";
  // ProfilePage rich results require `mainEntity` (the Person the profile is about).
  // For other page types we expose the Person via `about` instead.
  const personRef = { "@id": PERSON_ID };
  const entityFields =
    type === "ProfilePage" ? { mainEntity: personRef, about: personRef } : { about: personRef };

  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${opts.url}#webpage`,
    url: opts.url,
    name: opts.name,
    description: opts.description,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    ...entityFields,
  };
}

/**
 * Convert a YYYY-MM-DD date to a full ISO 8601 datetime with timezone.
 * Google's BlogPosting validator warns when datePublished/dateModified is just
 * a calendar date with no timezone. We anchor to noon UTC so the calendar day
 * stays correct in every timezone.
 */
function toIsoDateTime(date: string): string {
  if (!date) return date;
  if (date.includes("T")) return date;
  return `${date}T12:00:00+00:00`;
}

/** Keep articleBody useful to crawlers while removing the small markdown subset
 * used by the portfolio's renderer. This mirrors the visible article copy. */
function plainTextFromMarkdown(markdown: string): string {
  return markdown
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/[*_>#-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function blogPostingSchema(post: BlogPostMeta) {
  const url = `${SITE_URL}/blog/${post.slug}`;
  const image = post.image
    ? post.image.startsWith("http")
      ? post.image
      : `${SITE_URL}${post.image}`
    : SOCIAL_IMAGE;
  const isoDateTime = toIsoDateTime(post.iso);
  const modifiedDateTime = toIsoDateTime(post.modifiedIso ?? post.iso);
  const articleBody = post.content ? plainTextFromMarkdown(post.content) : undefined;
  const keywords = [post.category, ...(post.keywords ?? [])].filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#post`,
    headline: post.title,
    description: post.summary,
    datePublished: isoDateTime,
    dateModified: modifiedDateTime,
    articleSection: post.category,
    ...(keywords.length ? { keywords: keywords.join(", ") } : {}),
    ...(articleBody
      ? {
          articleBody,
          wordCount: articleBody.split(/\s+/).filter(Boolean).length,
        }
      : {}),
    ...(post.keywords?.length
      ? {
          about: post.keywords.slice(0, 6).map((name) => ({ "@type": "Thing", name })),
        }
      : {}),
    author: { "@id": PERSON_ID },
    publisher: { "@id": PERSON_ID },
    image: [image],
    mainEntityOfPage: { "@type": "WebPage", "@id": `${url}#webpage` },
    inLanguage: "en",
    url,
  };
}

export interface ProjectListItem {
  name: string;
  url: string;
  description: string;
}

export function projectPageSchema(opts: {
  url: string;
  name: string;
  description: string;
  category: string;
  technologies: string[];
  sameAs?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      webPageSchema({
        url: opts.url,
        name: opts.name,
        description: opts.description,
        type: "WebPage",
      }),
      {
        "@type": "SoftwareApplication",
        "@id": `${opts.url}#software`,
        name: opts.name,
        description: opts.description,
        url: opts.url,
        applicationCategory: opts.category,
        applicationSubCategory: opts.technologies.join(", "),
        keywords: opts.technologies.join(", "),
        ...(opts.sameAs?.length ? { sameAs: opts.sameAs } : {}),
        author: { "@id": PERSON_ID },
        creator: { "@id": PERSON_ID },
      },
    ],
  };
}

export function projectsCollectionSchema(items: ProjectListItem[]) {
  const url = `${SITE_URL}/projects`;
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#webpage`,
    url,
    name: "Projects | Yousef Mohammed Salah",
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": PERSON_ID },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "CreativeWork",
          name: p.name,
          url: p.url,
          description: p.description,
          author: { "@id": PERSON_ID },
        },
      })),
    },
  };
}

/** Convenience: convert any object into the meta payload for a JSON-LD <script>. */
export function jsonLdString(payload: object): string {
  return JSON.stringify(payload);
}

/** Default per-route head metadata factory. Keeps OG/Twitter consistent. */
export interface RouteHeadOpts {
  title: string;
  description: string;
  path: string; // e.g. "/projects"
  image?: string;
  type?: "website" | "article" | "profile";
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
}

export function buildRouteHead(opts: RouteHeadOpts) {
  const url = `${SITE_URL}${opts.path}`;
  const image = opts.image ? `${opts.image}${THUMBNAIL_VERSION}` : SOCIAL_IMAGE;
  const meta = [
    { title: opts.title },
    { name: "description", content: opts.description },
    { property: "og:type", content: opts.type ?? "website" },
    { property: "og:title", content: opts.title },
    { property: "og:description", content: opts.description },
    { property: "og:url", content: url },
    { property: "og:image", content: image },
    { property: "og:image:secure_url", content: image },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:site_name", content: SITE_BRAND },
    { property: "og:locale", content: "en_US" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: opts.title },
    { name: "twitter:description", content: opts.description },
    { name: "twitter:image", content: image },
    { name: "twitter:creator", content: TWITTER_HANDLE },
    { name: "twitter:site", content: TWITTER_HANDLE },
  ];

  if (opts.publishedTime) {
    meta.push({ property: "article:published_time", content: opts.publishedTime });
  }
  if (opts.modifiedTime) {
    meta.push({ property: "article:modified_time", content: opts.modifiedTime });
  }
  if (opts.noindex) {
    meta.push({ name: "robots", content: "noindex, nofollow" });
  } else {
    meta.push({
      name: "robots",
      content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    });
  }

  return {
    meta,
    links: [{ rel: "canonical", href: url }],
  };
}
