import { Link, useRouterState } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import HouseIcon from "./icons/house";
import SparklesIcon from "./icons/sparkles";
import StarSparkleIcon from "./icons/star-sparkle";
import BlogIcon from "./icons/blog";
import CertificateIcon from "./icons/certificate";
import DuckIcon from "./icons/duck";
import { releaseGoose, useFlight } from "./goose-flight";

const loadDesktopGoose = () =>
    import("./desktop-goose").then((module) => ({ default: module.DesktopGoose })),
  DesktopGoose = lazy(loadDesktopGoose);

const HIGHLIGHT =
  "bg-white/[0.14] shadow-[0_4px_12px_rgba(0,0,0,0.4),inset_0_1px_1px_rgba(255,255,255,0.25)] ring-1 ring-white/15";

const isOn = (to: string, path: string) =>
  to === "/" ? path === "/" : path === to || path.startsWith(`${to}/`);

// A soft spring: quick start, about 2% past the end, then rest
const GLIDE =
  "duration-[460ms] ease-[linear(0,0.05_4%,0.2_10%,0.45_19%,0.68_28%,0.85_38%,0.95_47%,1.005_57%,1.02_67%,1.012_80%,1)] motion-reduce:duration-0";

/**
 * One highlight that slides between the links. It moves when a link is pressed, not when the next page
 * is ready, and slides by CSS transform, so building the next page cannot hold it up.
 */
function useNavHighlight() {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const row = useRef<HTMLDivElement>(null);
  const slide = useRef<HTMLSpanElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);

  const moveTo = (link: HTMLElement | null | undefined) => {
    if (!slide.current || !pill.current) return;
    slide.current.style.opacity = link ? "1" : "0";
    if (!link) return;
    slide.current.style.transform = `translate3d(${link.offsetLeft}px, 0, 0)`;
    pill.current.style.width = `${link.offsetWidth}px`;
  };
  const current = () =>
    [...(row.current?.querySelectorAll<HTMLElement>("a[data-nav]") ?? [])].find((link) =>
      isOn(link.dataset.nav!, path),
    );

  // Also runs when the row changes size: fonts, rotation, a new window width
  useEffect(() => {
    const place = () => moveTo(current());
    place();
    const frame = requestAnimationFrame(() => setReady(true));
    const observer = new ResizeObserver(place);
    if (row.current) observer.observe(row.current);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [path]);

  const press = (event: React.PointerEvent | React.MouseEvent) => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.currentTarget as HTMLElement;
    moveTo(link);
    if (event.type !== "pointerdown") return;
    // Let go somewhere else: no page change, so slide back
    const release = (up: PointerEvent) => {
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      if (up.type === "pointercancel" || !link.contains(up.target as Node)) moveTo(current());
    };
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
  };

  return { row, slide, pill, ready, press };
}

export function Navbar() {
  const { row, slide, pill, ready, press } = useNavHighlight();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    const checkDrawer = () => {
      setIsDrawerOpen(document.body.classList.contains("drawer-open"));
    };

    checkDrawer();
    const observer = new MutationObserver(checkDrawer);
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <motion.nav
      initial={false}
      animate={{
        y: isDrawerOpen ? -120 : 0,
        opacity: isDrawerOpen ? 0 : 1,
        // No filter here: even blur(0px) would switch off the glass blur inside
      }}
      transition={{
        duration: 0.4,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{
        pointerEvents: isDrawerOpen ? "none" : "auto",
      }}
      className="fixed bottom-4 left-1/2 z-[999] w-max max-w-[calc(100vw-1rem)] -translate-x-1/2 px-2 sm:bottom-auto sm:top-8"
    >
      <div
        ref={row}
        className="relative flex max-w-[95vw] items-center gap-0.5 overflow-visible sm:gap-1.5 rounded-[25px] sm:rounded-full border p-1.5 sm:py-2 border-white/[0.12] bg-[#232323]/60 shadow-[0_8px_32px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.12)] backdrop-blur-xl backdrop-saturate-150"
      >
        <span
          ref={slide}
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-1.5 left-0 opacity-0 will-change-transform sm:inset-y-2 ${ready ? `transition-[transform,opacity] ${GLIDE}` : ""}`}
        >
          <span
            ref={pill}
            className={`block h-full rounded-[18px] ${HIGHLIGHT} ${ready ? `transition-[width] ${GLIDE}` : ""}`}
          />
        </span>
        <NavLink
          ready={ready}
          press={press}
          to="/"
          icon={<HouseIcon width="18" height="18" />}
          label="About"
        />
        <NavLink
          ready={ready}
          press={press}
          to="/projects"
          icon={<SparklesIcon width="18" height="18" />}
          label="Projects"
        />
        <NavLink
          ready={ready}
          press={press}
          to="/hacks"
          icon={<StarSparkleIcon width="18" height="18" />}
          label="Hacks"
        />
        <NavLink
          ready={ready}
          press={press}
          to="/certificates"
          icon={<CertificateIcon className="h-[18px] w-[18px] object-contain" />}
          label="Certs"
        />
        <NavLink
          ready={ready}
          press={press}
          to="/blog"
          icon={<BlogIcon width="18" height="18" />}
          label="Blog"
        />

        <div className="w-[1px] h-6 shrink-0 bg-white/10 mx-1 sm:mx-2" />

        <div className="flex shrink-0 items-center overflow-visible py-px">
          <GooseLauncher />
        </div>
      </div>
    </motion.nav>
  );
}

function GooseLauncher() {
  const flight = useFlight();

  if (flight) {
    return (
      <Suspense fallback={<GooseIcon />}>
        <DesktopGoose flight={flight} />
      </Suspense>
    );
  }

  return (
    <button
      type="button"
      onPointerEnter={() => void loadDesktopGoose()}
      onFocus={() => void loadDesktopGoose()}
      onClick={() => releaseGoose()}
      aria-label="Release the desktop goose"
      title="🪿 Release the Goose"
      className="group flex items-center justify-center rounded-full p-2 text-zinc-400 transition-all duration-300 hover:bg-white/5 hover:text-zinc-200 active:bg-[#363636]/90 active:ring-1 active:ring-white/10"
    >
      <DuckIcon className="h-[22px] w-[22px]" />
    </button>
  );
}

function GooseIcon() {
  return (
    <span aria-hidden="true" className="flex items-center justify-center p-2 text-zinc-400">
      <DuckIcon className="h-[22px] w-[22px]" />
    </span>
  );
}

function NavLink({
  to,
  icon,
  label,
  mobileLabel,
  ready,
  press,
}: {
  ready: boolean;
  press: (event: React.PointerEvent | React.MouseEvent) => void;
  to: string;
  icon: React.ReactNode;
  label: string;
  mobileLabel?: string;
}) {
  return (
    <Link
      to={to}
      preload="render"
      data-nav={to}
      draggable={false}
      onPointerDown={press}
      onClick={press}
      className="active:scale-95 flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-2 px-0.5 min-[360px]:px-2 sm:px-4 py-1.5 sm:py-2 rounded-[18px] transition-all duration-300 relative group min-w-[40px] min-[360px]:min-w-[50px] sm:min-w-0"
      activeProps={{ className: "text-white" }}
      inactiveProps={{
        className: "text-zinc-400 hover:text-zinc-200 hover:bg-white/5",
      }}
    >
      {({ isActive }) => (
        <>
          {/* Before the script runs, the page's own link holds the highlight */}
          {isActive && !ready && (
            <span aria-hidden="true" className={`absolute inset-0 rounded-[18px] ${HIGHLIGHT}`} />
          )}
          <span className="relative z-10 flex items-center justify-center transform group-hover:scale-105 sm:group-hover:scale-105 transition-transform duration-300">
            {icon}
          </span>
          <span className="relative z-10 text-[9px] sm:text-[13px] font-semibold tracking-wide whitespace-nowrap">
            <span className="sm:hidden">{mobileLabel ?? label}</span>
            <span className="hidden sm:inline">{label}</span>
          </span>
        </>
      )}
    </Link>
  );
}
