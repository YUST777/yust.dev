export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  seoTitle: string;
  date: string;
  iso: string;
  modifiedIso?: string;
  modifiedDate?: string;
  summary: string;
  seoDescription?: string;
  keywords?: string[];
  category: string;
  content: string;
  featured?: { label: string; url: string }[];
  images?: string[];
  previewImage?: string;
  previewVideo?: string;
  imagePosition?: string;
}

export const posts: BlogPost[] = [
  {
    id: "23",
    slug: "icpchue-open-to-everyone-free",
    title: "ICPCHUE.com Is Now Open to Everyone, for Free",
    seoTitle: "ICPCHUE.com: Free Problem-Solving Training | yust.dev",
    date: "Dec 22, 2026",
    iso: "2026-12-22",
    category: "Community & ICPC",
    summary:
      "Our problem-solving platform used to be for Horus University students only. Now anyone can sign in and follow a clear path: 750+ ordered problems, 15 hours of recorded sessions and a game to keep you going.",
    seoDescription:
      "ICPCHUE.com, once only for Horus University students, is open to everyone for free: 750+ ordered problems and 15 hours of recorded sessions.",
    keywords: [
      "ICPCHUE",
      "learn problem solving",
      "competitive programming for beginners",
      "ICPC training",
      "Codeforces alternative for beginners",
      "Horus University",
    ],
    previewImage: "/static/images/mems/mem_23/1.webp",
    images: [
      "/static/images/mems/mem_23/1.webp",
      "/static/images/mems/mem_23/2.webp",
      "/static/images/mems/mem_23/3.webp",
      "/static/images/mems/mem_23/4.webp",
    ],
    imagePosition: "object-center",
    featured: [
      { label: "ICPCHUE.com", url: "https://icpchue.com" },
      {
        label: "Original LinkedIn Post",
        url: "https://www.linkedin.com/feed/update/urn:li:activity:7541243762081988609/",
      },
    ],
    content: `Want to learn problem solving but have no idea where to start? You find a video here and a sheet there, then someone tells you to "just solve on Codeforces". You open it, see thousands of problems, and nobody tells you which one comes first. So you close the tab and decide it isn't for you.

The problem isn't you. You just need a clear path.

That is why we built [icpchue.com](https://icpchue.com). It used to be locked to Horus University students. **Now it is open to anyone, for free.**

**What you will find**

**750+ problems**, ordered sheet by sheet across 3 levels, so you always know what comes next.

**15 hours of recorded sessions**, from your first line of C++ up to the STL.

**A simpler interface than Codeforces**, so you can focus on the problem itself, with a test judge on the same page to check your code before you submit.

**We made it a game, so you don't quit halfway**

You get a character to style and a room to furnish the way you like. As you solve, you unlock achievements and climb the leaderboard.

Then there is the **Arena**, where you challenge someone directly. Every new problem you solve takes a heart from them, and whoever runs out of hearts first loses. Instead of studying alone, there is someone solving against you and waiting for you to stop.

You don't need any experience, and you don't need to hunt for other resources. Sign in with Google and start your first problem at [icpchue.com](https://icpchue.com).

Who will you challenge first?`,
  },
  {
    id: "22",
    slug: "coaching-spe-2026-horus-university",
    title: "Coaching at SPE 2026, the Student Projects Fair",
    seoTitle: "Coaching at the SPE 2026 Student Projects Fair | yust.dev",
    date: "Dec 17, 2026",
    iso: "2026-12-17",
    category: "Community & ICPC",
    previewImage: "/static/images/og/blog/coaching-spe-2026-horus-university-art.jpg",
    summary:
      "I joined the student projects fair at Horus University's Faculty of AI again, but this time as a coach. Some teams finished their whole project in two days.",
    seoDescription:
      "Yousef Mohammed Salah joined SPE 2026, the student projects fair at Horus University's Faculty of Artificial Intelligence, as a coach.",
    keywords: [
      "SPE 2026",
      "Horus University",
      "Faculty of Artificial Intelligence",
      "student projects fair",
      "coaching",
    ],
    featured: [
      {
        label: "Original LinkedIn Post",
        url: "https://www.linkedin.com/feed/update/urn:li:activity:7539221121166938112/",
      },
    ],
    content: `I took part in the student projects fair (**SPE 2026**) at the Faculty of Artificial Intelligence, Horus University. This time was a little different: I was there as a **coach**.

Honestly, the projects were great, especially once you learn that some people finished theirs in just **two days**.

The variety was strong too. There was hardware and software from every department, and even games.

I really enjoyed the experience and the work I saw. Good luck to every team that took part. 👏`,
  },
  {
    id: "21",
    slug: "rinse-reddit-power-washing-game",
    title: "Rinse: I Made a Power-Washing Game Inside Reddit",
    seoTitle: "Rinse: Building a Daily Reddit Power-Washing Game | yust.dev",
    date: "Dec 14, 2026",
    iso: "2026-12-14",
    category: "Hackathons",
    summary:
      "My second Reddit hackathon: a daily game where a whole subreddit washes the same three dirty things, then uncovers hidden pixel art together. Plus how an AI test judge caught a mistake before the real judges could.",
    seoDescription:
      "How I built Rinse, a daily power-washing game inside Reddit for the Game of the Day hackathon, with a shared Town Square, community goals and an AI test judge.",
    keywords: [
      "Rinse game",
      "Reddit Game of the Day hackathon",
      "Reddit Devvit",
      "power washing game",
      "community game design",
      "Three.js game",
    ],
    previewImage: "/static/images/mems/mem_21/1.webp",
    previewVideo: "/videos/rinse.webm",
    featured: [
      { label: "Play Rinse on Reddit", url: "https://www.reddit.com/r/RinseGame/" },
      { label: "Source Code on GitHub", url: "https://github.com/YUST777/rinse-daily" },
      {
        label: "Original LinkedIn Post",
        url: "https://www.linkedin.com/feed/update/urn:li:activity:7538242961680240640/",
      },
    ],
    content: `I joined another Reddit hackathon, and this time I made a **power-washing game**.

The hackathon is called **Reddit Game of the Day**. You build a mini-app that is a game. Remember the farm games on Facebook? They want the same thing: you open Reddit just to play a game that changes every day.

**The idea**

You know how satisfying power-washing videos are. So why not make it a game, where the whole subreddit cleans the same things on the same day? I called it [Rinse](https://www.reddit.com/r/RinseGame/).

**How it plays**

**Daily shift:** a new post appears every day with the same 3 items for everyone: two objects, then a car. You clean each one in three steps. Spray the soap, blast the dirt off piece by piece for coins, then rinse and watch it shine. The timer runs for the whole shift, and your time is your score.

**Town Square:** my favourite part. The subreddit shares one 48×48 square for a week, with pixel art hidden under the dirt. Every tile is a small wash of its own, and the picture appears bit by bit as people clean. Tap a clean tile to see who washed it, with their Reddit avatar.

**Upgrades:** coins buy more pressure and a wider nozzle, plus 6 skins for the washer, all the way to gold.

**Garden:** your shifts give you seeds. Plant them, water them every day and harvest after 3 days.

**Making it about the community**

After a shift you get a **time card** with your time, your rank and a title like Speed Demon. You post it as a comment under the leaderboard, so the comments become the day's competition.

There is also a **crew goal**: the more people finish the shift, the bigger the discount on gear for the whole subreddit.

**What I learned**

My mistake in the last hackathon taught me that judges probably use AI agents to filter projects. So this time I built a **test judge**. I gave it the rules and asked it to find anything wrong. It found a real problem: the game can't have an external link, it has to live inside Reddit only.

I also wrote docs and .md files inside the project so any AI can understand it quickly.

The results aren't out yet, but I learned a lot from this one. We are trying to reach **100 daily players**, so [come and wash something](https://www.reddit.com/r/RinseGame/). The code is [open source](https://github.com/YUST777/rinse-daily).`,
  },
  {
    id: "20",
    slug: "haunted-crew-kiroween-minecraft-ai-agents",
    title: "Haunted Crew: My AI Agents Are Ghosts in Minecraft",
    seoTitle: "Haunted Crew: AI Agents in Minecraft for Kiroween | yust.dev",
    date: "Dec 7, 2026",
    iso: "2026-12-07",
    category: "Hackathons",
    summary:
      "For the Kiroween hackathon I built a Minecraft mod where every AI coding agent is a ghost at a desk. They work in front of you, and float over when they need you to approve their code.",
    seoDescription:
      "Haunted Crew is an open-source Minecraft mod for the Kiroween hackathon that turns Kiro AI agents into ghosts you can watch, talk to and approve in game.",
    keywords: [
      "Haunted Crew",
      "Kiroween hackathon",
      "Kiro",
      "Minecraft mod",
      "AI agents visualization",
      "Fabric mod",
    ],
    previewImage: "/static/images/mems/mem_20/1.webp",
    images: [
      "/static/images/mems/mem_20/1.webp",
      "/static/images/mems/mem_20/2.webp",
      "/static/images/mems/mem_20/3.webp",
      "/static/images/mems/mem_20/4.webp",
      "/static/images/mems/mem_20/5.webp",
      "/static/images/mems/mem_20/6.webp",
      "/static/images/mems/mem_20/7.webp",
    ],
    imagePosition: "object-center",
    featured: [
      { label: "Haunted Crew Website", url: "https://haunted-crew.pages.dev" },
      { label: "Source Code on GitHub", url: "https://github.com/YUST777/haunted-crew" },
      { label: "Devpost Submission", url: "https://devpost.com/software/haunted-crew" },
      { label: "Demo Video", url: "https://youtu.be/azKBCWLgLLo" },
      {
        label: "Original LinkedIn Post",
        url: "https://www.linkedin.com/feed/update/urn:li:activity:7535725486497378304/",
      },
    ],
    content: `Imagine playing Minecraft while a ghost floats towards you, asking you to approve the code it just wrote. That is what I built for the **Kiroween** hackathon. 🎃

Kiroween is Halloween themed and has 4 tracks. I joined **Frankenstein**, where you take technologies that have nothing to do with each other and make them work together. Every hackathon has its agenda, and here you had to build with **Kiro**, their IDE.

**The problem**

AI agents are a black box right now. You send a task, a lot of text runs through the terminal, and you pray that it worked. With 15 of them running, you no longer know who is doing what.

So I thought: why isn't a **game** the visualization? I settled on Minecraft.

**The mod**

In [Haunted Crew](https://haunted-crew.pages.dev) you send tasks to your agents and watch them work in front of you. Press **K** to talk to any ghost. When one needs you, it comes to you, and you approve or reject from inside the game.

A big screen shows the code as it is being written. There are workflows for features, bug fixes and research, and before any merge you see the diff and approve it. Your friends can join the server too, watch, and share the workflow with you.

One of those workflows even made the video in my original post. :)

**How it works**

The mod is **Java and Fabric**, with a **Node** bridge that connects it to the **Kiro CLI**. Every ghost is a real agent, and no other CLI runs in the mod.

It took me about a week: two days for the mod, two for the landing page and two for the video. The results aren't out yet, but I learned a lot. The code is [open source](https://github.com/YUST777/haunted-crew).`,
  },
  {
    id: "19",
    slug: "how-i-built-bataa-mobile-app-from-scratch",
    title: "How I Built the Bataa Mobile App from Scratch",
    seoTitle: "How I Built the Bataa Mobile App in a Week | yust.dev",
    date: "Nov 16, 2026",
    iso: "2026-11-16",
    category: "Software Engineering",
    summary:
      "My first complete app and brand, built in a week: a Duolingo for programmers, full of ducks. The mascot, the game loop, the AI chat, the backend and how I made the design without starting in Figma.",
    seoDescription:
      "How I built the Bataa mobile app in a week: a Rive duck mascot, a merge-and-feed game loop, AI chat with the Vercel AI SDK, and a Supabase backend.",
    keywords: [
      "bataa.app",
      "build a mobile app",
      "Duolingo for programmers",
      "Rive mascot",
      "Supabase",
      "Vercel AI SDK",
      "game loop design",
    ],
    previewImage: "/static/images/mems/mem_19/1.webp",
    images: [
      "/static/images/mems/mem_19/1.webp",
      "/static/images/mems/mem_19/2.webp",
      "/static/images/mems/mem_19/3.webp",
      "/static/images/mems/mem_19/4.webp",
    ],
    imagePosition: "object-center",
    featured: [
      { label: "bataa.app", url: "https://bataa.app" },
      { label: "Try It in Your Browser", url: "https://bataa.app/play/" },
      {
        label: "Original LinkedIn Post",
        url: "https://www.linkedin.com/feed/update/urn:li:activity:7527888571127726080/",
      },
    ],
    content: `I finally made a complete app, and here is how I did it from zero. In one week I built my first full app plus its brand. And because I love ducks, the whole project is ducks. 🦆

**1. The idea**

Duolingo, but for programmers. You open the app for 5 minutes, learn something small, and leave.

**2. The mascot**

A mascot makes people more attached to an app and its brand. I picked a duck, drew the first design, turned it into vectors and rigged it in **Rive**. Then I chose the main colors: latte tones.

**3. The home page**

It teaches you the web basics first. If you don't understand something, you ask the AI inside the lesson. Every day has one goal: one lesson, only 5 minutes, and a quick review of what you learned.

**4. The game loop**

An app needs a game loop, so people have many reasons to come back. Here, learning earns you an egg that hatches a level 1 duck. Two ducks of the same level merge into a level 2 duck. Ducks make money, and the money buys bread to feed them. So it is Tamagotchi plus merge.

The pond changes with the real time of day: morning, sunset and night. There are also **12 achievement badges** that spin in 3D.

**5. The AI chat**

I used the **Vercel AI SDK UI**, which made this much easier than building it from zero. The AI won't pay for itself, so there is a paywall: Free, Pro and Max plans, each with a daily message limit. Payment itself wasn't connected yet when I wrote this.

**6. The backend**

**Supabase** with Google login, so your progress, ducks and chats are saved to your account and come back on any phone. The AI runs on the server, so the API key is never inside the app, and the daily limit is counted on the server too.

**And the design?**

I had Claude write a prompt that imagines how the app looks, then gave it to ChatGPT's image generator. If I liked the picture, I turned it into SVG with Quiver and put it in place, instead of designing everything from zero in Figma.

Ten days later, Bataa won [1st place at GENOVATE 2026](https://yust.dev/blog/winning-1st-place-genovate-2026-bataa). You can try the app in your browser at [bataa.app/play](https://bataa.app/play/).`,
  },
  {
    id: "18",
    slug: "host-your-project-for-free-until-it-earns",
    title: "I Paid for a Server Too Early. Host for Free First",
    seoTitle: "Host Your Project for Free Until It Earns Money | yust.dev",
    date: "Nov 15, 2026",
    iso: "2026-11-15",
    category: "Software Engineering",
    previewImage: "/static/images/og/blog/host-your-project-for-free-until-it-earns-art.jpg",
    summary:
      "I paid about $8 a month for a server that icpchue.com didn't need yet. Here is the path I would take now: free hosting for the MVP, free cloud servers for testing, and a paid VPS once the project earns.",
    seoDescription:
      "A beginner's hosting path: Vercel or Cloudflare Pages for your MVP, Oracle, AWS or Azure free tiers for real servers, then a Hetzner or OVH VPS once you earn.",
    keywords: [
      "free hosting for projects",
      "Cloudflare Pages",
      "Oracle Cloud Always Free",
      "AWS free credits",
      "OVH VPS",
      "MVP hosting",
      "Upstash Redis",
    ],
    featured: [
      { label: "ICPCHUE.com", url: "https://icpchue.com" },
      {
        label: "Original LinkedIn Post",
        url: "https://www.linkedin.com/feed/update/urn:li:activity:7527874051906641920/",
      },
    ],
    content: `Last year I hosted [icpchue.com](https://icpchue.com) on a server I rented from OVH. I paid around **$8 every month**, because I thought there was no other way to run all my services, like Redis and the judge.

A year later, I am writing this for anyone who is just starting: you can run your project for free from day one, and only pay once it starts to earn. Here it is, stage by stage.

**🟢 Stage 1: you are still building the idea**

Your project is an MVP, a frontend or a light API, and only you and your friends are testing it. Don't pay anything here. Use **Vercel**, or better, **Cloudflare Pages**. Don't be scared of Cloudflare, it is very easy. Both deploy automatically with every push.

Need Redis? There is **Upstash**. Need emails? There is **Brevo**. At this stage you collect free services.

**🟡 Stage 2: you need a real server**

Now you need Docker, or something that is always running, like the judge in my case. Or you simply use up your Vercel quota too fast. You still don't have to pay.

Try **Oracle Cloud** first. Their Always Free plan gives you an ARM server with no time limit. They cut it down in 2026 to 2 cores and 12 GB of RAM, but that is still very good. The downside is that your sign-up will often be rejected.

If that doesn't work, go to **AWS**. They give you up to $200 in free credit, and an EC2 instance is a normal VPS that you SSH into and run Docker on. The free plan ends after 6 months or when the credit runs out, whichever comes first. **Azure** also gives you $200, but only for 30 days.

That is enough time to test your project with real users.

**🔵 Stage 3: the project earns money**

You have users who depend on you, so now it is worth paying for a stable VPS from somewhere like **Hetzner** or **OVH**. I liked OVH: the prices are fair for Docker and microservices, and it handles a lot of users. You can manage it over SSH or with Coolify.

**A bonus for reading this far**

If you want your AI agents to keep working on a project after you close your laptop, some services now give them a server of their own, like instabox.sh.

My mistake was starting at stage 3. I paid about **$90** for a project that was still in stages 1 and 2. 😅

Free plans change often, so check the current limits before you choose. These were right in November 2026.`,
  },
  {
    id: "17",
    slug: "winning-1st-place-genovate-2026-bataa",
    title: "Winning 1st Place at GENOVATE 2026 with bataa.app",
    seoTitle: "GENOVATE 2026 Hackathon: 1st Place with bataa.app | yust.dev",
    date: "Nov 26, 2026",
    iso: "2026-11-26",
    category: "Hackathons",
    summary:
      "We won 1st place (46,000 EGP) in the EdTech track at the GENOVATE 2026 Hackathon with bataa.app — a dual-platform AI hands-on learning ecosystem with a 3D desktop duck mentor and a gamified mobile coding app.",
    seoDescription:
      "How we won 1st place and 46,000 EGP in the EdTech track at the GENOVATE 2026 Hackathon with bataa.app, a hands-on learning app with a duck tutor.",
    keywords: [
      "bataa.app",
      "GENOVATE 2026",
      "Creativa Hub Alexandria",
      "ITIDA TIEC",
      "EdTech hackathon",
      "gamified coding app",
      "Horus University",
    ],
    previewImage: "/static/images/mems/mem_17/1.webp",
    images: [
      "/static/images/mems/mem_17/1.webp",
      "/static/images/mems/mem_17/2.webp",
      "/static/images/mems/mem_17/3.webp",
      "/static/images/mems/mem_17/4.webp",
      "/static/images/mems/mem_17/5.webp",
    ],
    featured: [
      { label: "bataa.app Platform", url: "https://bataa.app" },
      { label: "Try Interactive Web App", url: "https://bataa.app/play/" },
      {
        label: "Creativa Hub Alexandria Official Post",
        url: "https://www.facebook.com/share/p/1CoxGxgAWK/",
      },
      {
        label: "Horus University Official Post",
        url: "https://www.facebook.com/share/p/1MZXHNEZVp/",
      },
      { label: "Mobile App Behind-the-Scenes", url: "https://lnkd.in/p/exe8SJun" },
      { label: "Horus University", url: "https://horus.edu.eg" },
    ],
    content: `Alhamdulillah, we finally took home **1st place** — and yes, with a duck. 🥇

We won **1st place (46,000 EGP)** in the **EdTech track** at the **GENOVATE 2026 Hackathon**, organized by **Creativa Hub Alexandria (ITIDA | TIEC)**, with our project [bataa.app](https://bataa.app).

**What is bataa.app?**

Bataa is a dual-platform hands-on learning ecosystem made of a Desktop Application and a Mobile Application:

**1. The Desktop App (3D On-Screen AI Mentor)**

Picture a freelancer opening Blender for the first time, staring at a screen full of buttons with no idea where to click. Bataa watches the screen alongside them, circles the exact next button, and explains why in two lines. If they get stuck, the duck takes over the cursor, performs the step in front of them, and replays it until it clicks — while also teaching artistic judgment like lighting and color choices, saving every milestone as a card. It supports Blender, Godot, Unity, and Premiere so a 30-day course can be completed in days by actually building.

**2. The Mobile App (Duolingo for Coders — Gamified)**

Built for 5-minute sessions anywhere without needing a laptop, starting with Web Development. Learners build real HTML and CSS, see live previews instantly, test themselves, and ask the in-app **Bataa AI Tutor** whenever they hit a wall. Retention is driven by two systems:
• **Duck Pond:** Finishing lessons hatches ducks you feed and merge to evolve into higher tiers.
• **12 Interactive 3D Badges:** Collectible, spin-able 3D medals for lessons, XP milestones, and streaks you can share on social media.

You can try the full interactive mobile experience live in your browser at [bataa.app/play](https://bataa.app/play/).

**My Role & The Month Leading Up to Demo Day**

This month was completely different from a 48-hour sprint — weeks of sessions, mentoring, and continuous product iterations to arrive at Demo Day with a real working product rather than slides.

Alongside building the **Mobile App** (React, TypeScript, Capacitor, Supabase, Rive, Three.js) and the **Landing Page** at [bataa.app](https://bataa.app), the hardest part for me was honestly the **Brand Identity** — I redesigned the duck and color palette around four times until the final look clicked. Hearing our name called for 1st place made every late night worth it.

**Team & Gratitude**

I built Bataa with [Abdelrahman Mohsen](https://www.linkedin.com/in/abdelrahmanmohsen147/) (Desktop Application, Pitching & Marketing) and [Mostafa Kamal](https://www.linkedin.com/in/mostafa-kamal-681961230/) (Assistant in Mobile & Web App).

Huge thanks to **Creativa Hub Alexandria** (especially Yara Ahmed Kassem and the entire organizing team), the judging panel (**Doaa Salama**, **Belal Yahia**, and **Ahmed Ezzat**), our mentors (**Islam Omran**, **Rama Ghith**, **Basma Mohamed AbdelAziz**, and **Walaa Fathy**), all partners and sponsors (**ITIDA | TIEC**, **Manus AI**, **The VentureX**, **EdVentures**, and **GoWondaa Technology**), and the Faculty of Artificial Intelligence & Cybersecurity Department at [Horus University](https://horus.edu.eg) and **Dr. Ali E. Takieldeen**.`,
  },
  {
    id: "16",
    slug: "icpchue-45-new-achievements-update",
    title: "ICPCHUE.com Update: 45 New Achievements",
    seoTitle: "ICPCHUE.com Update: 45 New Achievements | yust.dev",
    date: "Oct 30, 2026",
    iso: "2026-10-30",
    category: "Community & ICPC",
    summary:
      "A new ICPCHUE.com release adds 45 achievements to the Horus University competitive programming platform, a year after the last big update.",
    seoDescription:
      "ICPCHUE.com ships 45 new achievements for Horus University's ICPC HUE community platform after a year without a major update.",
    keywords: [
      "ICPCHUE",
      "ICPC HUE",
      "achievements",
      "gamification",
      "Horus University",
      "competitive programming platform",
    ],
    previewImage: "/static/images/mems/mem_16/1.webp",
    previewVideo: "/videos/achievements-45.webm",
    featured: [{ label: "ICPCHUE.com", url: "https://icpchue.com" }],
    content: `New update for [ICPCHUE.com](https://icpchue.com): I added **45 new achievements** to the platform. 🏅

I had wanted to refresh the site for about a year, but honestly I saw little interest in it. This year is different. The people in **ICPC HUE** are genuinely excited, and that energy is what pushed me to build the achievements system out properly.

Achievements are part of what makes the platform feel like a game rather than just a problem archive, alongside the leaderboard and rewards. They give members a reason to keep solving and something to chase beyond the next problem.

The rest of my work lives at [yust.dev](https://yust.dev).`,
  },
  {
    id: "15",
    slug: "icpc-hue-orientation-day-season-2027",
    title: "ICPC HUE Orientation Day: One Year of Our Community",
    seoTitle: "ICPC HUE Orientation Day and Season 2027 | yust.dev",
    date: "Oct 26, 2026",
    iso: "2026-10-26",
    category: "Community & ICPC",
    summary:
      "After a week of preparation we ran the ICPC HUE Orientation Day, the one-year anniversary of Horus University's competitive programming community, and kicked off Season 2027.",
    seoDescription:
      "ICPC HUE held its Orientation Day at Horus University on the community's first anniversary, opening Season 2027 to a hall full of new students.",
    keywords: [
      "ICPC HUE",
      "Orientation Day",
      "Horus University",
      "competitive programming community",
      "Season 2027",
      "Faculty of AI",
    ],
    previewImage: "/static/images/mems/mem_15/1.webp",
    images: [
      "/static/images/mems/mem_15/1.webp",
      "/static/images/mems/mem_15/2.webp",
      "/static/images/mems/mem_15/3.webp",
      "/static/images/mems/mem_15/4.webp",
      "/static/images/mems/mem_15/5.webp",
      "/static/images/mems/mem_15/6.webp",
      "/static/images/mems/mem_15/7.webp",
      "/static/images/mems/mem_15/8.webp",
    ],
    featured: [{ label: "ICPC HUE Platform", url: "https://icpchue.com" }],
    content: `Alhamdulillah, after a week of preparation we pulled off the **ICPC HUE Orientation Day**. 🥹

It also marks the **anniversary of our community**. We started exactly a year ago, and we're now continuing into **Season 2027**.

Last year ICPC HUE was just a small idea. Today the hall was full of students who want to start the path, and that is the biggest achievement we could ask for.

**Thank you**

Special thanks to **Prof. Hossam El-Din Moustafa**, Dean of the Faculty of AI, **Dr. Shahenda Serhan**, Vice Dean, **Dr. Basma Mostafa** and **Dr. Yasser Elawady** for their support and attendance.

Thanks as well to **Eng. Fatma Magdy**, **Eng. Raafat M. Elmenayar** and **Eng. Sara Lotfy** for all their effort with us throughout the season.

And thank you to the whole board, who worked incredibly hard, and to everyone who showed up. The day wouldn't have worked without you.

Read how the community started in [the founding story](/blog/founding-icpc-hue-problem-solving-community).`,
  },
  {
    id: "14",
    slug: "iti-ai-track-completed-three-certificates",
    title: "Finishing the ITI AI Track: 200+ Hours and 3 Certificates",
    seoTitle: "ITI AI Track Completed: 200 Hours, 3 Certificates | yust.dev",
    date: "Oct 19, 2026",
    iso: "2026-10-19",
    category: "Certifications",
    summary:
      "I completed the Information Technology Institute (ITI) AI track with more than 200 training hours and three certificates, including NVIDIA's Building RAG Agents with LLMs.",
    seoDescription:
      "Completed the ITI AI track: 200+ training hours, ITI Level 1 and Level 2 certificates, and NVIDIA's Building RAG Agents with LLMs.",
    keywords: [
      "ITI",
      "Information Technology Institute",
      "AI track",
      "machine learning",
      "RAG",
      "NVIDIA certification",
    ],
    previewImage: "/static/images/mems/mem_14/1.webp",
    imagePosition: "object-[50%_20%]",
    images: [
      "/static/images/mems/mem_14/1.webp",
      "/static/images/mems/mem_14/2.webp",
      "/static/images/mems/mem_14/3.webp",
      "/static/images/mems/mem_14/4.webp",
      "/static/images/mems/mem_14/5.webp",
    ],
    featured: [{ label: "SpaceWorth", url: "https://spaceworth.site" }],
    content: `I finished the **AI track at ITI**, alhamdulillah, with more than **200 training hours**. :)

I received three certificates:

• **ITI Level 1:** AI and Machine Learning Foundations
• **ITI Level 2:** Applied AI Development: Computer Vision, NLP, LLMs, and RAG Applications
• **NVIDIA:** Building RAG Agents with LLMs

My Level 1 final project was [SpaceWorth](https://spaceworth.site), a house price predictor. More on the NVIDIA course is in [its own write-up](/blog/nvidia-building-rag-agents-certification).`,
  },
  {
    id: "13",
    slug: "winning-3rd-place-green-loop-respark",
    title: "Winning 3rd Place at the Green Loop Competition with ReSpark",
    seoTitle: "Green Loop Competition: 3rd Place with ReSpark | yust.dev",
    date: "Sep 10, 2026",
    iso: "2026-09-10",
    category: "Hackathons",
    summary:
      "How our project ReSpark won 3rd place in Horus University's Green Loop waste recycling competition, tackling both college hardware e-waste and AI data center energy consumption.",
    seoDescription:
      "ReSpark won 3rd place at Horus University's Green Loop recycling competition, tackling hardware e-waste and AI data-center energy use.",
    keywords: [
      "ReSpark",
      "Green Loop Competition",
      "electronic waste recycling",
      "e-waste marketplace",
      "green AI",
      "Horus University",
      "AI data center energy",
    ],
    previewImage: "/static/images/mems/mem_13/1.webp",
    images: [
      "/static/images/mems/mem_13/1.webp",
      "/static/images/mems/mem_13/2.webp",
      "/static/images/mems/mem_13/3.webp",
      "/static/images/mems/mem_13/4.webp",
      "/static/images/mems/mem_13/5.webp",
    ],
    featured: [
      {
        label: "Original LinkedIn Post",
        url: "https://www.linkedin.com/posts/yousefmsm1_%D9%83%D8%B3%D8%A8%D9%86%D8%A7-%D9%85%D8%B1%D9%83%D8%B2-%D8%AA%D8%A7%D9%84%D8%AA-%D9%81%D9%8A-%D9%85%D8%B3%D8%A7%D8%A8%D9%82%D8%A9-green-loop-%D9%81%D9%8A-%D8%AC%D8%A7%D9%85%D8%B9%D8%A9-ugcPost-7503416845966888960-WPR4/",
      },
      { label: "Shortlink", url: "https://lnkd.in/p/e7Bd-trh" },
      { label: "ReSpark Platform", url: "https://respark.tech" },
      { label: "Horus University", url: "https://horus.edu.eg" },
    ],
    content: `We secured **3rd place** in the **Green Loop** competition at [Horus University](https://horus.edu.eg)! 🥉

For those unfamiliar, **Green Loop** is a specialized sustainability and waste-recycling competition. This was the internal university qualifying stage at Horus, where the top three winning teams earned the privilege of representing Horus University at the national finals across all of Egypt.

Our project is called **ReSpark** ([ReSpark.tech](https://respark.tech))—a unified web platform and application engineered to combat electronic waste through two fundamental pillars:

**1. Physical E-Waste (Hardware Recycling Marketplace)**

Think about all the embedded systems, Arduino shields, robotics kits, and hardware components students build for university coursework—only to leave them sitting in a drawer collecting dust after the semester ends. Instead of letting viable electronics end up in landfills, **ReSpark** provides a specialized student marketplace where you can disassemble previous projects, list microcontrollers, sensors, and components, and sell them affordably to other students who need them. It saves incoming students money while putting cash back into the creators' pockets.

**2. Virtual E-Waste (Green AI Infrastructure)**

State-of-the-art AI models and LLMs operate inside massive data centers that consume enormous amounts of electrical grid energy and millions of gallons of water for server cooling. Virtual e-waste and computational strain are rapidly becoming one of tech's biggest climate challenges. **ReSpark** introduces concrete architectural and software optimization strategies designed to streamline prompt payloads, cache semantic responses, and reduce unnecessary compute strain on models. By optimizing workload execution, we significantly reduce data center power draw and drop your overall AI API operating expenses.

**Team & Community**

I competed alongside my brilliant teammates [Abdelrahman Mohsen](https://www.linkedin.com/in/abdelrahmanmohsen147/) and [Mostafa Kamal](https://www.linkedin.com/in/mostafa-kamal-681961230/)—absolute professionalism and dedication throughout the sprint. A special thank you to **Eng. Fatma Magdy** for her constant guidance and support with our team.

My primary role was engineering the full landing page at [ReSpark.tech](https://respark.tech) and architecting the complete visual identity from scratch—from the project mascot to the flyers, presentation slide decks, and conference banners.

Next stop: the nationwide Egypt finals! See you there :)`,
  },
  {
    id: "12",
    slug: "level-2-retrospective-hackathons-projects-community",
    title:
      "Goodbye Sophomore Year: A Year of Shipping Products, Winning Hackathons, and Building Community",
    seoTitle: "Sophomore Year Retrospective: Hackathons & Code | yust.dev",
    date: "Aug 30, 2026",
    iso: "2026-08-30",
    category: "Software Engineering",
    summary:
      "Bidding farewell to Level 2 and entering Level 3: a complete retrospective of 3 national hackathon wins, founding ICPC HUE, training 300+ students, and shipping production apps.",
    seoDescription:
      "A Level 2 retrospective covering 3 national hackathon wins, founding ICPC HUE, training 300+ students, and shipping production apps.",
    keywords: [
      "software engineering student portfolio",
      "Egypt hackathon wins",
      "ICPC HUE",
      "competitive programming community",
      "AI security projects",
      "full-stack development",
      "Horus University",
    ],
    previewImage: "/static/images/mems/mem_12/1.webp",
    images: [
      "/static/images/mems/mem_12/1.webp",
      "/static/images/mems/mem_12/2.webp",
      "/static/images/mems/mem_12/3.webp",
      "/static/images/mems/mem_12/4.webp",
      "/static/images/mems/mem_12/5.webp",
    ],
    featured: [
      {
        label: "Original LinkedIn Post",
        url: "https://www.linkedin.com/posts/yousefmsm1_%D8%A8%D9%85%D8%A7-%D8%A5%D9%86%D9%86%D8%A7-%D8%AE%D9%84%D8%A7%D8%B5-%D8%A8%D9%86%D9%88%D8%AF%D8%B9-%D9%84%D9%8A%D9%81%D9%84-2-%D9%88%D8%AF%D8%A7%D8%AE%D9%84%D9%8A%D9%86-%D8%B1%D8%B3%D9%85%D9%8A-ugcPost-7499489407649931264-hDfT/",
      },
      { label: "Shortlink", url: "https://lnkd.in/p/eEVCVfR9" },
      { label: "Portfolio Overview: yust.dev", url: "https://yust.dev" },
      { label: "ICPC HUE Community", url: "https://icpchue.com" },
    ],
    content: `As we officially bid farewell to Level 2 (sophomore year) and step into Level 3 in Cybersecurity & AI at [Horus University](https://horus.edu.eg)... let me take you through what a full year of locking myself in a "cave" looked like: non-stop experiments, intense hackathon pressure, shipped products, and hard-earned certifications.

**1. Activities & Community Leadership**

• **Founding ICPC HUE:** At the start of the year, I co-founded Horus University's first competitive programming community, **ICPC HUE**. We built the training curriculum from scratch, coached hundreds of students, and qualified **8 teams** for the Egyptian Collegiate Programming Contest (ECPC) qualifications.

• **Hosting DCC Contest:** We brought competitive programming to our campus by hosting the **DCC programming contest** at the Faculty of AI under the organization of [ACPC Club Damietta University](https://www.linkedin.com/company/acpc-du/), welcoming 36+ teams from 5 universities.

• **Tech Creator on LinkedIn:** A whole year of documenting engineering builds, open-source architectures, and project breakdowns—crossing **+170,000 impressions** on LinkedIn!

**2. Hackathons (3x National Wins) 🏆**

We took home 3 national podium finishes across Egypt:

• 🥉 **3rd Place** at the Sustainable Innovation National Summit in Tanta (competing as Level 1 freshmen against 20+ universities nationwide!) with **Zero Threat**.

• 🥈 **2nd Place** at the **Google Developers Group (GDG Delta)** Hackathon out of 600+ developers and 122 teams with **SAST.TECH**.

• 🥉 **3rd Place** at the **LUXSAI AI Hackathon** in Luxor (after an unforgettable 17-hour train ride 💀) with **SAST.TECH**.

• Competed in the official **ECPC 2026 Contestant** qualifications.

*(I wasn't alone in these wins—I built alongside [Abdelrahman Mohsen](https://www.linkedin.com/in/abdelrahmanmohsen147/) in all of them, and [Khaled Suleiman](https://www.linkedin.com/in/khaled-slueiman/) at GDG Delta).*

**Embracing Failure as Part of the Equation:**

Not everything was a win. We applied to the Kafr El-Sheikh and Damietta hackathons and were rejected without feedback. I also participated in international global hackathons like BuildAnything, Reddit, Band.ai, and Sui—and didn't win, largely because I tried to carry everything as a solo builder. Those setbacks taught me more about team balance and product scope than any easy win ever could.

**3. Training & Professional Certifications 🎓**

• **Information Technology Institute (ITI):** Completed Level 1 in Machine Learning & AI Engineering (mastering Pandas, mathematics, applied ML, and building [SpaceWorth.site](https://spaceworth.site)), and currently progressing through Level 2.

• **NVIDIA DLI Certificate of Competency:** *Building RAG Agents with LLMs* (vector databases, stateful memory agents, and microservice architectures).

• **Academic Honors:** Received the **Faculty of Artificial Intelligence Excellence Honor 3 times** from Horus University.

• **SaaS Strategy Training:** Completed hands-on marketing, personal branding, and SaaS product strategy at **AZ Tech Solutions** with Eng. Akram Zeyada.

**4. Shipped Products & Code 💻**

• [Verdict.run](https://verdict.run): My first comprehensive full-stack product. A Codeforces mirror that transforms classic problem pages into a modern LeetCode IDE with automated server-side submissions via Playwright and Scrapling; drove 120k+ impressions on its launch post.

• [icpchue.com](https://icpchue.com): Complete community learning platform featuring a library of recorded sessions, 650 curated problems, real-time leaderboard, and gamification badges (30k+ impressions).

• [sast.tech](https://sast.tech): Autonomous AI security agent designed for the 'Vibe Coding' era—scanning web applications and auto-fixing vulnerabilities in real time.

• [swrmz.tech](https://swrmz.tech): Want to sleep peacefully knowing your site is protected from DDoS? Automated Cloudflare Captcha orchestration that shields your endpoints while you sleep.

• [hellishgolf.xyz](https://hellishgolf.xyz): Daily Reddit browser mini-app golf game built with Vite and open-source 2D assets.

• [zerothreat.xyz](https://zerothreat.xyz): AI-powered antivirus featuring a native Windows WPF client and browser extension.

• [dcchub.xyz](https://dcchub.xyz): Comic-inspired contest platform designed outside my comfort zone.

• [spaceworth.site](https://spaceworth.site): ITI AI final project—real estate price regression model (90% accuracy) with interactive CAD drawing canvas and Gemini Vision parsing.

• Other shipped experiments: \`acolite.xyz\`, \`hexless.xyz\`, \`sketchz.xyz\`, and \`yousefdev.xyz\`.

All of these achievements are tied together in my portfolio at [yust.dev](https://yust.dev), backed by over **650+ GitHub commits** across the entire year.

A heartfelt thank you to all the professors and mentors who supported me through this journey: Dr. Hossam El-Din Moustafa, Dr. Basma Mostafa, Dr. Eman Raslan, Eng. Fatma Magdy, and Eng. Akram Zeyada.

Here's to an even bigger Level 3! 🚀`,
  },
  {
    id: "11",
    slug: "founding-icpc-hue-problem-solving-community",
    title: "No ICPC at Our College? Fine, We'll Build It Ourselves: The Story of ICPC HUE",
    seoTitle: "Founding ICPC HUE: From Zero to 8 ECPC Teams | yust.dev",
    date: "Aug 22, 2026",
    iso: "2026-08-22",
    category: "Community & ICPC",
    summary:
      "How an empty campus sparked Horus University's first competitive programming community from scratch, trained 300+ students, qualified 8 teams for ECPC, and inspired Verdict.run.",
    seoDescription:
      "How Horus University's first competitive programming community trained 300+ students, qualified 8 ECPC teams, and inspired Verdict.run.",
    keywords: [
      "ICPC HUE",
      "Horus University competitive programming",
      "ECPC qualification",
      "competitive programming community",
      "Verdict.run",
      "algorithm training",
      "Egypt programming contests",
    ],
    previewImage: "/static/images/mems/mem_11/1.webp",
    images: [
      "/static/images/mems/mem_11/1.webp",
      "/static/images/mems/mem_11/2.webp",
      "/static/images/mems/mem_11/3.webp",
      "/static/images/mems/mem_11/4.webp",
      "/static/images/mems/mem_11/5.webp",
    ],
    featured: [
      {
        label: "Original LinkedIn Post",
        url: "https://www.linkedin.com/posts/yousefmsm1_%D9%85%D9%81%D9%8A%D8%B4-icpc-%D9%81%D9%8A-%D9%83%D9%84%D9%8A%D8%AA%D9%86%D8%A7-%D8%AE%D9%84%D8%A7%D8%B5-%D9%87%D9%86%D8%B9%D9%85%D9%84%D9%87%D8%A7-%D8%A5%D8%AD%D9%86%D8%A7-%D9%85%D9%86-ugcPost-7496505059137130496-s-eU/",
      },
      { label: "Shortlink", url: "https://lnkd.in/p/e--z9__C" },
      { label: "ICPC HUE Official Platform", url: "https://icpchue.com" },
      { label: "Verdict.run IDE", url: "https://verdict.run" },
    ],
    content: `*"No ICPC in our college? Fine, we'll build it ourselves."*

Eight months ago, that single sentence marked the beginning of a journey where we built an entire university engineering community from the ground up—and sparked a software tool that reached **120,000 impressions in just 24 hours**.

**The Spark: An Empty Canvas**

The story began at the Faculty of Artificial Intelligence at [Horus University](https://horus.edu.eg), which was newly established in 2024. We were the inaugural first batch. There were zero student clubs, zero technical societies, and nobody knew where to turn. At the start of sophomore year, my colleague **Khaled** introduced me to competitive programming and the **ICPC**—explaining how algorithmic mastery is the direct gateway to software roles at top tier companies like Noon and FAANG, where technical interviews revolve around data structures and problem solving.

I asked myself a simple question: *Why don't we have this at Horus?*

Right then and there, **ICPC HUE** was born.

**Assembling the Founding Crew**

We pitched the vision to our faculty leaders—Dean **Prof. Dr. Hossam El-Din Moustafa**, **Dr. Basma Mostafa**, **Dr. Yasser Elawady**, **Eng. Fatma Magdy**, **Eng. Raafat M. Elmenayar**, and **Eng. Sara Lotfy**. Their immediate enthusiasm and institutional backing gave us the green light. Despite the early hurdles of finding instructors and curriculum resources, within a month we had assembled our core leadership team:

• **Ahmed Waleed:** Primary Instructor & Curriculum Architect.
• **Abdelrahman Mohsen:** Fundraiser & Operations Manager.
• **Yousef Mohammed Salah (Me):** Web Lead, Platform Developer, Media & Event Logistics.
• **Omar Hisham Mohamed Elshayal** & **Ebrahim Matar:** Co-Instructors.
• **Khaled Suleiman, Noha Kamal, Abdullah Shata, Mahmoud Elkholany:** Monitors and Academic Support.

**Five Months in the Trenches: Training 300+ Students**

Over 5 intense months, our single mission was spreading technical awareness and coaching students from zero. Our lead instructor, **Eng. Ahmed Waleed**, personally volunteered over **30 hours of foundational lectures** from scratch, complemented by daily problem-solving coaching in community chats.

To make problem solving intuitive and modern, I built and launched [icpchue.com](https://icpchue.com). The platform hosted **650 curated problems** ordered progressively from beginner to advanced (based on the renowned Assiut University training sheets), a complete archive of recorded lectures, live contest leaderboards, gamified achievements, and seasonal prizes.

We organized orientation days, online practice contests, offline collegiate scrimmages, and hosted the **DCC contest** on our campus in partnership with **ACPC Club Damietta University**.

Special thanks to the leaders of **ACPC DU** who supported us along the way: *Asem Gado, Belal Elbably, Omar Badr, Anas Al-Horigy, Hossam Hassan, and Abdo Sleem.*

**The Payoff: 8 Teams Qualified for ECPC**

When registration closed, we had registered **8 official teams from our Faculty of AI** for the Egyptian Collegiate Programming Contest (ECPC) qualifications—**6 of which were Level 1 freshmen** in their first year of programming!

**How ICPC Transformed My Engineering Career**

On a personal level, immersing myself in competitive programming dramatically leveled up my system design and algorithmic execution. That directly fueled our hackathon performances: **2nd Place** out of 600 participants at the **GDG Delta Hackathon**, and **3rd Place** at the **LUXSAI Hackathon** in Luxor.

Furthermore, when I noticed students hesitating to practice on Codeforces due to its dated 2000s interface, I engineered [Verdict.run](https://verdict.run)—a tool that allows you to change \`codeforces.com\` to \`codeforces.verdict.run\` in your URL bar and instantly renders the problem in a clean LeetCode IDE with headless server-side submissions via Playwright. When I posted the demo on LinkedIn, it exploded to **120,000 views within 24 hours**.

While my personal team didn't qualify for ECPC this season, what we built along the way—3 hackathon wins, production platforms, and lifelong brothers in engineering—was the real victory.`,
  },
  {
    id: "10",
    slug: "nvidia-building-rag-agents-certification",
    title: "Certified by NVIDIA: What I Learned Building Production RAG Agents with LLMs",
    seoTitle: "NVIDIA DLI: Building Production RAG Agents | yust.dev",
    date: "Aug 18, 2026",
    iso: "2026-08-18",
    category: "AI & Security",
    summary:
      "Key takeaways from earning the NVIDIA DLI Certificate of Competency in Building RAG Agents with LLMs: from vector search and stateful agents to LLM-as-a-Judge evaluation.",
    seoDescription:
      "Key lessons from NVIDIA DLI's RAG Agents with LLMs certificate: vector search, stateful agents, and LLM-as-a-Judge evaluation.",
    keywords: [
      "NVIDIA DLI certificate",
      "building RAG agents with LLMs",
      "retrieval augmented generation",
      "FAISS vector search",
      "LangChain agents",
      "LLM evaluation",
      "AI microservices",
    ],
    previewImage: "/static/images/mems/mem_10/1.webp",
    images: [
      "/static/images/mems/mem_10/1.webp",
      "/static/images/mems/mem_10/2.webp",
      "/static/images/mems/mem_10/3.webp",
      "/static/images/mems/mem_10/4.webp",
      "/static/images/mems/mem_10/5.webp",
    ],
    featured: [
      {
        label: "Original LinkedIn Post",
        url: "https://www.linkedin.com/posts/yousefmsm1_%D8%A7%D8%AE%D8%AF%D8%AA-%D8%B4%D9%87%D8%A7%D8%AF%D8%A9-%D9%85%D9%86-%D9%86%D9%8A%D9%81%D9%8A%D8%AF%D9%8A%D8%A7-building-rag-agents-ugcPost-7495168713294475264-18wt/",
      },
      { label: "Shortlink", url: "https://lnkd.in/p/eYrMWkdR" },
      {
        label: "Official NVIDIA Certificate Verification",
        url: "https://learn.nvidia.com/certificates?id=-FSgrCQAQuqN-DL-AaysPg",
      },
      { label: "All Certificates on yust.dev", url: "https://yust.dev/certificates" },
    ],
    content: `I recently earned the **NVIDIA Deep Learning Institute (DLI) Certificate of Competency** in **Building RAG Agents with LLMs**! 🎓

First, I want to express my deep gratitude to **Dr. Eman Raslan** for enabling this opportunity and mentoring us through the intensive program. Here is a breakdown of the core architectural lessons and practical takeaways I took away from the course:

**1. Enterprise Microservices over Monoliths**

Enterprise AI is not about dumping 3,000 lines of Python code into a single monolithic script. Real production systems decouple concerns into independently scalable microservices orchestrated via **Docker**: one service handles document ingestion and vectorization, another executes similarity search, a third hosts the agent loop, and another serves the user interface.

**2. Modern Serving Frameworks & Tooling**

I worked hands-on with enterprise AI platforms:
• **NVIDIA NIM / API Endpoints:** Accelerating LLM inference with optimized TensorRT-LLM runtimes.
• **AWS Infrastructure:** Cloud computing patterns for model serving.
• **Gradio:** Rapidly prototyping interactive frontend interfaces with minimal boilerplate.
• **LangServe:** Seamlessly deploying LangChain chains and agents as production-ready **REST APIs**.

**3. The Core Optimization Triangle: Cost, Latency, & Quality**

Every AI project balances three constraints: **Cost**, **Speed (Latency)**, and **Quality**. This trade-off is why **Retrieval-Augmented Generation (RAG)** has become the industry standard.

Instead of retraining or fine-tuning massive models from scratch to understand new data—which alters model weights, risks catastrophic forgetting, and costs a fortune—RAG dynamically injects relevant context from an external database at query time without ever modifying the base model itself.

**4. Vector Embeddings & Similarity Search with FAISS**

To feed unstructured data to the LLM accurately:
• Documents are split into semantic **Chunks** with defined token overlaps.
• High-dimensional **Embedding Models** convert text into mathematical vector spaces.
• **FAISS (Facebook AI Similarity Search)** indexes and retrieves nearest-neighbor vector chunks in sub-millisecond speeds.

**5. Constructing Stateful, Tool-Using Agents**

A static prompt-response chain is not an agent. We learned to build **Stateful Agents** equipped with conversational memory that:
• Retain dialog context across multiple turns.
• Intelligently extract parameters from user intent.
• Autonomously invoke external APIs and SQL databases via function calling without getting stuck in execution loops.

**6. Automated Evaluation via LLM-as-a-Judge**

The ultimate benchmark of production AI: **Evaluation**. Using the **LLM-as-a-Judge** methodology, an independent evaluator LLM grades retrieval quality, checks for groundedness, and verifies whether the synthesized answers are 100% factual according to the retrieved documents—systematically hunting down hallucinations.

It was an exceptional hands-on experience that directly shaped my approach to architecting AI agents and security tools.

- **Verify Certificate:** [NVIDIA Verification Page](https://learn.nvidia.com/certificates?id=-FSgrCQAQuqN-DL-AaysPg)
- **All Certificates:** [yust.dev/certificates](https://yust.dev/certificates)`,
  },
  {
    id: "9",
    slug: "designing-dcc-hub-comic-programming-contest-website",
    title: "Building DCC Hub: A Comic-Style Contest Journey",
    seoTitle: "Building DCC Hub: A Comic Contest Website | yust.dev",
    date: "Aug 9, 2026",
    iso: "2026-08-09",
    category: "Software Engineering",
    summary:
      "How I turned a brand kit and comic concept into a clear contest journey for 36+ teams from five Egyptian programming communities.",
    seoDescription:
      "A case study of DCC Hub, the comic-style contest website built for 36+ teams from five Egyptian programming communities at Horus University.",
    keywords: [
      "DCC Hub",
      "programming contest website",
      "comic-style web design",
      "Horus University",
      "competitive programming events",
      "React web design",
    ],
    content: `Three days ago, [ICPCHue Community](https://eg.linkedin.com/in/icpchue) hosted the **DCC programming contest** at the Faculty of Artificial Intelligence, Horus University. The contest was organized by [ACPC Club Damietta University](https://www.linkedin.com/company/acpc-du/), bringing competitive programmers together for a full day of problem solving.

More than **36 teams from five communities** took part: [ICPC MNU Community](https://www.linkedin.com/company/icpc-mnu-community/), [ICPCHue Community](https://eg.linkedin.com/in/icpchue), [ICPC Delta Community](https://www.linkedin.com/company/ducpc-delta-community/), [ACPC NDETI Community](https://eg.linkedin.com/company/acpc-ndeti-community), and [ACPC Club Damietta University](https://www.linkedin.com/company/acpc-du/).

My role was to build the contest website, [DCC Hub](http://dcchub.xyz). This was the first time I deliberately stepped outside my design safe zone and tried to make something genuinely creative. At the beginning, all I had was the brand kit—the colors, typeface, logo, and one central direction: **comic books**.

**DCC Hub** was more than a visual landing page: it gave teams one place to understand the contest format, register, follow the qualification path, and find the event information they needed. I treated the project as a small information architecture exercise, using the comic panels to make a multi-stage programming contest feel approachable to first-time participants.

The challenge was not simply to make the interface look like a comic. I wanted every panel and section to help visitors understand what to do next. A strong visual theme is useless if people cannot follow the experience, so the site had to feel expressive without turning into decoration or generic AI-generated noise.

I designed the journey as a clear sequence: contestants first submit their registration details, then move into the online qualification stage, and finally reach the offline contest. The comic language gave that sequence personality, while the information architecture kept each step readable and immediate.

That balance became the main lesson from the project: **creativity works best when it strengthens clarity**. The brand gave the site its voice, but structure made it useful. Building both together pushed me beyond the familiar portfolio-style layouts I had used before.

The event itself was a great day with the communities, organizers, and contestants. The gallery above includes all eleven photos from the original post, from the opening presentation and contest rooms to the teams and organizers who made the day happen.

You can also view the [original LinkedIn post](https://www.linkedin.com/posts/yousefmsm1_%D9%85%D9%86-3-%D8%A3%D9%8A%D8%A7%D9%85-%D9%83%D9%88%D9%85%D9%8A%D9%88%D9%86%D8%AA%D9%8A-icpchue-community-%D8%A7%D8%B3%D8%AA%D8%B6%D8%A7%D9%81-ugcPost-7492088643826778112-OWTg/) for the original Arabic story.`,
    previewImage: "/static/images/mems/mem_9/2.webp",
    images: [
      "/static/images/mems/mem_9/2.webp",
      "/static/images/mems/mem_9/1.webp",
      "/static/images/mems/mem_9/3.webp",
      "/static/images/mems/mem_9/4.webp",
      "/static/images/mems/mem_9/5.webp",
      "/static/images/mems/mem_9/6.webp",
      "/static/images/mems/mem_9/7.webp",
      "/static/images/mems/mem_9/8.webp",
      "/static/images/mems/mem_9/9.webp",
      "/static/images/mems/mem_9/10.webp",
      "/static/images/mems/mem_9/11.webp",
    ],
    featured: [
      {
        label: "Original LinkedIn Post",
        url: "https://www.linkedin.com/posts/yousefmsm1_%D9%85%D9%86-3-%D8%A3%D9%8A%D8%A7%D9%85-%D9%83%D9%88%D9%85%D9%8A%D9%88%D9%86%D8%AA%D9%8A-icpchue-community-%D8%A7%D8%B3%D8%AA%D8%B6%D8%A7%D9%81-ugcPost-7492088643826778112-OWTg/",
      },
      { label: "DCC Hub Contest Website", url: "http://dcchub.xyz" },
      { label: "ICPCHue Community", url: "https://eg.linkedin.com/in/icpchue" },
      {
        label: "ACPC Club Damietta University",
        url: "https://www.linkedin.com/company/acpc-du/",
      },
    ],
  },
  {
    id: "7",
    slug: "reddit-games-with-a-hook-hackathon-hellish-golf",
    title: "I Entered Reddit's Hackathon... and Built a Golf Game for Some Reason!",
    seoTitle: "Building Hellish Golf for Reddit Hackathon | yust.dev",
    date: "Aug 8, 2026",
    iso: "2026-08-08",
    category: "Hackathons",
    summary:
      "My takeaways from participating in Reddit's 'Games with a Hook' Devpost hackathon, building Hellish Golf as a daily browser mini-app without traditional game engines.",
    seoDescription:
      "Takeaways from Reddit's Games with a Hook hackathon, where I built Hellish Golf as a daily browser mini-app without a game engine.",
    keywords: [
      "Hellish Golf",
      "Reddit Games with a Hook",
      "browser game development",
      "Vite React game",
      "daily retention loop",
      "Devpost hackathon",
      "mini-app design",
    ],
    content: `I recently entered Reddit's **"Games with a Hook"** hackathon on Devpost, and... I ended up building a daily golf game!

In this post, I want to share some of the core insights and technical takeaways I gained from participating in this sprint.

### What Was the Hackathon About?

The core challenge was to build a **mini-app** formatted as an interactive game. To put it simply: remember *FarmVille* back on Facebook? That's the literal definition of a social mini-app.

Reddit's main objective for this hackathon was boosting daily active user retention. Unlike Telegram's play-to-earn monetization model, Reddit actually pays out monetization rewards directly to developers if your game succeeds. They are actively looking for addictive mini-games that give users a reason to open Reddit specifically to play every single day—not just scroll past two posts and leave. That daily retention hook was my primary focus.

### The Development Journey & Game Mechanics

When I discovered the hackathon on Devpost, I decided to build a **daily challenge game** inspired by Wordle's daily retention loop. I drew conceptual inspiration from *Kinda Hard Golf* and hit the ground running:

**Hellish Golf** is a lightweight browser game built around one repeatable action: return each day, solve a short course, and compare your result with the community. That constraint made the retention problem concrete and kept the product small enough to finish during a hackathon sprint.

- **No Heavy Game Engines:** I deliberately chose not to use traditional engines like Unity or Godot since I didn't have extensive experience with them. Instead, I relied strictly on a lightweight **Vite + React** stack for both the frontend and backend logic.
- **Open-Source Assets:** For textures and visual elements, I leveraged open-source 2D asset packs from [itch.io](https://itch.io).

### The Outcome & Key Lessons

I completed the game on schedule and submitted the project on time. Unfortunately, I didn't take home a winning prize this round. However, it was an incredible learning experience in designing social mini-app loops and rapid game development. Plus, there are several more achievements dropping later this month that I'll be sharing soon! :)

### Check Out the Project & Code

- **Play the Game:** [hellishgolf.xyz](https://hellishgolf.xyz)
- **Devpost Submission:** [Devpost Software Entry](https://devpost.com/software/hellishgolf)
- **Reddit Winner Gallery:** [Devpost Project Gallery](https://redditgameswithahook.devpost.com/project-gallery)
- **Open-Source Code:** [GitHub Repository](https://github.com/YUST777/hellishgolf)`,
    previewImage: "/static/images/posters/hellishgolf.webp",
    previewVideo: "/videos/hellishgolf.webm",
    images: ["/static/images/posters/hellishgolf.webp"],
    featured: [
      {
        label: "Live Game: hellishgolf.xyz",
        url: "https://hellishgolf.xyz",
      },
      {
        label: "Devpost Submission Page",
        url: "https://devpost.com/software/hellishgolf",
      },
      {
        label: "Reddit Hackathon Winner Gallery",
        url: "https://redditgameswithahook.devpost.com/project-gallery",
      },
      {
        label: "GitHub Open-Source Code",
        url: "https://github.com/YUST777/hellishgolf",
      },
    ],
  },
  {
    id: "6",
    slug: "winning-3-hackathons-first-two-years",
    title: "How I Won 3 Hackathons in My First Two Years of College",
    seoTitle: "How I Won 3 Hackathons in Two Years of College | yust.dev",
    date: "Jul 23, 2026",
    iso: "2026-07-23",
    modifiedIso: "2026-07-23",
    modifiedDate: "Jul 23, 2026",
    category: "Hackathons",
    imagePosition: "object-top",
    summary:
      "Lessons, late nights, and project building: how we won 3 national hackathons in our first two years of university.",
    seoDescription:
      "The practical lessons behind three national hackathon podium finishes in Egypt, from competitive programming and teamwork to shipping under pressure.",
    keywords: [
      "winning hackathons in Egypt",
      "national hackathon strategy",
      "GDG Delta Hackathon",
      "LUXSAI AI Hackathon",
      "Sustainable Innovation Summit",
      "hackathon teamwork",
    ],
    content: `How did I win 3 national hackathons in my first two years of college?

First, blessings and grace. Second: locking yourself in a cave for 3 months to build non-stop.

In reality, it's the result of compounding knowledge built project after project. For example, when building [Verdict.run](https://verdict.run), I was literally just learning how to handle authentication cookies. Competitive problem solving with the [ICPC HUE Community](https://icpchue.xyz) was another major foundation.

The journey started when my teammate [Abdelrahman Mohsen](https://www.linkedin.com/in/abdelrahmanmohsen147/) and I competed in the summer of our freshman year, securing 3rd place nationwide at the Sustainable Innovation National Summit in Tanta.

Across those competitions, our process stayed consistent: identify a problem with a clear user, build the smallest convincing demo, test the risky technical path early, and use the final hours for reliability and storytelling. The projects were different, but the same loop—research, prototype, validate, and present—made each following hackathon faster and more focused.

We kept pushing and won 2 more national hackathons in our sophomore year:
- **2nd Place** at the Google Developers Group (GDG Delta) Hackathon (February 18, 2026).
- **3rd Place** at the LUXSAI AI Hackathon (March 29, 2026).`,
    featured: [
      {
        label: "Original LinkedIn Post",
        url: "https://www.linkedin.com/posts/yousefmsm1_%D8%A5%D8%B2%D8%A7%D9%8A-%D9%83%D8%B3%D8%A8%D8%AA-3-%D9%87%D8%A7%D9%83%D8%A7%D8%AB%D9%88%D9%86-%D9%81%D9%8A-%D8%A3%D9%88%D9%84-%D8%B3%D9%86%D8%AA%D9%8A%D9%86-%D9%84%D9%8A%D8%A7-%D9%81%D9%8A-%D8%A7%D9%84%D9%83%D9%84%D9%8A%D8%A9-ugcPost-7480286652070932481-C5X2/?utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAF4UUF8BkaOftBX4nvK7AWZaXUY_x4FtmsU",
      },
    ],
    images: [
      "/static/images/mems/mem_6/1.webp",
      "/static/images/mems/mem_6/2.webp",
      "/static/images/mems/mem_6/3.webp",
    ],
  },
  {
    id: "1",
    slug: "horus-technology-forum-sast-tech",
    title: "A day at Horus Technology Forum",
    seoTitle: "Horus Technology Forum: Building Sast.tech | yust.dev",
    date: "Apr 23, 2026",
    iso: "2026-04-23",
    modifiedIso: "2026-07-23",
    modifiedDate: "Jul 23, 2026",
    category: "AI & Security",
    summary:
      "How I returned to the Horus Technology Forum to demonstrate Sast.tech, an AI security agent that tests and patches web vulnerabilities.",
    seoDescription:
      "At Horus Technology Forum, I demonstrated Sast.tech, an AI-powered pentesting agent that finds, tests, and helps patch web application vulnerabilities.",
    keywords: [
      "Sast.tech",
      "AI pentesting agent",
      "web application security",
      "Horus Technology Forum",
      "Playwright security testing",
      "AI vulnerability remediation",
    ],
    content: `Today I was at the Technology Forum event at [Horus University](https://horus.edu.eg). This forum holds a very special place in my heart because it reminds me of my beginnings—it was the first place I ever showcased a project during my first semester.

Returning a year later feels like a major milestone. This time, we came back to present our latest project, [Sast.tech](https://sast.tech), which recently secured 2nd place at **GDG Delta** and 3rd place at **LuxsAI**, alongside my colleague [Abdelrahman Mohsen](https://www.linkedin.com/in/abdelrahmanmohsen147/).

For those who missed the updates, [Sast.tech](https://sast.tech) is an automated security ecosystem built for the 'Vibe Coding' era. While AI has made writing code incredibly fast, security remains a slow, manual bottleneck. We built an IDE-integrated Pentesting AI Agent that bridges this gap. You provide your [GitHub](https://github.com) repository and site link, and the agent uses [Playwright](https://playwright.dev) to navigate your app, identify vulnerabilities, and test them in real-time.

The forum demo focused on the complete developer workflow: connect a repository, point the agent at a running web app, reproduce a finding in a real browser, and return an understandable remediation path. That makes Sast.tech relevant to developers using AI code-generation tools as well as security teams reviewing fast-moving prototypes.

It doesn't just hand you a report; it uses AI to automatically patch the vulnerabilities and provides detailed tips so developers can learn from the process.`,
    featured: [
      {
        label: "Damietta Governorate Official Coverage",
        url: "https://www.facebook.com/photo/?fbid=1389210596566173",
      },
      {
        label: "Horus University Official Feature",
        url: "https://www.facebook.com/photo/?fbid=1348813887351864",
      },
      {
        label: "Horus Engineering Faculty Feature",
        url: "https://www.facebook.com/photo/?fbid=1348813887351864",
      },
    ],
    images: [
      "/static/images/mems/mem_1/3.webp",
      "/static/images/mems/mem_1/1.webp",
      "/static/images/mems/mem_1/2.webp",
    ],
  },
  {
    id: "4",
    slug: "saas-marketing-strategy-az-tech-solutions",
    title: "Marketing Strategy at AZ Tech Solutions",
    seoTitle: "SaaS Marketing Lessons from AZ Tech Solutions | yust.dev",
    date: "Apr 20, 2026",
    iso: "2026-04-20",
    modifiedIso: "2026-07-23",
    modifiedDate: "Jul 23, 2026",
    category: "SaaS & Marketing",
    summary:
      "Practical SaaS marketing lessons from AZ Tech Solutions on awareness, trust, audience filtering, and converting interest into a win-win offer.",
    seoDescription:
      "Practical SaaS marketing lessons from AZ Tech Solutions in Egypt: building awareness, earning trust, filtering an audience, and creating a clear offer.",
    keywords: [
      "SaaS marketing strategy",
      "AZ Tech Solutions",
      "personal branding for developers",
      "audience segmentation",
      "startup product marketing",
      "Egypt software startups",
    ],
    content: `Today I was at **AZ Tech Solutions** in Mansoura with my colleagues [Abdelrahman Mohsen](https://www.linkedin.com/in/abdelrahmanmohsen147/) and [Khaled Suleiman](https://www.linkedin.com/in/khaled-slueiman/). We were there for marketing training—learning how to sell your SaaS and generate profit—as a result of our 2nd place win at the **GDG Delta** hackathon.

I learned many powerful concepts, but the one that stuck with me most was what I call **"The Filter"** (Al-Musaffa). The idea is simple: to sell your product, you start with an audience representing 100% of the market. Most of them don't know who you are. Your job is to build awareness and your **Personal Brand** so they trust you. After this phase, that 100% is 'filtered' down to roughly 60% who are actually interested and ready for your offer, leading to a true **Win-Win Situation**.

For an early-stage SaaS product, this means turning a broad message into a specific promise: name the audience, show the problem in their language, demonstrate the product, and make the next step obvious. The lesson applies directly to developer tools, where technical quality only matters after the right users understand the value.

Special thanks to [Eng. Akram Zeyada](https://www.linkedin.com/in/akram-zeyada-2468a0a8/) for his amazing hospitality and detailed explanation 🤍.`,
    featured: [
      { label: "AZ Tech Solutions Feature", url: "https://www.facebook.com/share/p/1CpVHq5DsR/" },
    ],
    images: ["/static/images/mems/mem_4/1.webp", "/static/images/mems/mem_4/2.webp"],
  },
  {
    id: "3",
    slug: "luxsai-hackathon-third-place-sast-tech",
    title: "Winning 3rd Place in LuxsAI",
    seoTitle: "LuxsAI Hackathon: Third Place with Sast.tech | yust.dev",
    date: "Mar 29, 2026",
    iso: "2026-03-29",
    modifiedIso: "2026-07-23",
    modifiedDate: "Jul 23, 2026",
    category: "Hackathons",
    summary:
      "The 850 km journey from Damietta to Luxor, how Sast.tech evolved into a desktop security IDE, and what earned third place at LuxsAI.",
    seoDescription:
      "How Sast.tech evolved into an AI security IDE during an 850 km journey from Damietta to Luxor and earned 3rd place at the LUXSAI AI Hackathon.",
    keywords: [
      "LUXSAI AI Hackathon",
      "Sast.tech",
      "AI security IDE",
      "automated pentesting",
      "Damietta to Luxor hackathon",
      "desktop developer security tools",
    ],
    content: `I traveled 17 hours from Damietta to Luxor and came back with 3rd place :).

Yeah, me and [Abdelrahman Mohsen](https://www.linkedin.com/in/abdelrahmanmohsen147/) went to **LUXSAI** in Luxor—about 850 km away 💀—and thankfully, we secured 3rd place in the AI Hackathon category.

The project was [SAST.TECH](https://sast.tech). After we developed the standalone \`.EXE\` version, it became clear: code is being written faster than ever, but security is still lagging behind. That's why we built **SAST.TECH**.

The LuxsAI build combined a desktop-style coding experience with automated security checks. We focused on making the security loop visible: scan a project, reproduce a vulnerability against the running application, explain the risk, and suggest a fix a developer can apply immediately.

Note: You can code normally in \`SAST_AI\` and monitor security in \`SAST_SEC\` within the same application; it's a fully functional IDE. The application is now available on the website for free; you can try the beta version for 24 hours only.`,
    featured: [
      {
        label: "Ministry of Higher Education Coverage (2:53)",
        url: "https://www.facebook.com/reel/1254422980142263",
      },
      { label: "Luxor University Coverage", url: "https://www.facebook.com/share/v/1Ht4qPyxje/" },
      {
        label: "International Luxor University Feature",
        url: "https://www.facebook.com/share/v/1CTtFDqLih/",
      },
    ],
    images: [
      "/static/images/mems/mem_3/1.webp",
      "/static/images/mems/mem_3/2.webp",
      "/static/images/mems/mem_3/3.webp",
      "/static/images/mems/mem_3/4.webp",
    ],
  },
  {
    id: "2",
    slug: "gdg-delta-hackathon-second-place-sast-tech",
    title: "Winning 2nd Place in GDG Delta",
    seoTitle: "GDG Delta Hackathon: Sast.tech Wins Second | yust.dev",
    date: "Feb 18, 2026",
    iso: "2026-02-18",
    modifiedIso: "2026-07-23",
    modifiedDate: "Jul 23, 2026",
    category: "Hackathons",
    previewImage: "/static/images/mems/mem_2/gdg-preview.webp",
    imagePosition: "object-cover",
    summary:
      "Inside the 49-hour build that took Sast.tech to second place at the GDG Delta hackathon, from the security problem to the final demo.",
    seoDescription:
      "Inside the 49-hour GDG Delta hackathon build where Sast.tech earned 2nd place with browser-based pentesting, Playwright automation, and AI remediation.",
    keywords: [
      "GDG Delta Hackathon",
      "Sast.tech",
      "AI security agent",
      "Playwright automation",
      "automated penetration testing",
      "49-hour hackathon",
    ],
    content: `Don't sleep until you hold the win in your hand. This was me at 1 AM, after staying awake for 49 hours straight in the service area 😂.

We were at the **Google Developers Group - GDG Delta** hackathon. Alongside my colleagues [Khaled Suleiman](https://www.linkedin.com/in/khaled-slueiman/) and [Abdelrahman Mohsen](https://www.linkedin.com/in/abdelrahmanmohsen147/), we set out to build something that solves a real problem for the modern developer.

We built an application for the 'Vibe Coding' era. In a world where AI allows code to be written at lightning speed, security often falls behind, remaining slow and manual. Our solution was a **Pentesting AI Agent**.

The 49-hour sprint was also a practical test of product scope. We prioritized one complete path—from GitHub repository to browser-based verification and actionable remediation—instead of presenting disconnected security features. That focus made the final demo easy for judges and developers to evaluate.

The process is simple: you provide your [GitHub](https://github.com) code and the website link. The agent reads the code, identifies vulnerabilities, and then uses [Playwright](https://playwright.dev) to control the browser and actively test for security gaps. It doesn't just hand you a report; it uses the AI Agent to solve the problems and gives you actionable tips so you can learn exactly what it did and why.`,
    featured: [
      {
        label: "GDG Delta Official Post",
        url: "https://www.facebook.com/GDG.Deltaa/posts/pfbid02cSKX9NGK19BzK6pumnBZ5wyFXptmtFriEANJggNuLpLchy89vo5e6T9RvEbT8Bxgl?rdid=plWF1Fsul8qIZwuk#",
      },
      {
        label: "Horus AI Faculty Official Feature",
        url: "https://www.facebook.com/permalink.php?story_fbid=pfbid02MHnGTZJKbKM87kJq164L5PvXWKjGjKtDXgzfUonSYVbZjDu2sR96HjcWxvKDUFml&id=61564405377149&mibextid=wwXIfr&rdid=Jksjhsc4GVV9Gsde#",
      },
    ],
    images: [
      "/static/images/mems/mem_2/2.webp",
      "/static/images/mems/mem_2/1.webp",
      "/static/images/mems/mem_2/3.webp",
      "/static/images/mems/mem_2/4.webp",
    ],
  },
  {
    id: "5",
    slug: "zero-threat-egypt-innovation-summit",
    title: "Winning 3rd Place at the Sustainable Innovation National Summit",
    seoTitle: "Zero Threat Wins Third at Egypt Innovation Summit | yust.dev",
    date: "Aug 28, 2025",
    iso: "2025-08-28",
    modifiedIso: "2026-07-23",
    modifiedDate: "Jul 23, 2026",
    category: "Hackathons",
    previewImage: "/static/images/mems/mem_5/summit-preview.webp",
    imagePosition: "object-cover",
    summary:
      "From Level 1 to the Top 3 — Zero Threat, our cybersecurity ecosystem, beat senior teams at Tanta National Summit.",
    seoDescription:
      "How Zero Threat, an AI-powered antivirus and web security ecosystem, won 3rd place at Egypt's Sustainable Innovation National Summit in Tanta.",
    keywords: [
      "Zero Threat antivirus",
      "Sustainable Innovation National Summit",
      "Tanta University hackathon",
      "AI cybersecurity project",
      "YARA malware detection",
      "Egypt student hackathon",
    ],
    content: `🎉 From Level 1 to the Top 3! 🎉

Proud to share that our project [Zero Threat](https://zerothreat.yousefdev.xyz/)—a cybersecurity website & AI-powered desktop app—won **3rd place** at the First **Sustainable Innovation National Summit** in **Tanta**, among 20 universities nationwide. 🚀

What makes this win special? Our team are all **Level 1 students**… competing (and winning!) against Level 4 & Level 5 engineers. 💪 Passion and teamwork beat seniority every time.

**Zero Threat** was designed as a layered security product rather than a single antivirus screen: a web dashboard for analysis, a browser extension for safer downloads, and a Windows client for local protection. The project gave me an early foundation in malware analysis, endpoint tooling, and explaining security findings to non-specialist users.

This was the project that started everything for me. Built end-to-end with my colleague [Abdelrahman Mohsen](https://www.linkedin.com/in/abdelrahmanmohsen147/), [Zero Threat](https://zerothreat.yousefdev.xyz/) combines an AI-powered web platform, a browser extension for safe-download checks, and a Windows agent using the **YARA protocol** to deliver a 90% malware detection rate across our test suite—outperforming several traditional signature-based antivirus solutions.

Standing on that stage, surrounded by senior engineers from 20+ universities, taught me the lesson that has guided every project since: **the bar isn't your year, it's the work.**`,
    featured: [
      {
        label: "Horus University Official Post",
        url: "https://www.facebook.com/hue.eg/posts/pfbid0y73xcQuLyVuA5DroyFuMLtT51GDCifxroNXo7JJkXPtrqhcGJ6szkB3ugaSqPqr6l",
      },
      {
        label: "Tanta University Official Post",
        url: "https://www.facebook.com/TantaUniversity.Official/posts/pfbid0RAC9wx52FyNeyUoS1maGC8PpuNxqhn5FaEwqJzcu7CB6onWBGcreFTrRX1wajZCsl",
      },
      {
        label: "Tanta University Award Ceremony Reel",
        url: "https://www.facebook.com/reel/710000655405770",
      },
      {
        label: "Faculty of AI – Horus University Feature",
        url: "https://www.facebook.com/share/p/1Cv4vQp4KZ/",
      },
    ],
    images: [
      "/static/images/mems/mem_5/2.webp",
      "/static/images/mems/mem_5/1.webp",
      "/static/images/mems/mem_5/3.webp",
      "/static/images/mems/mem_5/4.webp",
      "/static/images/mems/mem_5/5.webp",
      "/static/images/mems/mem_5/6.webp",
      "/static/images/mems/mem_5/7.webp",
      "/static/images/mems/mem_5/8.webp",
      "/static/images/mems/mem_5/9.webp",
    ],
  },
];
