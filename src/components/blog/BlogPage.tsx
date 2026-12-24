import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { PostList } from "@/components/blog/PostList";
import { posts } from "@/data/blog";
import { PerchedGoose } from "@/components/PerchedGoose";
import { PHOTO, Page, PageTitle, Pills } from "@/components/page-ui";

/** The big story on top, whenever the chosen category has it. */
const MAIN_STORY = "winning-1st-place-genovate-2026-bataa";

export default function BlogPage({ categories }: { categories: string[] }) {
  const [category, setCategory] = useState("All");
  const shown = category === "All" ? posts : posts.filter((post) => post.category === category);
  const first = shown.find((post) => post.slug === MAIN_STORY) ?? shown[0];
  const rest = shown.filter((post) => post !== first);

  return (
    <Page>
      <PageTitle
        title="Blog"
        lead="Stories from hackathons, projects and the ICPC HUE community."
      />
      <div className="mt-7">
        <Pills items={categories} active={category} onSelect={setCategory} />
      </div>

      <div className="relative mt-18 lg:mt-7">
        {/* Outside the link, so clicking the goose does not open the story */}
        <div className="absolute inset-x-0 top-0 md:left-auto md:w-[58%]">
          <PerchedGoose zone="inset-x-3 lg:left-[68%]" />
        </div>
        <Link
          to="/blog/$postId"
          params={{ postId: first.slug }}
          className="group grid items-center gap-6 md:grid-cols-[396fr_600fr] md:gap-11"
        >
          {/* On the right from md up, so the duck has room beside the filters */}
          <div className="relative md:order-last">
            <img
              src={first.previewImage ?? first.images?.[0]}
              alt={first.title}
              decoding="sync"
              className={`${PHOTO} ${first.imagePosition ?? "object-[50%_25%]"} aspect-[600/390]`}
            />
          </div>
          <div>
            <time dateTime={first.iso} className="text-[14px] text-zinc-400">
              {first.date}
            </time>
            <h2 className="mt-2 text-[26px] leading-tight font-semibold tracking-tight text-white sm:text-[32px]">
              {first.title}
            </h2>
            <p className="mt-3.5 line-clamp-4 text-[16px] leading-relaxed text-zinc-400">
              {first.summary}
            </p>
            <span className="mt-5 inline-block text-[16px] text-white underline decoration-zinc-600 underline-offset-4 transition-colors group-hover:decoration-white">
              Read the story
            </span>
          </div>
        </Link>
      </div>

      <div className="mt-14 border-t border-white/10">
        <PostList key={category} posts={rest} />
      </div>
    </Page>
  );
}
