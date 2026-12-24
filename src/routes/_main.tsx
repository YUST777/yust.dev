import { Link, Outlet, createFileRoute } from "@tanstack/react-router";

const COMMIT_HASH = import.meta.env.VITE_COMMIT_HASH ?? "HEAD";

export const Route = createFileRoute("/_main")({
  component: MainLayout,
});

function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="w-full flex-1">
        <Outlet />
      </main>
      <footer className="page mt-28 pb-32 sm:pb-12 text-[15px] text-zinc-500">
        <div className="flex flex-col gap-6 border-t border-white/10 pt-8 sm:flex-row sm:justify-between">
          <p>
            Damietta, Egypt
            <br />
            <a
              href="mailto:yousefmsm@hotmail.com"
              className="text-white underline decoration-zinc-600 underline-offset-4 hover:decoration-white"
            >
              yousefmsm@hotmail.com
            </a>
          </p>
          <ul className="flex flex-col gap-1 sm:text-right [&_a:hover]:text-white [&_a]:transition-colors">
            <li>
              <Link to="/ai-security-projects">AI security projects</Link>
            </li>
            <li>
              <Link to="/competitive-programming-platforms">Competitive programming platforms</Link>
            </li>
            <li>
              <a
                href={`https://github.com/YUST777/yust.dev/commit/${COMMIT_HASH}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Source, {COMMIT_HASH}
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </div>
  );
}
