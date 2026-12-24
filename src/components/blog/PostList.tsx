import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import type { BlogPost } from "@/data/blog";

/** Post titles with dates and summaries; hovering one floats its picture by the cursor. */
export function PostList({ posts }: { posts: BlogPost[] }) {
  const [hoveredPost, setHoveredPost] = useState<BlogPost | null>(null);
  const [previewImageIndex, setPreviewImageIndex] = useState(0);
  const previewRef = useRef<HTMLDivElement>(null);

  const cursor = useRef({ x: 0, y: 0 });

  const placePreview = () => {
    if (!previewRef.current) return;
    const { x, y } = cursor.current;
    previewRef.current.style.transform = `translate3d(${x + 24}px, ${y - 120}px, 0)`;
  };
  useLayoutEffect(placePreview, [hoveredPost]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      cursor.current = { x: e.clientX, y: e.clientY };
      placePreview();
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const images = hoveredPost?.images ?? [];
    if (!hoveredPost || hoveredPost.previewVideo || images.length < 2) return;

    const interval = window.setInterval(() => {
      setPreviewImageIndex((currentIndex) => (currentIndex + 1) % images.length);
    }, 3500);

    return () => window.clearInterval(interval);
  }, [hoveredPost]);

  const previewImages = hoveredPost?.images?.length
    ? hoveredPost.images
    : hoveredPost?.previewImage
      ? [hoveredPost.previewImage]
      : [];
  const currentPreviewImage = previewImages[previewImageIndex % previewImages.length];

  return (
    <>
      <div className="space-y-0 animate-in fade-in duration-150">
        {posts.map((post) => (
          <article
            key={post.id}
            className="border-b border-white/10 group"
            onMouseEnter={() => {
              setPreviewImageIndex(0);
              post.images?.slice(1).forEach((src) => {
                const image = new Image();
                image.src = src;
              });
              setHoveredPost(post);
            }}
            onMouseLeave={() => setHoveredPost(null)}
          >
            <Link
              to="/blog/$postId"
              params={{ postId: post.slug }}
              className="flex flex-col py-8 group cursor-pointer relative z-10"
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 sm:gap-4 mb-2">
                <h2 className="text-zinc-200 group-hover:text-white transition-colors font-sans text-lg font-semibold">
                  {post.title}
                </h2>
                <time
                  dateTime={post.iso}
                  className="text-zinc-400 text-xs font-mono shrink-0 sm:ml-4"
                >
                  {post.date}
                </time>
              </div>
              <p className="text-zinc-400 font-sans text-[15px] leading-relaxed line-clamp-2 max-w-3xl mt-1">
                {post.summary}
              </p>
            </Link>
          </article>
        ))}
      </div>

      {hoveredPost && (hoveredPost.previewVideo || currentPreviewImage) && (
        <div
          ref={previewRef}
          className="fixed left-0 top-0 pointer-events-none z-50 hidden will-change-transform md:block"
        >
          <div className="animate-in fade-in zoom-in-90 duration-150 w-72 h-44 rounded-2xl overflow-hidden border border-white/20 bg-ink shadow-[0_25px_60px_rgba(0,0,0,0.9)] relative">
            {hoveredPost.previewVideo ? (
              <video
                src={hoveredPost.previewVideo}
                autoPlay
                loop
                muted
                playsInline
                poster={hoveredPost.previewImage}
                className="w-full h-full object-cover"
              />
            ) : (
              <AnimatePresence initial={false}>
                <motion.img
                  key={`${hoveredPost.id}-${currentPreviewImage}`}
                  src={currentPreviewImage}
                  alt={hoveredPost.title}
                  initial={{ opacity: 0, x: 18, scale: 1.025 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -18, scale: 1.01 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className={`absolute inset-0 w-full h-full object-cover ${hoveredPost.imagePosition || "object-center"}`}
                />
              </AnimatePresence>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-4 right-4">
              <span className="text-[11px] text-zinc-400 block mb-0.5">{hoveredPost.category}</span>
              <p className="text-xs font-sans font-bold text-white truncate">{hoveredPost.title}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
