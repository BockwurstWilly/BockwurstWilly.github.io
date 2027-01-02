// Writes the project list from projects.js as static HTML into index.html,
// so search engines and visitors without JavaScript see every project.
// Run after every change to projects.js:   node tools/prerender.mjs
// main.js reuses this markup and only adds the behaviour (Details, downloads).

import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const ctx = {};
vm.runInNewContext(fs.readFileSync(path.join(root, "projects.js"), "utf8") +
  "\n;this.GITHUB_USER = GITHUB_USER; this.CATEGORIES = CATEGORIES; this.PROJECTS = PROJECTS;", ctx);
const { GITHUB_USER, CATEGORIES, PROJECTS } = ctx;

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const ind = (n, s) => s.split("\n").map(l => (l ? " ".repeat(n) + l : l)).join("\n");

function tile(p) {
  const id = p.repo.toLowerCase();
  const releases = `https://github.com/${GITHUB_USER}/${p.releaseRepo || p.repo}/releases/latest`;
  const media = p.image
    ? `<div class="shot"><img src="${esc(p.image)}" alt="${esc(p.imageAlt || "")}" decoding="async" loading="lazy"></div>`
    : `<div class="shot panel" aria-hidden="true"><span>${esc(p.title)}</span></div>`;
  const button = p.asset ? `<a class="btn" href="${esc(p.download?.url || releases)}">${esc(p.download?.label || "Download")}</a>` : "";
  // a project with its own page links there directly; the others open the detail panel
  const page = (p.links.find(([l]) => l === "Project page") || [])[1];
  const more = page
    ? `<a class="more" href="${esc(page)}">Project page</a>`
    : `<button class="more" type="button" aria-expanded="false" aria-controls="${id}-detail">Details</button>`;
  return `<article class="tile" id="${id}">
  ${media}
  <div class="tile-body">
    <p class="kind">${esc(p.version ? `${p.kind} · ${p.version}` : p.kind)}</p>
    <h3>${esc(p.title)}</h3>
    <p class="teaser">${esc(p.text)}</p>
    <div class="actions">${button}${p.preview ? `<a class="link" href="${esc(p.preview.url)}">${esc(p.preview.label)}</a>` : ""}${more}</div>
  </div>
</article>`;
}

function detail(p) {
  const id = p.repo.toLowerCase();
  const facts = p.facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")
    + (p.asset ? `<dt>Latest</dt><dd data-latest="">${esc(p.version || "See releases")}</dd>` : "");
  const links = p.links.map(([l, u]) => `<a class="link" href="${esc(u)}">${esc(l)}</a>`).join("");
  return `<div class="detail" id="${id}-detail" hidden="">
  <div class="detail-text">
    <h4>${esc(p.title)}</h4>
    <p class="text">${esc(p.text)}</p>
    <div class="actions">${links}</div>${p.note ? `\n    <p class="note">${esc(p.note)}</p>` : ""}
  </div>
  <dl class="facts">${facts}</dl>
</div>`;
}

let nav = "", sections = "";
for (const c of CATEGORIES) {
  const list = PROJECTS.filter(p => p.category === c.id);
  if (!list.length) continue;
  nav += `<a href="#${c.id}">${esc(c.title)}<span>${list.length}</span></a>`;
  sections += `<section class="category" id="${c.id}">
  <header class="cat-head"><h2>${esc(c.title)}</h2><p>${esc(c.blurb)}</p></header>
  <div class="grid">
${ind(4, list.map(tile).join("\n"))}
${ind(4, list.map(detail).join("\n"))}
  </div>
</section>
`;
}

const file = path.join(root, "index.html");
let html = fs.readFileSync(file, "utf8");
const put = (name, body) => {
  // Backslashes are doubled: in a template string "\s" would become a plain "s".
  const re = new RegExp(`(<!-- ${name}:start -->)[\\s\\S]*?(<!-- ${name}:end -->)`);
  if (!re.test(html)) throw new Error(`marker ${name} missing in index.html`);
  html = html.replace(re, (_, start, end) => start + body + end); // a "$" in the text stays literal
};
put("count", String(PROJECTS.length));
put("nav", nav);
put("projects", "\n" + ind(2, sections.trimEnd()) + "\n  ");
fs.writeFileSync(file, html);
console.log(`index.html: ${PROJECTS.length} projects in ${CATEGORIES.length} categories written`);
