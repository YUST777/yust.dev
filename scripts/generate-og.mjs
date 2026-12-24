// Link thumbnails (og:image) for every page. Each section has its own look, made from what
// is behind the link: projects are browser windows, posts are photo prints, hacks a podium,
// certificates a fan of papers.
// Run `pnpm og:generate` after adding a post, project or win, and commit the images. It needs
// Node 22.18+ (it imports the site's .ts files) and ImageMagick (`convert`), so not in the build.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { deflateSync, crc32 } from "node:zlib";
import { join } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import satori from "satori";
import { BAYER, SCENES, TONES, buildTones } from "../src/components/sky-scenes.ts";
import { ANIM, tuftSvg } from "../src/components/tuft.ts";
import { CUP, METALS } from "../src/components/trophy.ts";
import { archiveProjectsData, projectsData } from "../src/components/projects/ProjectsData.ts";
import { posts } from "../src/data/blog.ts";

const ROOT = join(import.meta.dirname, "..");
const OUT = join(ROOT, "public/static/images/og");
const WIDTH = 1200;
const HEIGHT = 630;
const PIXEL = 5;
const WAVING = ANIM.wave[8];

const font = (name) =>
  readFileSync(join(ROOT, `node_modules/geist/dist/fonts/geist-sans/Geist-${name}.ttf`));
const fonts = [
  { name: "Geist", data: font("Regular"), weight: 400 },
  { name: "Geist", data: font("SemiBold"), weight: 600 },
];

const svgUri = (svg) => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

function pngUri(width, height, pixels) {
  const chunk = (type, data) => {
    const body = Buffer.concat([Buffer.from(type), data]);
    const length = Buffer.alloc(4);
    const sum = Buffer.alloc(4);
    length.writeUInt32BE(data.length);
    sum.writeUInt32BE(crc32(body));
    return Buffer.concat([length, body, sum]);
  };
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header.set([8, 6], 8);
  const rows = [];
  for (let y = 0; y < height; y++) {
    rows.push(Buffer.from([0]), Buffer.from(pixels.buffer, y * width * 4, width * 4));
  }
  const png = Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", header),
    chunk("IDAT", deflateSync(Buffer.concat(rows))),
    chunk("IEND", Buffer.alloc(0)),
  ]);
  return `data:image/png;base64,${png.toString("base64")}`;
}

/** Same drawing as SkyBanner, at the size of a link card. */
function sceneUri(sceneIndex, paletteIndex) {
  const { scene, palettes } = SCENES[sceneIndex % SCENES.length];
  const tones = buildTones(palettes[paletteIndex % palettes.length]);
  const columns = WIDTH / PIXEL;
  const rows = HEIGHT / PIXEL;
  // Scaled up here, because the renderer would blur it
  const pixels = new Uint32Array(WIDTH * HEIGHT);
  for (let row = 0; row < rows; row++) {
    // Gone before the title starts
    const fade = Math.min(1, Math.max(0, (0.66 - row / rows) / 0.24));
    for (let column = 0; column < columns; column++) {
      const light = Math.min(1, scene(column * 4, row * 4, columns * 4, 12));
      const tone = Math.floor(light * fade * (TONES - 1) + BAYER[((row & 7) << 3) + (column & 7)]);
      const start = row * PIXEL * WIDTH + column * PIXEL;
      pixels.fill(tones[Math.min(TONES - 1, tone)], start, start + PIXEL);
    }
    const line = row * PIXEL * WIDTH;
    for (let copy = 1; copy < PIXEL; copy++) {
      pixels.copyWithin(line + copy * WIDTH, line, line + WIDTH);
    }
  }
  return pngUri(WIDTH, HEIGHT, pixels);
}

function trophyUri(rank) {
  const rects = CUP.flatMap((line, y) =>
    [...line].map((mark, x) =>
      mark === "."
        ? ""
        : `<rect x="${x}" y="${y}" width="1" height="1" fill="${METALS[rank][mark]}"/>`,
    ),
  );
  return svgUri(
    `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 12 12" shape-rendering="crispEdges">${rects.join("")}</svg>`,
  );
}

const box = (style, ...children) => ({
  type: "div",
  props: { style: { display: "flex", ...style }, children },
});
const image = (src, width, height, style) => ({
  type: "img",
  props: { src, width, height, style },
});

/** A picture as a JPEG the renderer can read, no larger than `size` on its long side. */
function photo(path, size = 900) {
  const file =
    path.startsWith("/static") || path.startsWith("/certi") ? join(ROOT, "public", path) : path;
  const data = execFileSync(
    "convert",
    [file, "-resize", `${size}x${size}>`, "-quality", "90", "jpg:-"],
    {
      maxBuffer: 1 << 26,
    },
  );
  const [width, height] = execFileSync("identify", ["-format", "%w %h", "jpg:-"], { input: data })
    .toString()
    .split(" ")
    .map(Number);
  return { src: `data:image/jpeg;base64,${data.toString("base64")}`, ratio: width / height };
}

const place = (left, top, ...children) => box({ position: "absolute", left, top }, ...children);
const duck = (left, bottomAt, size = 168) =>
  // The pose has 8% of empty room under its feet
  place(left, bottomAt - size * 0.945, image(svgUri(tuftSvg(WAVING)), size, size));

function windowFrame({ src }, width, height, rotate = 0) {
  const dot = () => box({ width: 11, height: 11, borderRadius: 6, background: "#5a5a5a" });
  return box(
    {
      flexDirection: "column",
      width,
      borderRadius: 14,
      overflow: "hidden",
      border: "2px solid #4a4a4a",
      background: "#2b2b2b",
      transform: `rotate(${rotate}deg)`,
    },
    box({ height: 34, alignItems: "center", gap: 8, paddingLeft: 14 }, dot(), dot(), dot()),
    image(src, width, height, { objectFit: "cover", objectPosition: "top" }),
  );
}

function print(picture, width, rotate = 0, children = []) {
  return box(
    {
      position: "relative",
      padding: "12px 12px 40px",
      background: "#f4f1ea",
      transform: `rotate(${rotate}deg)`,
    },
    image(picture.src, width, Math.round(width / picture.ratio)),
    ...children,
  );
}

function paper(picture, height, rotate) {
  return box(
    {
      padding: 8,
      background: "#ffffff",
      border: "2px solid #c9a24a",
      transform: `rotate(${rotate}deg)`,
    },
    image(picture.src, Math.round(height * picture.ratio), height),
  );
}

/** Title at the bottom left over the scene; `art` is what shows the page's content. */
async function render(
  file,
  { label, title, line, scene, palette = 0, art = [], textWidth = 450, titleSize },
) {
  const longest = Math.max(...title.split(" ").map((word) => word.length));
  const fit = Math.floor(textWidth / (longest * 0.6));
  const wanted = title.length > 60 ? 42 : title.length > 40 ? 48 : title.length > 22 ? 56 : 76;
  await save(
    file,
    box(
      { width: WIDTH, height: HEIGHT, position: "relative", fontFamily: "Geist", color: "#fff" },
      image(sceneUri(scene, palette), WIDTH, HEIGHT, { position: "absolute", left: 0, top: 0 }),
      ...art,
      place(
        56,
        46,
        box(
          {
            fontSize: 26,
            fontWeight: 600,
            padding: "8px 18px",
            borderRadius: 24,
            background: "#1a1a1a",
          },
          label,
        ),
      ),
      box(
        { position: "absolute", left: 56, bottom: 52, width: textWidth, flexDirection: "column" },
        box(
          {
            fontSize: titleSize ?? Math.min(fit, wanted),
            fontWeight: 600,
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
          },
          title,
        ),
        box({ marginTop: 18, fontSize: 27, lineHeight: 1.35, color: "#b0b0b0" }, line),
      ),
    ),
  );
}

async function save(file, card) {
  const svg = await satori(card, { width: WIDTH, height: HEIGHT, fonts });
  const png = new Resvg(svg).render().asPng();
  execFileSync("convert", ["png:-", "-quality", "86", join(OUT, `${file}.jpg`)], { input: png });
}

mkdirSync(join(OUT, "blog"), { recursive: true });
mkdirSync(join(OUT, "projects"), { recursive: true });

const SCENE_NAMES = [
  "clouds",
  "moon",
  "mountains",
  "sea",
  "rain",
  "aurora",
  "pyramids",
  "city",
  "planet",
  "pines",
  "nile",
  "volcano",
  "lighthouse",
];
const at = (name) => SCENE_NAMES.indexOf(name);

const projects = [...projectsData, ...archiveProjectsData].filter((project) => project.slug);
const screen = (slug) => {
  const better = join(ROOT, `scripts/og-shots/${slug}.jpg`);
  return photo(existsSync(better) ? better : projects.find((p) => p.slug === slug).poster, 1100);
};
const certificate = (name) => photo(`/certi/${name}.webp`);
const postPhoto = (post) => photo(post.previewImage ?? post.images[0]);
const storyOf = (slug) => postPhoto(posts.find((post) => post.slug === slug));

const wins = [
  ...readFileSync(join(ROOT, "src/routes/_main/hacks.tsx"), "utf8").matchAll(
    /rank: "(.+?)"[\s\S]*?event: "(.+?) ·/g,
  ),
].map(([, rank, event]) => ({ rank, event }));

function podium() {
  const step = (left, top, metal, { rank, event }) =>
    place(
      left,
      top,
      box(
        {
          width: 206,
          height: HEIGHT - top,
          background: "#262626",
          borderTop: `10px solid ${metal}`,
          flexDirection: "column",
          alignItems: "center",
          paddingTop: 20,
        },
        image(trophyUri(rank), 96, 96),
        box({ marginTop: 14, fontSize: 40, fontWeight: 600 }, rank.split(" ")[0]),
        box(
          {
            marginTop: 4,
            width: 190,
            fontSize: 22,
            color: "#b0b0b0",
            justifyContent: "center",
            textAlign: "center",
          },
          event.replace(/ (AI )?Hackathon/, ""),
        ),
      ),
    );
  const [first, second, third] = wins;
  return [
    step(536, 330, "#cfd6de", second),
    step(748, 236, "#ffd21f", first),
    step(960, 392, "#dd8a45", third),
    duck(757, 238, 188),
  ];
}

const pages = {
  home: {
    label: "yust.dev",
    title: "Yousef Mohammed Salah",
    line: "Full-stack developer, AI and cybersecurity",
    scene: at("mountains"),
    palette: 1,
    textWidth: 760,
    titleSize: 62,
    art: [duck(856, 622, 300)],
  },
  projects: {
    label: "Projects",
    title: "Things I built",
    line: `${projects.length} apps, games and security tools`,
    scene: at("city"),
    palette: 1,
    art: [
      place(790, 40, windowFrame(screen("rinse"), 400, 225, 4)),
      place(520, 120, windowFrame(screen("swrmz"), 400, 225, -4)),
      place(760, 330, windowFrame(screen("bataa"), 430, 242, 2)),
    ],
  },
  hacks: {
    label: "Hackathons",
    title: `${wins.length} hackathon podiums`,
    line: "And more entries waiting for results",
    scene: at("moon"),
    palette: 1,
    art: podium(),
  },
  certificates: {
    label: "Certificates",
    title: "Proof on paper",
    line: "NVIDIA, ITI, ICPC and hackathon wins",
    scene: at("aurora"),
    art: [
      place(500, 120, paper(certificate("luxsai-ai-hackathon-winner"), 270, -9)),
      place(780, 110, paper(certificate("nvidia-rag-agents-llms"), 290, 8)),
      place(620, 236, paper(certificate("genovate-2026-creativa"), 310, -1)),
    ],
  },
  blog: {
    label: "Blog",
    title: "Stories behind the work",
    line: "Hackathons, projects and ICPC HUE",
    scene: at("lighthouse"),
    palette: 1,
    art: [
      place(810, 30, print(storyOf("luxsai-hackathon-third-place-sast-tech"), 340, 6)),
      place(520, 90, print(storyOf("rinse-reddit-power-washing-game"), 360, -6)),
      place(680, 250, print(storyOf("winning-1st-place-genovate-2026-bataa"), 440, 1)),
    ],
  },
  "ai-security-projects": {
    label: "AI security",
    title: "AI security projects",
    line: "Agents that find and fix holes",
    scene: at("volcano"),
    palette: 1,
    art: [
      place(700, 60, windowFrame(screen("sast-tech"), 470, 264, 3)),
      place(540, 270, windowFrame(screen("swrmz"), 500, 281, -3)),
    ],
  },
  "competitive-programming-platforms": {
    label: "Competitive programming",
    title: "Tools for problem solvers",
    line: "Verdict and ICPCHUE",
    scene: at("planet"),
    palette: 1,
    art: [
      place(700, 60, windowFrame(screen("icpc-hue"), 470, 264, 3)),
      place(540, 270, windowFrame(screen("verdict-run"), 500, 281, -3)),
    ],
  },
};
for (const [file, page] of Object.entries(pages)) await render(file, page);

for (const project of projects) {
  await render(`projects/${project.slug}`, {
    label: "Project",
    title: project.title,
    line: project.description,
    scene: Number(project.id),
    palette: 1,
    art: [place(540, 166, windowFrame(screen(project.slug), 604, 366)), duck(1000, 170, 150)],
  });
}

// Stories without a photo get their point written on the print
const WRITTEN = {
  "coaching-spe-2026-horus-university": ["SPE", "2026"],
  "host-your-project-for-free-until-it-earns": ["$0", "a month"],
};
for (const post of posts) {
  const scene = Number(post.id) * 5;
  const rank = post.title.match(/(1st|2nd|3rd) Place/)?.[1];
  const written = WRITTEN[post.slug];
  let art;
  if (written) {
    const [big, small] = written;
    const note = box(
      {
        width: 500,
        height: 400,
        background: "#f4f1ea",
        color: "#1a1a1a",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        transform: "rotate(3deg)",
      },
      box({ fontSize: 190, fontWeight: 600, lineHeight: 1, letterSpacing: "-0.04em" }, big),
      box({ fontSize: 54, marginTop: 8 }, small),
    );
    art = [place(610, 110, note), duck(560, 600, 190)];
  } else {
    const picture = postPhoto(post);
    // As large as fits beside the text
    const width = Math.min(560, Math.round(480 * picture.ratio));
    const height = width / picture.ratio + 52;
    const left = 852 - (width + 24) / 2;
    const top = (HEIGHT - height) / 2;
    art = [place(left, top, print(picture, width, 3))];
    if (rank)
      art.push(
        place(left + width - 100, top + height - 120, image(trophyUri(`${rank} place`), 150, 150)),
      );
  }
  await render(`blog/${post.slug}`, {
    label: "Blog",
    title: post.title,
    line: post.date,
    scene,
    palette: 1,
    art,
  });
  // The same posts need a picture on the blog page
  if (written) {
    await save(
      `blog/${post.slug}-art`,
      box(
        { width: WIDTH, height: HEIGHT, position: "relative" },
        image(sceneUri(scene, 1), WIDTH, HEIGHT, { position: "absolute", left: 0, top: 0 }),
      ),
    );
  }
}
