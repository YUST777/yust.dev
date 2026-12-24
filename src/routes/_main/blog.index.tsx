import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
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
      image: `${SITE_URL}/static/images/og-blog.png?v=2`,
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
  component: BlogPage,
});

const CATEGORIES = [
  "All",
  "Software Engineering",
  "Hackathons",
  "AI & Security",
  "Community & ICPC",
  "SaaS & Marketing",
];

function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const filteredPosts =
    selectedCategory === "All" ? posts : posts.filter((post) => post.category === selectedCategory);

  return (
    <div className="page pt-16 sm:pt-44">
      <h1 className="font-pixel text-4xl text-white sm:text-5xl">Blog</h1>

      <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={selectedCategory === category}
            onClick={() => setSelectedCategory(category)}
            className="py-1 text-zinc-500 underline-offset-8 transition-colors hover:text-white aria-pressed:text-white aria-pressed:underline aria-pressed:decoration-blue-400 aria-pressed:decoration-2"
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mt-12 border-t border-white/10">
        {filteredPosts.map((post) => (
          <article key={post.id} className="border-b border-white/10">
            <Link
              to="/blog/$postId"
              params={{ postId: post.slug }}
              className="group flex flex-col gap-5 py-8 sm:flex-row sm:items-center sm:gap-8"
            >
              {post.previewImage && (
                <img
                  src={post.previewImage}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className={`aspect-[16/10] w-full rounded-xl object-cover ring-1 ring-white/10 transition-shadow duration-300 group-hover:ring-white/30 sm:w-60 sm:shrink-0 ${post.imagePosition ?? ""}`}
                />
              )}
              <div>
                <h2 className="text-xl font-semibold leading-snug tracking-tight text-white">
                  {post.title}
                </h2>
                <p className="mt-2 line-clamp-2 leading-relaxed">{post.summary}</p>
                <time dateTime={post.iso} className="mt-3 block text-sm text-zinc-500">
                  {post.date}
                </time>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
