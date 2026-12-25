import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import type { Hack, Win } from "@/components/HackParts";
import HacksPage from "@/components/HacksPage";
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
      image: `${SITE_URL}/static/images/og/hacks.jpg`,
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
  component: HacksRoute,
});

const MEMS = "/static/images/mems";
const POSTERS = "/static/images/posters";

// The first entry is shown large.
const hacks: Win[] = [
  {
    rank: "1st place",
    result: "46,000 EGP, EdTech track",
    title: "bataa.app",
    event: "GENOVATE 2026 · Creativa Hub Alexandria (ITIDA | TIEC) · Nov 2026",
    desc: "A hands-on learning app with an AI duck tutor. I built the gamified mobile coding app, the brand and the website, with Abdelrahman Mohsen and Mostafa Kamal, over a month of mentoring that ended in Demo Day.",
    photo: `${MEMS}/mem_17/1.webp`,
    alt: "The bataa.app team on stage with the first place cheque at GENOVATE 2026",
    link: { label: "Visit site", url: "https://bataa.app" },
    proofs: [
      { label: "Creativa Hub post", url: "https://www.facebook.com/share/p/1CoxGxgAWK/" },
      { label: "Horus University post", url: "https://www.facebook.com/share/p/1MZXHNEZVp/" },
    ],
  },
  {
    rank: "2nd place",
    result: "of 122 teams",
    title: "sast.tech",
    event: "GDG Delta Hackathon · Google Developer Groups · Feb 2026",
    desc: "Where sast.tech started: an AI pentesting agent that checks fast-written code, built in a 49-hour sprint against 610 competitors.",
    photo: `${MEMS}/mem_2/gdg-preview.webp`,
    alt: "Yousef holding the second place cheque at the GDG Delta Hackathon",
    link: { label: "Visit site", url: "https://sast.tech" },
    proofs: [
      { label: "GDG Delta post", url: "https://www.facebook.com/share/p/1BGCYoPpDT/" },
      {
        label: "AI Faculty post",
        url: "https://www.facebook.com/share/p/1J1uzVockT/?mibextid=wwXIfr",
      },
    ],
  },
  {
    rank: "3rd place",
    result: "of 67 teams",
    title: "sast.tech",
    event: "LuxSAI AI Hackathon · Luxor University · Mar 2026",
    desc: "Took the pentesting agent to Luxor with Abdelrahman Mohsen, representing Horus University among teams from 17 universities and institutes.",
    photo: `${MEMS}/mem_3/1.webp`,
    alt: "Receiving the third place cheque on stage at the LuxSAI summit in Luxor",
    link: { label: "Visit site", url: "https://sast.tech" },
    proofs: [
      { label: "Ministry video (2:53)", url: "https://www.facebook.com/reel/1254422980142263" },
      { label: "Luxor University", url: "https://www.facebook.com/share/v/1Ht4qPyxje/" },
      {
        label: "International Luxor University",
        url: "https://www.facebook.com/share/v/1CTtFDqLih/",
      },
    ],
  },
  {
    rank: "3rd place",
    result: "qualified for the finals",
    title: "ReSpark",
    event: "Green Loop Hackathon · Horus University · Sep 2026",
    desc: "A platform for college e-waste and the energy AI data centers use, built with Abdelrahman Mohsen and Mostafa Kamal.",
    photo: `${MEMS}/mem_13/3.webp`,
    alt: "The ReSpark team in front of their project banner",
    link: { label: "Visit site", url: "https://respark.tech" },
    proofs: [
      {
        label: "Winners list",
        url: "https://horus.edu.eg/ar/hue_latest_news/green-loop-competition-2026-winners-ar/",
      },
      { label: "Announcement", url: "https://www.facebook.com/share/p/1cKjehsJfs/" },
      { label: "Blog story", url: "/blog/winning-3rd-place-green-loop-respark" },
    ],
  },
  {
    rank: "3rd place",
    result: "20+ universities",
    title: "Zero Threat",
    event: "Sustainable Innovation National Summit · Tanta University · Aug 2025",
    desc: "An AI antivirus with real-time malware protection and website checks. Built in my first year, against level 4 and 5 students.",
    photo: `${MEMS}/mem_5/1.webp`,
    alt: "The Zero Threat team with their award at Tanta University",
    proofs: [
      {
        label: "Horus University post",
        url: "https://www.facebook.com/hue.eg/posts/pfbid0y73xcQuLyVuA5DroyFuMLtT51GDCifxroNXo7JJkXPtrqhcGJ6szkB3ugaSqPqr6l?rdid=AwkKSPyjydzamHLK#",
      },
      {
        label: "Tanta University post",
        url: "https://www.facebook.com/TantaUniversity.Official/posts/pfbid0RAC9wx52FyNeyUoS1maGC8PpuNxqhn5FaEwqJzcu7CB6onWBGcreFTrRX1wajZCsl?rdid=zgwCzVlm77LP7m3M#",
      },
      { label: "Ceremony video (2:13)", url: "https://www.facebook.com/reel/710000655405770" },
    ],
  },
];

// Entered, judging not finished. Move an entry to `hacks` or `otherHacks` once its results are out.
const pendingHacks: (Hack & { photo: string; web3?: boolean })[] = [
  {
    title: "Stop Unwrapping Me!",
    event: "Verse8 x VARCO Christmas Game Jam",
    desc: "A 3D browser game about one present wrapped in a million layers, and it begs you to stop.",
    photo: `${POSTERS}/unwrap.webp`,
    link: { label: "Play", url: "https://verse8.io/J4E5y8s" },
    proofs: [
      { label: "Trailer", url: "https://youtu.be/usg5oyezMmY" },
      { label: "GitHub", url: "https://github.com/YUST777/stop-unwrapping-me" },
      { label: "X", url: "https://x.com/yust_dev/status/2136010599243088060" },
    ],
  },
  {
    title: "Rinse",
    event: "Reddit's Game of the Day Hackathon",
    desc: "A daily pressure-washing game inside a Reddit post. Same mess for everyone, fastest time wins.",
    photo: `${POSTERS}/rinse.webp`,
    link: { label: "Play", url: "https://www.reddit.com/r/RinseGame/" },
    proofs: [
      { label: "Demo", url: "https://youtu.be/8sXuCa-5_dc" },
      { label: "Devpost", url: "https://devpost.com/software/rinse-hmc6il" },
      { label: "GitHub", url: "https://github.com/YUST777/rinse-daily" },
      { label: "X", url: "https://x.com/yust_dev/status/2132273969747181697" },
      {
        label: "LinkedIn",
        url: "https://www.linkedin.com/feed/update/urn:li:activity:7538242961680240640/",
      },
    ],
  },
  {
    title: "Haunted Crew",
    event: "Kiroween Hackathon",
    desc: "A Minecraft mod where every AI agent is a ghost at a desk. You watch them work and approve their code in game.",
    photo: `${POSTERS}/haunted-crew.webp`,
    link: { label: "Visit site", url: "https://haunted-crew.pages.dev" },
    proofs: [
      { label: "Demo", url: "https://youtu.be/azKBCWLgLLo" },
      { label: "Devpost", url: "https://devpost.com/software/haunted-crew" },
      { label: "GitHub", url: "https://github.com/YUST777/haunted-crew" },
      { label: "Blog story", url: "/blog/haunted-crew-kiroween-minecraft-ai-agents" },
    ],
  },
  {
    title: "Sip",
    event: "Stellar Hacks: Full Orbit",
    desc: "Pay for AI per token with XLM. A smart contract holds the money and enforces your spending limit. On testnet.",
    photo: `${POSTERS}/sip.webp`,
    web3: true,
    link: { label: "Visit site", url: "https://sipx.pages.dev" },
    proofs: [
      { label: "Demo", url: "https://youtu.be/uh4jXErSjfg" },
      { label: "GitHub", url: "https://github.com/YUST777/sip" },
      { label: "X", url: "https://x.com/yust_dev/status/2134397401129419252" },
    ],
  },
];

const otherHacks: (Hack & { status: string; web3?: boolean })[] = [
  {
    status: "No award",
    title: "MonTerminal",
    event: "BuildAnything Hackathon · Jul 2026",
    desc: "A live trading terminal for Monad Mainnet with limit orders, stop-losses and take-profit that never hold your funds.",
    web3: true,
    link: { label: "Visit site", url: "https://www.monterminal.fun/" },
    proofs: [
      { label: "Showcase", url: "https://buildanything.so/showcase/monterminal-a103" },
      { label: "GitHub", url: "https://github.com/YUST777/MonTerminal" },
      { label: "X", url: "https://x.com/yust_dev/status/2078523331481870739?s=20" },
    ],
  },
  {
    status: "Missed by 2 minutes",
    title: "SWRMZ",
    event: "LabLab x Band.ai Hackathon · Jun 2026",
    desc: "A swarm of AI security agents that find holes in your stack, fix them and write the report. The code was beautiful, but the clock won.",
    link: { label: "Visit site", url: "https://swrmz.tech" },
    proofs: [
      {
        label: "Hackathon page",
        url: "https://lablab.ai/ai-hackathons/band-of-agents-hackathon",
      },
      { label: "GitHub", url: "https://github.com/YUST777/swrmz" },
    ],
  },
  {
    status: "No award",
    title: "Hellish Golf",
    event: "Reddit Games with a Hook Hackathon",
    desc: "A daily golf game inside Reddit, inspired by Wordle and built without a game engine like Unity or Godot.",
    link: { label: "Visit site", url: "https://hellishgolf.xyz" },
    proofs: [
      { label: "Devpost", url: "https://devpost.com/software/hellishgolf" },
      { label: "Gallery", url: "https://redditgameswithahook.devpost.com/" },
      { label: "GitHub", url: "https://github.com/YUST777/hellishgolf" },
    ],
  },
];

function HacksRoute() {
  const { hideWeb3 } = Route.useLoaderData();
  const pending = pendingHacks.filter((hack) => !hideWeb3 || !hack.web3);
  const others = otherHacks.filter((hack) => !hideWeb3 || !hack.web3);
  return <HacksPage wins={hacks} pending={pending} others={others} />;
}
