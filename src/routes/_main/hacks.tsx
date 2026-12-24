import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { motion } from "framer-motion";
import { SITE_URL, buildRouteHead, jsonLdString, webPageSchema } from "@/lib/seo";
import { isEgyptRequest } from "@/lib/server-geo";

const TITLE = "Hackathons & Awards | Yousef Mohammed Salah · yust.dev";
const DESCRIPTION =
  "Explore national hackathon wins, software awards, and engineering retrospectives by Yousef Mohammed Salah, including Bataa.app, Sast.tech, and Zero Threat.";

const hacksPageSchema = webPageSchema({
  url: `${SITE_URL}/hacks`,
  name: TITLE,
  description: DESCRIPTION,
});

const loadVisitorVisibility = createServerFn({ method: "GET" }).handler(() => ({
  hideWeb3: isEgyptRequest(),
}));

export const Route = createFileRoute("/_main/hacks")({
  loader: () => loadVisitorVisibility(),
  head: () => {
    const base = buildRouteHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/hacks",
      image: `${SITE_URL}/static/images/og-hacks.png?v=4`,
    });
    return {
      ...base,
      scripts: [
        {
          type: "application/ld+json",
          children: jsonLdString(hacksPageSchema),
        },
      ],
    };
  },
  component: HacksPage,
});

const hacks = [
  {
    rank: "1st Place",
    color: "text-white hover:text-[#FFD700] transition-colors duration-300",
    event: "GENOVATE 2026 Hackathon · Nov 2026 · Creativa Hub Alexandria (ITIDA | TIEC)",
    title: "bataa.app — AI Hands-On Learning Ecosystem",
    desc: (
      <>
        Won <strong className="text-zinc-200">1st place</strong> (46,000 EGP) in the EdTech track at
        the GENOVATE 2026 Hackathon hosted by Creativa Hub Alexandria (ITIDA | TIEC) following a
        month of mentorship sessions and product iterations culminating in Demo Day. Built{" "}
        <strong className="text-zinc-200">bataa.app</strong> alongside{" "}
        <strong className="text-zinc-200">Abdelrahman Mohsen</strong> and{" "}
        <strong className="text-zinc-200">Mostafa Kamal</strong> — where I built the gamified mobile
        coding app, complete brand identity, and web platform.
      </>
    ),
    linkText: "Visit bataa.app",
    linkUrl: "https://bataa.app",
    proofs: [
      {
        label: "Creativa Hub Alexandria Official Post",
        url: "https://www.facebook.com/share/p/1CoxGxgAWK/",
      },
      {
        label: "Horus University Official Post",
        url: "https://www.facebook.com/share/p/1MZXHNEZVp/",
      },
    ],
  },

  {
    rank: "3rd Place",
    color: "text-white hover:text-[#cd7f32] transition-colors duration-300",
    event: "LuxSAI AI Hackathon · Mar 29, 2026 · Luxor University",
    title: "sast.tech — AI Pentesting Agent",
    desc: (
      <>
        Won <strong className="text-zinc-200">3rd place</strong> among 67 teams from 17 universities
        and higher institutes. Officially represented the Faculty of Artificial Intelligence at
        Horus University alongside my colleague{" "}
        <strong className="text-zinc-200">Abdelrahman Mohsen</strong>, competing with{" "}
        <strong className="text-zinc-200">sast.tech</strong>—an autonomous Pentesting AI Agent.
      </>
    ),
    linkText: "Visit sast.tech",
    linkUrl: "https://sast.tech",
    proofs: [
      {
        label: "Ministry of Higher Education Coverage (2:53)",
        url: "https://www.facebook.com/reel/1254422980142263",
      },
      {
        label: "Luxor University Coverage",
        url: "https://www.facebook.com/share/v/1Ht4qPyxje/",
      },
      {
        label: "International Luxor University Feature",
        url: "https://www.facebook.com/share/v/1CTtFDqLih/",
      },
    ],
  },

  {
    rank: "2nd Place",
    color: "text-white hover:text-[#9ab8d6] transition-colors duration-300",
    event: "GDG Delta Hackathon · Feb 18, 2026 · Google Developer Groups",
    title: "sast.tech — AI Pentesting Agent",
    desc: (
      <>
        Won <strong className="text-zinc-200">2nd place</strong> out of 122 teams (610 competitors)
        following an intense 49-hour development sprint. This marked the inception of{" "}
        <strong className="text-zinc-200">sast.tech</strong>, where we co-developed the
        comprehensive Pentesting AI Agent to secure rapidly generated code using static analysis and
        Playwright.
      </>
    ),
    linkText: "Visit sast.tech",
    linkUrl: "https://sast.tech",
    proofs: [
      { label: "GDG Delta", url: "https://www.facebook.com/share/p/1BGCYoPpDT/" },
      {
        label: "AI Faculty at Horus University",
        url: "https://www.facebook.com/share/p/1J1uzVockT/?mibextid=wwXIfr",
      },
    ],
  },

  {
    rank: "3rd Place",
    color: "text-white hover:text-[#cd7f32] transition-colors duration-300",
    event: "Sustainable Innovation National Summit · Aug 1–28, 2025 · Tanta University",
    title: "Zero Threat — AI-Powered Antivirus",
    desc: (
      <>
        Won <strong className="text-zinc-200">3rd place</strong> at the Tanta National Summit in my
        very first year, outperforming senior-level (Level 4 & 5) university competitors from 20+
        universities. Built <strong className="text-zinc-200">Zero Threat</strong>, an integrated
        security ecosystem providing real-time malware protection and OWASP-inspired vulnerability
        assessment.
      </>
    ),
    linkText: "",
    linkUrl: "",
    proofs: [
      {
        label: "Horus University Official Post",
        url: "https://www.facebook.com/hue.eg/posts/pfbid0y73xcQuLyVuA5DroyFuMLtT51GDCifxroNXo7JJkXPtrqhcGJ6szkB3ugaSqPqr6l?rdid=AwkKSPyjydzamHLK#",
      },
      {
        label: "Tanta University Official Post",
        url: "https://www.facebook.com/TantaUniversity.Official/posts/pfbid0RAC9wx52FyNeyUoS1maGC8PpuNxqhn5FaEwqJzcu7CB6onWBGcreFTrRX1wajZCsl?rdid=zgwCzVlm77LP7m3M#",
      },
      {
        label: "Award Ceremony Video (2:13)",
        url: "https://www.facebook.com/reel/710000655405770",
      },
    ],
  },

  {
    rank: "3rd Place",
    color: "text-white hover:text-[#cd7f32] transition-colors duration-300",
    event: "Green Loop Hackathon · Sep 10, 2026 · Horus University",
    title: "ReSpark — Green AI & E-Waste Platform",
    desc: (
      <>
        Won <strong className="text-zinc-200">3rd place</strong> in the Green Loop waste-recycling
        competition at Horus University in an intense sprint, qualifying for the national finals.
        Built <strong className="text-zinc-200">ReSpark</strong> alongside{" "}
        <strong className="text-zinc-200">Abdelrahman Mohsen</strong> and{" "}
        <strong className="text-zinc-200">Mostafa Kamal</strong>—tackling physical college hardware
        e-waste and AI data center energy consumption.
      </>
    ),
    linkText: "Visit respark.tech",
    linkUrl: "https://respark.tech",
    proofs: [
      {
        label: "Horus University Green Loop Winners",
        url: "https://horus.edu.eg/ar/hue_latest_news/green-loop-competition-2026-winners-ar/",
      },
      {
        label: "Official Announcement",
        url: "https://www.facebook.com/share/p/1cKjehsJfs/",
      },
      {
        label: "Read Blog Story",
        url: "/blog/winning-3rd-place-green-loop-respark",
      },
    ],
  },
];

const failedHacks = [
  {
    status: "No Award",
    color: "text-zinc-400 hover:text-red-400/80 transition-colors duration-300",
    event: "BuildAnything Hackathon · Jul 24, 2026 · Monad Mainnet",
    title: "MonTerminal — Monad Onchain Terminal",
    iconType: "deny",
    desc: (
      <>
        MonTerminal is a live trading and automation terminal built for Monad Mainnet. It gives
        traders one place to discover new tokens, inspect real prices and liquidity, trade supported
        pools, bridge assets, monitor their portfolio, and protect positions without watching charts
        all day. Features a non-custodial onchain order engine for limit buys, limit sells,
        stop-losses, and take-profit ladders with permissionless execution and TWAP oracle
        validation.
      </>
    ),
    linkText: "Visit monterminal.fun",
    linkUrl: "https://www.monterminal.fun/",
    proofs: [
      {
        label: "BuildAnything Showcase",
        url: "https://buildanything.so/showcase/monterminal-a103",
      },
      {
        label: "GitHub Repository",
        url: "https://github.com/YUST777/MonTerminal",
      },
      {
        label: "X Announcement",
        url: "https://x.com/yust_dev/status/2078523331481870739?s=20",
      },
    ],
  },
  {
    status: "Missed Submission",
    color: "text-zinc-400 hover:text-red-400/80 transition-colors duration-300",
    event: "LabLab x Band.ai Hackathon · Jun 19, 2026 · Band.ai",
    title: "SWRMZ — AI Security Agent Swarm",
    iconType: "clock",
    desc: (
      <>
        SWRMZ is a swarm of AI security agents, built on Band.ai, that hunt vulnerabilities across
        your stack, remediate them automatically, generate audit-ready reports, and stand guard over
        your logs around the clock. Missed the submission window by exactly 2 minutes. The code was
        beautiful, but the clock won.
      </>
    ),
    linkText: "Visit swrmz.tech",
    linkUrl: "https://swrmz.tech",
    proofs: [
      {
        label: "Lablab.ai Hackathon Page",
        url: "https://lablab.ai/ai-hackathons/band-of-agents-hackathon",
      },
      {
        label: "GitHub Repository",
        url: "https://github.com/YUST777/swrmz",
      },
    ],
  },

  {
    status: "No Award",
    color: "text-zinc-400 hover:text-red-400/80 transition-colors duration-300",
    event: "Reddit Games with a Hook Hackathon · Devpost",
    title: "Hellish Golf — Browser Game",
    iconType: "deny",
    desc: (
      <>
        Built a daily mini-app browser game inspired by Wordle and Kinda Hard Golf for Reddit&apos;s
        &quot;Games with a Hook&quot; hackathon on Devpost. Built from scratch with Vite (without
        traditional game engines like Unity or Godot) using open-source itch.io textures. Designed
        to test high-retention mini-app mechanics for Reddit community engagement. Didn&apos;t take
        home a prize, but gained great hands-on experience building lightweight game loops and
        open-source mini-apps.
      </>
    ),
    linkText: "Visit hellishgolf.xyz",
    linkUrl: "https://hellishgolf.xyz",
    proofs: [
      {
        label: "Devpost Submission",
        url: "https://devpost.com/software/hellishgolf",
      },
      {
        label: "Reddit Hackathon Gallery",
        url: "https://redditgameswithahook.devpost.com/",
      },
      {
        label: "GitHub Repository",
        url: "https://github.com/YUST777/hellishgolf",
      },
    ],
  },
];

function PixelTrophy({
  rank,
  className = "w-5 h-6 sm:w-6 sm:h-7 shrink-0",
}: {
  rank: string;
  className?: string;
}) {
  const normalizedRank = rank.toUpperCase();
  const color = normalizedRank.includes("1ST")
    ? "#FFD700"
    : normalizedRank.includes("2ND")
      ? "#C0C0C0"
      : "#CD7F32";

  return (
    <svg
      className={className}
      viewBox="0 0 7 8"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
    >
      <path
        d="M1 0h5v1H1z M0 1h7v2H0z M1 3h5v1H1z M2 4h3v1H2z M3 5h1v1H3z M2 6h3v1H2z M1 7h5v1H1z"
        fill={color}
      />
    </svg>
  );
}

function PixelClock({ className = "w-5 h-6 sm:w-6 sm:h-7 shrink-0" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 7 8"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
    >
      {/* Red Hourglass Frame */}
      <path
        d="M0 0h7v1H0z M1 1h5v1H1z M2 2h3v1H2z M3 3h1v2H3z M2 5h3v1H2z M1 6h5v1H1z M0 7h7v1H0z"
        fill="#ef4444"
      />
      {/* Inner Chamber Cutout */}
      <path d="M2 1h3v1H2z M3 2h1v1H3z M3 5h1v1H3z M2 6h3v1H2z" fill="#111110" />
      {/* Falling Sand in Gold */}
      <path d="M3 3h1v3H3z M2 6h3v1H2z" fill="#fbbf24" />
    </svg>
  );
}

function PixelDeny({ className = "w-5 h-6 sm:w-6 sm:h-7 shrink-0" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 7 8"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
    >
      {/* Pixel 'X' cross symbol matching PixelTrophy grid */}
      <path
        d="M0 0h2v2H0z M5 0h2v2H5z M1 1h2v2H1z M4 1h2v2H4z M2 2h3v4H2z M1 5h2v2H1z M4 5h2v2H4z M0 6h2v2H0z M5 6h2v2H5z"
        fill="#ef4444"
      />
    </svg>
  );
}

function HacksPage() {
  const { hideWeb3 } = Route.useLoaderData();
  const [showFailed, setShowFailed] = useState(false);
  const visibleFailedHacks = hideWeb3
    ? failedHacks.filter((hack) => !hack.title.toLowerCase().includes("monterminal"))
    : failedHacks;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-16 sm:pt-44 space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
      <div>
        <h1 className="text-4xl font-pixel text-white uppercase">
          Hackathons Won ({hacks.length})
        </h1>
      </div>

      <div className="space-y-16">
        {hacks.map((hack, i) => (
          <div key={i} className="flex flex-col gap-3">
            <h2
              className={`text-2xl sm:text-3xl font-pixel uppercase flex items-center gap-2.5 ${hack.color}`}
            >
              <PixelTrophy rank={hack.rank} />
              <span>{hack.rank}</span>
            </h2>
            <div className="text-[10px] sm:text-[11px] font-mono text-zinc-400 uppercase tracking-widest mt-1">
              {hack.event}
            </div>
            <h3 className="text-[15px] sm:text-[17px] font-sans font-bold text-white tracking-tight mt-1">
              {hack.title}
            </h3>
            <div className="text-[12px] sm:text-[13px] font-mono text-zinc-400 leading-relaxed">
              {hack.desc}
            </div>

            <div className="flex flex-col gap-2 mt-1">
              {hack.linkText && (
                <a
                  href={hack.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] sm:text-[11px] font-mono text-zinc-300 hover:text-white transition-colors underline decoration-zinc-700 underline-offset-4 self-start"
                >
                  {hack.linkText}
                </a>
              )}
              {hack.proofs && hack.proofs.length > 0 && (
                <div className="flex flex-wrap gap-4 mt-1">
                  {hack.proofs.map((proof, idx) => (
                    <a
                      key={idx}
                      target="_blank"
                      rel="noopener noreferrer"
                      href={proof.url}
                      className="text-[10px] sm:text-[11px] font-mono text-zinc-400 hover:text-white transition-colors flex items-center gap-1.5 group"
                    >
                      <svg
                        className="w-3 h-3 opacity-60 group-hover:opacity-100 transition-opacity"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                      <span className="underline decoration-zinc-800 underline-offset-4">
                        {proof.label}
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="pt-4">
        <motion.button
          type="button"
          onClick={() => setShowFailed(!showFailed)}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          className="text-zinc-400 text-[11px] font-mono uppercase tracking-[0.2em] hover:text-zinc-300 cursor-pointer transition-colors inline-flex items-center gap-2 select-none focus:outline-none"
        >
          <span>[ {showFailed ? "Hide Other Attempts" : "Other Attempts"} ]</span>
          <motion.span
            animate={{ rotate: showFailed ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="text-[9px] opacity-70"
          >
            ▼
          </motion.span>
        </motion.button>
      </div>

      <motion.div
        initial={false}
        animate={{
          gridTemplateRows: showFailed ? "1fr" : "0fr",
          opacity: showFailed ? 1 : 0,
        }}
        transition={{
          duration: 0.35,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="grid border-t border-white/5 overflow-hidden"
        style={{
          marginTop: showFailed ? "2rem" : "0rem",
        }}
      >
        <div className="min-h-0 overflow-hidden space-y-16 pt-8">
          {visibleFailedHacks.map((hack, i) => (
            <div key={i} className="flex flex-col gap-3">
              <h2
                className={`text-2xl sm:text-3xl font-pixel uppercase flex items-center gap-2.5 ${hack.color}`}
              >
                {hack.iconType === "clock" ? <PixelClock /> : <PixelDeny />}
                <span>{hack.status}</span>
              </h2>
              <div className="text-[10px] sm:text-[11px] font-mono text-zinc-400 uppercase tracking-widest mt-1">
                {hack.event}
              </div>
              <h3 className="text-[15px] sm:text-[17px] font-sans font-bold text-white tracking-tight mt-1">
                {hack.title}
              </h3>
              <div className="text-[12px] sm:text-[13px] font-mono text-zinc-400 leading-relaxed">
                {hack.desc}
              </div>

              <div className="flex flex-col gap-2 mt-1">
                {hack.linkText && (
                  <a
                    href={hack.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] sm:text-[11px] font-mono text-zinc-300 hover:text-white transition-colors underline decoration-zinc-700 underline-offset-4 self-start"
                  >
                    {hack.linkText}
                  </a>
                )}
                {hack.proofs && hack.proofs.length > 0 && (
                  <div className="flex flex-wrap gap-4 mt-1">
                    {hack.proofs.map((proof, idx) => (
                      <a
                        key={idx}
                        target="_blank"
                        rel="noopener noreferrer"
                        href={proof.url}
                        className="text-[10px] sm:text-[11px] font-mono text-zinc-400 hover:text-white transition-colors flex items-center gap-1.5 group"
                      >
                        <svg
                          className="w-3 h-3 opacity-60 group-hover:opacity-100 transition-opacity"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                          />
                        </svg>
                        <span className="underline decoration-zinc-800 underline-offset-4">
                          {proof.label}
                        </span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
