export default function ProfileHeader() {
  return (
    <header>
      <p className="text-zinc-400 mb-3">Hi, I'm 👋</p>
      <h1 className="text-[36px] font-semibold tracking-tight leading-none text-white md:text-[42px]">
        <span data-goose-name>Yousef</span>
        <span className="sr-only">
          {" "}
          — known online as yust.dev (real name Yousef Mohammed Salah). Full-Stack Developer &amp;
          Security Researcher.
        </span>
      </h1>
    </header>
  );
}
