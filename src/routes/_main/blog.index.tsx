import { createFileRoute } from "@tanstack/react-router";
import BlogPage from "@/components/blog/BlogPage";
import { posts } from "@/data/blog";
import { SITE_URL, buildRouteHead, jsonLdString, webPageSchema } from "@/lib/seo";

const TITLE = "Software, AI Security & Hackathon Stories | yust.dev";
const DESCRIPTION =
  "Yousef Mohammed Salah writes about AI security, software engineering, hackathons, and building for Egypt's ICPC community.";

const blogIndexSchema = {
  ...webPageSchema({
    url: `${SITE_URL}/blog`,
    name: TITLE,
    description: DESCRIPTION,
    type: "CollectionPage",
  }),
  mainEntity: {
    "@type": "ItemList",
    itemListOrder: "https://schema.org/ItemListOrderDescending",
    numberOfItems: posts.length,
    itemListElement: posts.map((post, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${SITE_URL}/blog/${post.slug}`,
      name: post.title,
      description: post.seoDescription ?? post.summary,
    })),
  },
};

export const Route = createFileRoute("/_main/blog/")({
  head: () => {
    const base = buildRouteHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/blog",
      image: `${SITE_URL}/static/images/og/blog.jpg`,
    });
    return {
      ...base,
      scripts: [
        {
          type: "application/ld+json",
          children: jsonLdString(blogIndexSchema),
        },
      ],
    };
  },
  component: () => <BlogPage categories={CATEGORIES} />,
});

const CATEGORIES = [
  "All",
  "Software Engineering",
  "Hackathons",
  "AI & Security",
  "Community & ICPC",
  "SaaS & Marketing",
];
