import { Link, createFileRoute } from "@tanstack/react-router";
import SocialContacts from "@/components/about/SocialContacts";
import GithubContributions from "@/components/about/GithubContributions";
import { PixelTrophy } from "@/components/pixel-icons";
import { Pond } from "@/components/pond";
import { ProjectTile } from "@/components/projects/ProjectTile";
import { projectsData } from "@/components/projects/ProjectsData";
import { posts } from "@/data/blog";
import { hacks } from "@/data/hacks";
import { SITE_URL, buildRouteHead, jsonLdString, webPageSchema } from "@/lib/seo";

const TITLE = "Yousef Mohammed Salah | AI & Cybersecurity Developer";
const DESCRIPTION =
  "Yousef Mohammed Salah is an AI and cybersecurity student and full-stack developer in Egypt, creator of Verdict.run, Sast.tech, and ICPC HUE.";

const aboutPageSchema = webPageSchema({
  url: SITE_URL,
  name: TITLE,
  description: DESCRIPTION,
  type: "ProfilePage",
});

export const Route = createFileRoute("/_main/")({
  head: () => {
    const base = buildRouteHead({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      type: "profile",
    });
    return {
      ...base,
      scripts: [
        {
          type: "application/ld+json",
          children: jsonLdString(aboutPageSchema),
        },
      ],
    };
  },
  component: HomePage,
});

// The first four projects on the page, with the result each one is known for.
const FEATURED = [
  {
    slug: "bataa",
    blurb: "Learn to code five minutes a day, with a duck.",
    note: "1st place, GENOVATE 2026",
  },
  {
    slug: "verdict-run",
    blurb: "Solve Codeforces problems with an IDE, whiteboard and judge in one tab.",
    note: "120k+ impressions from one launch post",
  },
  {
    slug: "sast-tech",
    blurb: "An AI agent that finds the holes in your web app and patches them.",
    note: "2nd at GDG Delta, 3rd at LuxSAI",
  },
  {
    slug: "icpc-hue",
    blurb: "The training platform and online judge behind my university's ICPC community.",
    note: "650+ problems, 8 teams prepared for the ECPC",
  },
].flatMap(({ slug, blurb, note }) => {
  const project = projectsData.find((candidate) => candidate.slug === slug);
  return project ? [{ project, blurb, note }] : [];
});

const DUCKS = [
  ...FEATURED.map(({ project }) => project),
  ...projectsData.filter(({ slug }) => slug === "swrmz" || slug === "spaceworth"),
].map((project) => ({ name: project.title, slug: project.slug ?? "" }));

const LINK = "text-white underline decoration-zinc-600 underline-offset-4 hover:decoration-white";

function HomePage() {
  return (
    <>
      <Pond projects={DUCKS} />

      <div className="page space-y-24 pt-14 sm:space-y-32 sm:pt-20">
        <header>
          <h1
            data-goose-name
            className="text-4xl font-semibold tracking-tight text-white sm:text-6xl"
          >
            Yousef Mohammed Salah
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-zinc-400">
            Full-stack developer in Egypt, studying AI and cybersecurity at{" "}
            <a
              href="https://horus.edu.eg"
              target="_blank"
              rel="noopener noreferrer"
              className={LINK}
            >
              Horus University
            </a>
            . I build things people keep using, and I like ducks.
          </p>
          <SocialContacts />
        </header>

        <section aria-labelledby="work">
          <SectionTitle id="work" title="Work" to="/projects" more="All projects" />
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2">
            {FEATURED.map(({ project, blurb, note }) => (
              <ProjectTile key={project.slug} project={project} blurb={blurb} note={note} />
            ))}
          </div>
        </section>

        <section aria-labelledby="wins">
          <SectionTitle id="wins" title="Hackathon wins" to="/hacks" more="The stories" />
          <ul className="border-t border-white/10">
            {hacks.map((hack) => (
              <li key={hack.event} className="border-b border-white/10">
                <Link
                  to="/hacks"
                  className="group flex items-center gap-4 py-4 text-zinc-400 transition-colors hover:text-white sm:gap-6"
                >
                  <PixelTrophy rank={hack.rank} className="h-8 w-7 shrink-0" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-white">{hack.event.split(" · ")[0]}</span>
                    <span className="block truncate text-sm">{hack.title}</span>
                  </span>
                  <span className="shrink-0 text-sm">{hack.rank}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="commits">
          <SectionTitle id="commits" title="A year on GitHub" />
          <GithubContributions />
        </section>

        <section aria-labelledby="writing">
          <SectionTitle id="writing" title="Writing" to="/blog" more="All posts" />
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-3">
            {posts.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                to="/blog/$postId"
                params={{ postId: post.slug }}
                className="group block"
              >
                <img
                  src={post.previewImage}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className={`aspect-[4/3] w-full rounded-xl object-cover ring-1 ring-white/10 transition-shadow duration-300 group-hover:ring-white/30 ${post.imagePosition ?? ""}`}
                />
                <h3 className="mt-4 font-medium leading-snug text-white">{post.title}</h3>
                <time dateTime={post.iso} className="mt-1 block text-sm text-zinc-500">
                  {post.date}
                </time>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

function SectionTitle({
  id,
  title,
  to,
  more,
}: {
  id: string;
  title: string;
  to?: "/projects" | "/hacks" | "/blog";
  more?: string;
}) {
  return (
    <div className="mb-8 flex items-baseline justify-between gap-4">
      <h2 id={id} className="text-2xl font-semibold tracking-tight text-white">
        {title}
      </h2>
      {to && (
        <Link to={to} className="text-[15px] text-zinc-400 transition-colors hover:text-white">
          {more}
        </Link>
      )}
    </div>
  );
}
