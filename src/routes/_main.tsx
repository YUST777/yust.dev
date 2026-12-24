import { Outlet, createFileRoute, useRouterState } from "@tanstack/react-router";
import { useState, useEffect } from "react";

import SkyBanner from "../components/SkyBanner";
import LocationIcon from "../components/icons/location";

const APP_VERSION = import.meta.env.VITE_APP_VERSION ?? "2.0.0";
const COMMIT_HASH = import.meta.env.VITE_COMMIT_HASH ?? "HEAD";

// Other pages have titles high enough for the flock to fly behind the text.
const GEESE_PAGES = new Set(["/", "/projects", "/hacks", "/certificates", "/blog"]);

// The first picture on each page, fetched early so changing pages never shows an empty box
const FIRST_PICTURES = [
  "/static/images/posters/verdict.webp",
  "/static/images/posters/sast.webp",
  "/static/images/mems/mem_17/1.webp",
  "/certi/genovate-2026-creativa.webp",
];

export const Route = createFileRoute("/_main")({
  component: MainLayout,
});

function LiveClock() {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    setTime(new Date());
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (!time) return <span className="opacity-0">Loading...</span>;

  return (
    <span className="animate-in fade-in duration-500">
      {time.toLocaleString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
      })}{" "}
      · {time.toLocaleTimeString("en-US")}
    </span>
  );
}

function MainLayout() {
  const [mounted, setMounted] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const isHomePage = pathname === "/";
  const isMainPage = GEESE_PAGES.has(pathname);

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => {
      for (const src of FIRST_PICTURES) new Image().src = src;
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <SkyBanner tall={isHomePage} geese={isMainPage} />
      <main
        className={`flex-1 w-full pb-8 ${isMainPage ? "[&>div]:mx-auto [&>div]:max-w-[1000px]" : ""}`}
      >
        <Outlet />
      </main>
      <footer
        className={`w-full max-w-[1000px] sm:px-6 mx-auto px-4 text-xs text-zinc-400 flex flex-col font-mono mt-auto gap-2 ${isHomePage ? "pb-[calc(6rem+env(safe-area-inset-bottom))] sm:pb-12" : "pb-12"}`}
      >
        <div className="border-t border-white/10 pt-8 space-y-2">
          <p className="mb-1">
            <LiveClock />
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <p className="flex items-center gap-1.5">
              <LocationIcon className="w-3 h-3" /> Damietta, Egypt
            </p>
          </div>
          <div className="text-zinc-400 pt-2 pb-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs">
            <span>v{APP_VERSION}</span>
            <span className="text-zinc-600">·</span>
            <a
              href={`https://github.com/YUST777/yust.dev/commit/${COMMIT_HASH}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-white transition-colors underline underline-offset-4 decoration-zinc-800 hover:decoration-zinc-500"
            >
              Commit {COMMIT_HASH}
            </a>
            <span className="text-zinc-600">·</span>
            <span>© {mounted ? new Date().getFullYear() : "2026"} Yousef</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
