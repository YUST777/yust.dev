import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { ProjectTile } from "@/components/projects/ProjectTile";
import { isWeb3Project, projectsData } from "@/components/projects/ProjectsData";
import { SITE_URL, buildRouteHead, jsonLdString, projectsCollectionSchema } from "@/lib/seo";
import { isEgyptRequest } from "@/lib/server-geo";

const TITLE = "Yousef's Projects | AI, Security & Full-Stack Builds";
const DESCRIPTION =
  "Explore Yousef Mohammed Salah's full-stack, AI security, Web3, and competitive programming projects, including Verdict.run and Sast.tech.";
const EGYPT_DESCRIPTION =
  "Explore Yousef Mohammed Salah's full-stack, AI security, and competitive programming projects, including Verdict.run and Sast.tech.";

const projectsSchemaItems = [
  {
    name: "Verdict.run",
    url: "https://verdict.run",
    description:
      "Codeforces mirror with built-in IDE, whiteboard, and submission pipeline. 120k+ LinkedIn impressions.",
  },
  {
    name: "10K Runner",
    url: "https://10krunner.fun",
    description:
      "infinite runner game that makes you EARN & fun. Developed in 3 days with Web3 earning mechanics and 3D browser environment optimizations.",
  },
  {
    name: "Sast.tech",
    url: "https://sast.tech",
    description:
      "Autonomous AI security agent that fetches, scans, patches, and verifies vulnerabilities. 2x hackathon winner.",
  },
  {
    name: "SWRMZ",
    url: "https://swrmz.tech",
    description:
      "A swarm of cooperative AI security agents built on Band.ai for the Lablab.ai hackathon, automating security patching and log guarding.",
  },
  {
    name: "ICPC HUE",
    url: "https://icpchue.xyz",
    description:
      "Gamified competitive programming training platform with 650+ curated algorithm problems serving the Egyptian ICPC community.",
  },
  {
    name: "Gifts Charts",
    url: "https://t.me/giftsChartBot",
    description:
      "Real-time Telegram sticker and gift price tracking bot with premium subscriptions.",
  },
  {
    name: "Zero Threat",
    url: "https://zerothreat.yousefdev.xyz/",
    description:
      "AI-powered cybersecurity suite with web platform, browser extension, and Windows agent. 3rd Place at Tanta National Summit.",
  },
  {
    name: "Sketchz",
    url: "https://sketchz.yousefdev.xyz/",
    description:
      "A 3D game on Ethereum where players walk into a museum, mint blank canvases, paint on them in real-time, and sell them directly off the gallery walls.",
  },
  {
    name: "Collectable Kit",
    url: "https://t.me/CollectibleKITbot",
    description:
      "Telegram Mini App for collectors: portfolio tracking, design tools, and play-to-earn games on TON.",
  },
];

const EGYPT_HIDDEN_PROJECT_NAMES = new Set([
  "10K Runner",
  "Gifts Charts",
  "Sketchz",
  "Collectable Kit",
]);

const loadProjectVisibility = createServerFn({ method: "GET" }).handler(() => {
  return { hideWeb3: isEgyptRequest() };
});

export const Route = createFileRoute("/_main/projects")({
  loader: () => loadProjectVisibility(),
  head: ({ loaderData }) => {
    const hideWeb3 = loaderData?.hideWeb3 ?? false;
    const visibleSchemaItems = hideWeb3
      ? projectsSchemaItems.filter(({ name }) => !EGYPT_HIDDEN_PROJECT_NAMES.has(name))
      : projectsSchemaItems;
    const base = buildRouteHead({
      title: TITLE,
      description: hideWeb3 ? EGYPT_DESCRIPTION : DESCRIPTION,
      path: "/projects",
      image: `${SITE_URL}/static/images/og-projects.png?v=2`,
    });
    return {
      ...base,
      scripts: [
        {
          type: "application/ld+json",
          children: jsonLdString(projectsCollectionSchema(visibleSchemaItems)),
        },
      ],
    };
  },
  component: ProjectsPage,
});

const FIRST = ["bataa", "verdict-run", "sast-tech", "icpc-hue"];

function ProjectsPage() {
  const { hideWeb3 } = Route.useLoaderData();
  const listed = projectsData.filter(
    (project) =>
      project.slug &&
      !project.isMinimal &&
      !project.isLarge &&
      (!hideWeb3 || !isWeb3Project(project)),
  );
  const projects = [
    ...FIRST.flatMap((slug) => listed.filter((project) => project.slug === slug)),
    ...listed.filter((project) => !FIRST.includes(project.slug ?? "")),
  ];

  return (
    <div className="page pt-16 sm:pt-44">
      <h1 className="font-pixel text-4xl text-white sm:text-5xl">Projects</h1>
      <div className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectTile key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
