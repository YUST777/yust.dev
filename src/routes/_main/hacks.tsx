import type { ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { PixelClock, PixelDeny, PixelTrophy } from "@/components/pixel-icons";
import { failedHacks, hacks } from "@/data/hacks";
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

type Hack = {
  event: string;
  title: string;
  desc: ReactNode;
  linkText: string;
  linkUrl: string;
  proofs: { label: string; url: string }[];
};

function HackEntry({ hack, label, icon }: { hack: Hack; label: string; icon: ReactNode }) {
  const [event, ...details] = hack.event.split(" · ");
  const links = [
    ...(hack.linkText ? [{ label: hack.linkText, url: hack.linkUrl }] : []),
    ...hack.proofs,
  ];

  return (
    <article className="grid gap-5 border-t border-white/10 py-10 sm:grid-cols-[200px_1fr] sm:gap-10 sm:py-14">
      <div className="flex items-center gap-4 sm:flex-col sm:items-start">
        {icon}
        <p className="font-pixel text-xl text-white">{label}</p>
      </div>
      <div className="max-w-2xl">
        <h2 className="text-2xl font-semibold tracking-tight text-white">{event}</h2>
        <p className="mt-1 text-sm text-zinc-500">{details.join(", ")}</p>
        <h3 className="mt-5 font-medium text-white">{hack.title}</h3>
        <p className="mt-2 leading-relaxed">{hack.desc}</p>
        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {links.map((link) => (
            <li key={link.url}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-200 underline decoration-zinc-700 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function HacksPage() {
  const { hideWeb3 } = Route.useLoaderData();
  const visibleFailedHacks = hideWeb3
    ? failedHacks.filter((hack) => !hack.title.toLowerCase().includes("monterminal"))
    : failedHacks;
  const iconSize = "h-12 w-[42px] shrink-0 sm:h-16 sm:w-14";

  return (
    <div className="page pt-16 sm:pt-44">
      <h1 className="mb-12 font-pixel text-4xl text-white sm:text-5xl">Hacks</h1>
      {hacks.map((hack) => (
        <HackEntry
          key={hack.event}
          hack={hack}
          label={hack.rank}
          icon={<PixelTrophy rank={hack.rank} className={iconSize} />}
        />
      ))}

      <h2 className="mb-12 mt-20 font-pixel text-3xl text-white">Not wins</h2>
      {visibleFailedHacks.map((hack) => (
        <HackEntry
          key={hack.event}
          hack={hack}
          label={hack.status}
          icon={
            hack.iconType === "clock" ? (
              <PixelClock className={iconSize} />
            ) : (
              <PixelDeny className={iconSize} />
            )
          }
        />
      ))}
    </div>
  );
}
