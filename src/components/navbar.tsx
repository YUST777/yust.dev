import { Link } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useState } from "react";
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

export function Navbar() {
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
      // Fixed on screen, so the sliding highlight ignores page scroll
      layoutRoot
      layoutScroll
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
      <div className="flex max-w-[95vw] items-center gap-0.5 overflow-visible sm:gap-1.5 rounded-[25px] sm:rounded-full border p-1.5 sm:py-2 border-white/[0.12] bg-[#232323]/60 shadow-[0_8px_32px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.12)] backdrop-blur-xl backdrop-saturate-150">
        <NavLink to="/" icon={<HouseIcon width="18" height="18" />} label="About" />
        <NavLink to="/projects" icon={<SparklesIcon width="18" height="18" />} label="Projects" />
        <NavLink to="/hacks" icon={<StarSparkleIcon width="18" height="18" />} label="Hacks" />
        <NavLink
          to="/certificates"
          icon={<CertificateIcon className="h-[18px] w-[18px] object-contain" />}
          label="Certs"
        />
        <NavLink to="/blog" icon={<BlogIcon width="18" height="18" />} label="Blog" />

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
}: {
  to: string;
  icon: React.ReactNode;
  label: string;
  mobileLabel?: string;
}) {
  return (
    <Link
      to={to}
      preload="render"
      className="active:scale-95 flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-2 px-0.5 min-[360px]:px-2 sm:px-4 py-1.5 sm:py-2 rounded-[18px] transition-all duration-300 relative group min-w-[40px] min-[360px]:min-w-[50px] sm:min-w-0"
      activeProps={{ className: "text-white" }}
      inactiveProps={{
        className: "text-zinc-400 hover:text-zinc-200 hover:bg-white/5",
      }}
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <motion.span
              layoutId="nav-highlight"
              aria-hidden="true"
              // Inline, so the corners keep their shape while it stretches
              style={{ borderRadius: 18 }}
              transition={{ type: "spring", stiffness: 420, damping: 34 }}
              className="absolute inset-0 bg-white/[0.14] shadow-[0_4px_12px_rgba(0,0,0,0.4),inset_0_1px_1px_rgba(255,255,255,0.25)] ring-1 ring-white/15"
            />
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
