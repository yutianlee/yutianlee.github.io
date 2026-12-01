import { cp, copyFile, lstat, mkdir, readFile, readdir, realpath, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { katex } from "@mdit/plugin-katex";
import MarkdownIt from "markdown-it";
import { parse } from "yaml";
import {
  aiPage, articlePage, homePage, notesPage, notFoundPage,
  projectPage, publicationsPage, researchPage, topicPage,
} from "./pages.mjs";

const root = await realpath(fileURLToPath(new URL("..", import.meta.url)));
const content = join(root, "content");
const noteDirectory = join(content, "notes");
const output = resolve(root, "dist");
const dependencies = join(root, "node_modules");
const markdown = new MarkdownIt({ html: false }).use(katex, {
  delimiters: "dollars",
  throwOnError: true,
});
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const paperTypes = ["Journal article", "Preprint"];

async function readJson(name) {
  return JSON.parse(await readFile(join(content, name), "utf8"));
}

function indexById(items, kind) {
  const index = new Map();
  for (const item of items) {
    if (typeof item.id !== "string" || !slugPattern.test(item.id) || index.has(item.id)) {
      throw new Error(`Invalid or repeated ${kind} ID: ${item.id}`);
    }
    index.set(item.id, item);
  }
  return index;
}

function isDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

async function readNote(file, byArea, publicationsById) {
  const id = file.slice(0, -3);
  const raw = await readFile(join(noteDirectory, file), "utf8");
  const parts = raw.trimStart().match(/^---\r?\n([\s\S]*?)\r?\n---[ \t]*\r?\n([\s\S]*)$/);
  if (!slugPattern.test(id) || !parts) {
    throw new Error(`${file}: use a lowercase hyphenated filename and YAML front matter.`);
  }

  try {
    const [, header, body] = parts;
    const data = parse(header);
    if (!data || typeof data.title !== "string" || !data.title.trim()
      || typeof data.summary !== "string" || !data.summary.trim() || !body.trim()) {
      throw new Error("A title, summary, and note body are required.");
    }
    if (!byArea.has(data.area)) throw new Error(`Unknown area: ${data.area}`);
    if (data.date != null && !isDate(data.date)) throw new Error("Use YYYY-MM-DD for the date.");
    if (data.references != null && (!Array.isArray(data.references)
      || data.references.some(reference => !publicationsById.has(reference)))) {
      throw new Error("References must be IDs from publications.json.");
    }
    if (data.figure != null && data.figure !== "annulus") throw new Error(`Unknown figure: ${data.figure}`);

    return {
      ...data,
      id,
      readingTime: Math.max(1, Math.ceil(body.trim().split(/\s+/).length / 200)),
      html: markdown.render(body),
    };
  } catch (error) {
    throw new Error(`${file}: ${error.message}`, { cause: error });
  }
}

async function prepareOutput() {
  if (dirname(output) !== root || output !== join(root, "dist")) throw new Error("Invalid build directory.");
  const target = await lstat(output).catch(error => {
    if (error.code === "ENOENT") return null;
    throw error;
  });
  if (target && (!target.isDirectory() || target.isSymbolicLink() || await realpath(output) !== output)) {
    throw new Error("Expected dist to be an ordinary directory inside this project.");
  }
  await rm(output, { recursive: true, force: true });
  await mkdir(output);
}

async function copyAssets() {
  const assets = join(output, "assets");
  const fonts = join(assets, "fonts");
  const math = join(assets, "katex");
  await cp(join(root, "source", "assets"), assets, { recursive: true });
  await Promise.all([mkdir(fonts), mkdir(math)]);
  const fontFiles = [
    ["@fontsource-variable/inter", "inter-latin-wght-normal.woff2"],
    ["@fontsource/instrument-serif", "instrument-serif-latin-400-normal.woff2"],
    ["@fontsource/instrument-serif", "instrument-serif-latin-400-italic.woff2"],
  ];
  await Promise.all([
    ...fontFiles.map(([name, file]) => copyFile(join(dependencies, name, "files", file), join(fonts, file))),
    copyFile(join(dependencies, "@fontsource-variable/inter", "LICENSE"), join(fonts, "Inter-OFL.txt")),
    copyFile(join(dependencies, "@fontsource/instrument-serif", "LICENSE"), join(fonts, "Instrument-Serif-OFL.txt")),
    copyFile(join(dependencies, "katex", "LICENSE"), join(math, "LICENSE.txt")),
    copyFile(join(dependencies, "katex", "dist", "katex.min.css"), join(math, "katex.min.css")),
    cp(join(dependencies, "katex", "dist", "fonts"), join(math, "fonts"), { recursive: true }),
  ]);
}

const [profile, areas, publications, projects, paperAssets, noteFiles] = await Promise.all([
  readJson("profile.json"), readJson("areas.json"), readJson("publications.json"),
  readJson("projects.json"), readJson("paper-assets.json"), readdir(noteDirectory),
]);
const byArea = indexById([...areas, { id: "ai4math", title: "AI4Math" }], "area");
const publicationsById = indexById(publications, "paper");
const projectsById = indexById(projects, "project");
const repositoryNames = new Set();
for (const project of projects) {
  if (project.repository == null) continue;
  if (typeof project.repository !== "string" || !slugPattern.test(project.repository) || repositoryNames.has(project.repository)) {
    throw new Error(`Use a unique GitHub repository name for ${project.id}.`);
  }
  repositoryNames.add(project.repository);
}
for (const [paperId, assets] of Object.entries(paperAssets)) {
  if (!publicationsById.has(paperId)) throw new Error(`Unknown paper in paper-assets.json: ${paperId}`);
  for (const key of ["latex", "pdf", "code"]) {
    if (assets[key] == null) continue;
    const validPath = typeof assets[key] === "string" && assets[key].split("/")
      .every(segment => /^[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(segment));
    if (!validPath) throw new Error(`Use a GitHub repository-relative ${key} path for ${paperId}.`);
  }
}
for (const paper of publications) {
  if (!paperTypes.includes(paper.type) || !Array.isArray(paper.areas)
    || paper.areas.some(area => !byArea.has(area)) || !Number.isInteger(paper.year)) {
    throw new Error(`Check the type, year and area IDs for ${paper.id}.`);
  }
  if (!projectsById.has(paper.project) || !Array.isArray(paper.results) || !paper.results.length
    || !paper.results.every(result => typeof result === "string" && result.trim())) {
    throw new Error(`Add a project and a short explanation of the results for ${paper.id}.`);
  }
  for (const url of [paper.url, paper.arxiv, paper.openText].filter(Boolean)) {
    if (new URL(url).protocol !== "https:") throw new Error(`Use an HTTPS URL for ${paper.id}.`);
  }
  paper.resultsHtml = paper.results.map(result => markdown.render(result)).join("");
}

const areaOrder = [...byArea.keys()];
const notes = await Promise.all(noteFiles.filter(file => file.endsWith(".md"))
  .map(file => readNote(file, byArea, publicationsById)));
notes.sort((a, b) => (b.date ?? "").localeCompare(a.date ?? "")
  || areaOrder.indexOf(a.area) - areaOrder.indexOf(b.area) || a.title.localeCompare(b.title));

const site = { profile, areas, byArea, publications, publicationsById, projects, paperAssets, notes };
const pages = [
  ["index.html", homePage(site)],
  ["research/index.html", researchPage(site)],
  ["notes/index.html", notesPage(site)],
  ["publications/index.html", publicationsPage(site)],
  ["ai4math/index.html", aiPage(site)],
  ["404.html", notFoundPage(site)],
  ...areas.map(area => [`research/${area.id}/index.html`, topicPage(site, area)]),
  ...projects.map(project => [`projects/${project.id}/index.html`, projectPage(site, project)]),
  ...notes.map(note => [`notes/${note.id}/index.html`, articlePage(site, note)]),
];

await prepareOutput();
await Promise.all([
  copyAssets(),
  ...pages.map(async ([file, html]) => {
    const target = join(output, file);
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, `${html}\n`, "utf8");
  }),
]);
console.log(`Built ${pages.length} pages in ${output}`);
