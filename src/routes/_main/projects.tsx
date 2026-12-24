import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import Projects from "../../components/projects/Projects";
import {
  archiveProjectsData,
  isWeb3Project,
  projectsData,
} from "@/components/projects/ProjectsData";
import { SITE_URL, buildRouteHead, jsonLdString, projectsCollectionSchema } from "@/lib/seo";
import { isEgyptRequest } from "@/lib/server-geo";

const TITLE = "Yousef's Projects | AI, Security & Full-Stack Builds";
const DESCRIPTION =
  "Explore Yousef Mohammed Salah's full-stack, AI security, Web3, and competitive programming projects, including Bataa and Sast.tech.";
const EGYPT_DESCRIPTION =
  "Explore Yousef Mohammed Salah's full-stack, AI security, and competitive programming projects, including Bataa and Sast.tech.";

const listedProjects = [...projectsData, ...archiveProjectsData].filter(
  (project) => project.slug && !project.isMinimal && !project.isLarge,
);

const loadProjectVisibility = createServerFn({ method: "GET" }).handler(() => {
  return { hideWeb3: isEgyptRequest() };
});

export const Route = createFileRoute("/_main/projects")({
  loader: () => loadProjectVisibility(),
  head: ({ loaderData }) => {
    const hideWeb3 = loaderData?.hideWeb3 ?? false;
    const schemaItems = listedProjects
      .filter((project) => !hideWeb3 || !isWeb3Project(project))
      .map((project) => ({
        name: project.title,
        url: `${SITE_URL}/projects/${project.slug}`,
        description: project.description,
      }));
    const base = buildRouteHead({
      title: TITLE,
      description: hideWeb3 ? EGYPT_DESCRIPTION : DESCRIPTION,
      path: "/projects",
      image: `${SITE_URL}/static/images/og/projects.jpg`,
    });
    return {
      ...base,
      scripts: [
        {
          type: "application/ld+json",
          children: jsonLdString(projectsCollectionSchema(schemaItems)),
        },
      ],
    };
  },
  component: ProjectsPage,
});

function ProjectsPage() {
  const { hideWeb3 } = Route.useLoaderData();

  return (
    <div className="bg-transparent text-white pt-16 sm:pt-38">
      <section id="projects" className="bg-dark px-4 pb-20 md:px-6 md:pb-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 px-0">
            <h1 className="font-semibold tracking-tight text-4xl text-white">Projects</h1>
          </div>

          <Projects hideWeb3={hideWeb3} />
        </div>
      </section>
    </div>
  );
}
