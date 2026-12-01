export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

const arrow = '<span class="arrow" aria-hidden="true">→</span>';
const external = '<span class="arrow" aria-hidden="true">↗</span>';
const areaUrl = area => area.id === "ai4math" ? "/ai4math/" : `/research/${area.id}/`;
const noteUrl = note => `/notes/${note.id}/`;
const projectUrl = id => `/projects/${id}/`;

export function page(profile, { title, description, active, math = false, content }) {
  const safe = escapeHtml;
  const fullTitle = title ? `${title} · ${profile.name}` : `${profile.name} · Mathematics & AI4Math`;
  const navigation = [
    ["research", "Research", "/research/"],
    ["notes", "Notes", "/notes/"],
    ["publications", "Publications", "/publications/"],
    ["ai4math", "AI4Math", "/ai4math/"],
  ];
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#faf9f4">
  <meta name="description" content="${safe(description)}">
  <meta property="og:title" content="${safe(fullTitle)}">
  <meta property="og:description" content="${safe(description)}">
  <meta property="og:type" content="${math ? "article" : "website"}">
  <title>${safe(fullTitle)}</title>
  <link rel="icon" href="/assets/favicon.png" type="image/png">
  <link rel="preload" href="/assets/fonts/instrument-serif-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/site.css">
  ${math ? '<link rel="stylesheet" href="/assets/katex/katex.min.css">' : ""}
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="wordmark" href="/" aria-label="${safe(profile.name)}, home"><span class="wordmark-mark" aria-hidden="true"></span>${safe(profile.name)}</a>
      <nav class="primary-nav" aria-label="Main navigation">
        ${navigation.map(([id, label, url]) => `<a href="${url}"${active === id ? ' aria-current="page"' : ""}>${label}</a>`).join("")}
      </nav>
      <a class="contact-link" href="#contact">Contact ${arrow}</a>
    </div>
  </header>
  <main id="main">
    ${content}
  </main>
  <footer id="contact" class="site-footer">
    <div class="wrap footer-inner">
      <div>
        <h2>Get in touch</h2>
        <p>${safe(profile.school)}<br>${safe(profile.affiliation)}, ${safe(profile.city)}</p>
      </div>
      <nav class="footer-links" aria-label="Contact and academic profiles">
        <a href="mailto:${safe(profile.email)}">${safe(profile.email)} ${external}</a>
        <a href="${safe(profile.scholar)}">Google Scholar ${external}</a>
        <a href="${safe(profile.orcid)}">ORCID ${external}</a>
        <a href="${safe(profile.github)}">GitHub ${external}</a>
      </nav>
    </div>
    <div class="wrap footer-base">${safe(profile.name)}</div>
  </footer>
</body>
</html>`;
}

function figure(location, figureNote) {
  const hero = location === "hero";
  return `
    <figure class="eigenmode ${hero ? "hero-figure" : "article-figure"}">
      <img src="/assets/annulus-eigenmode.png" width="1200" height="824"
        alt="A circular annulus with six alternating positive and negative lobes of a Dirichlet eigenfunction."
        ${hero ? 'fetchpriority="high"' : 'loading="lazy"'}>
      <figcaption>
        <span>Dirichlet eigenmode on a circular annulus</span>
        ${hero && figureNote ? `<a href="${noteUrl(figureNote)}">About this figure ${arrow}</a>` : '<span class="figure-parameter">Angular frequency 3</span>'}
      </figcaption>
    </figure>`;
}

function areaGrid(areas) {
  return `<ul class="area-grid">
    ${areas.map(area => `<li>
      <a class="area-card" href="${areaUrl(area)}">
        <div class="card-title">
          <h3>${escapeHtml(area.title)}</h3>
          ${arrow}
        </div>
        <p>${escapeHtml(area.summary)}</p>
        ${area.group ? `<span class="area-group">${escapeHtml(area.group)}</span>` : ""}
      </a>
    </li>`).join("")}
  </ul>`;
}

function notesList(notes, byArea) {
  return `<ul class="note-list" data-note-list>
    ${notes.map(note => `<li class="note-item" data-area="${note.area}">
      <span class="note-area">${escapeHtml(byArea.get(note.area).title)}${note.date ? `<time datetime="${note.date}">${formatDate(note.date)}</time>` : ""}</span>
      <a class="note-link" href="${noteUrl(note)}">
        <div><h3>${escapeHtml(note.title)}</h3><p>${escapeHtml(note.summary)}</p></div>
        ${arrow}
      </a>
    </li>`).join("")}
  </ul>`;
}

function formatDate(date) {
  return new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(date));
}

function publicationList(publications, showType = false) {
  return `<ul class="publication-list">
    ${publications.map(paper => `<li>
      <div class="publication-meta">${paper.year}${showType ? ` <span aria-hidden="true">·</span> ${escapeHtml(paper.type)}` : ""}</div>
      <a href="${projectUrl(paper.project)}#${paper.id}">${escapeHtml(paper.title)} ${arrow}</a>
      <p>${escapeHtml(paper.authors)}<br><cite>${escapeHtml(paper.venue)}</cite></p>
    </li>`).join("")}
  </ul>`;
}

function breadcrumbs(items) {
  return `<nav class="breadcrumbs" aria-label="Breadcrumb">
    <ol>
      <li><a href="/">Home</a></li>
      ${items.map(([name, url]) => url
        ? `<li><a href="${url}">${escapeHtml(name)}</a></li>`
        : `<li aria-current="page">${escapeHtml(name)}</li>`).join("")}
    </ol>
  </nav>`;
}

function subhead(title, description, trail, group) {
  return `<section class="subhead wrap">
    ${breadcrumbs([...trail, [title]])}
    ${group ? `<p class="eyebrow">${escapeHtml(group)}</p>` : ""}
    <h1>${escapeHtml(title)}</h1>
    <p class="lead">${escapeHtml(description)}</p>
  </section>`;
}

export function homePage({ profile, areas, notes, byArea }) {
  const figureNote = notes.find(note => note.figure === "annulus");
  const featuredNotes = notes.filter(note => note.featured).slice(0, 3);
  const aiExample = notes.find(note => note.area === "ai4math");
  return page(profile, {
    description: `Mathematics research, short notes, and AI4Math by ${profile.name} of ${profile.affiliation}, ${profile.city}.`,
    content: `
      <section class="hero wrap" aria-labelledby="home-title">
        <div class="hero-copy">
          <p class="eyebrow hero-affiliation">${escapeHtml(profile.affiliation)} <span aria-hidden="true">·</span> ${escapeHtml(profile.city)}</p>
          <h1 id="home-title">${escapeHtml(profile.name)}</h1>
          <p class="hero-subtitle">Mathematics &amp; AI4Math</p>
          <p class="hero-description">${escapeHtml(profile.introduction)}</p>
          <div class="hero-actions">
            <a class="button button-primary" href="#research">Explore research ${arrow}</a>
            <a class="text-link" href="${escapeHtml(profile.scholar)}">Google Scholar ${external}</a>
          </div>
        </div>
        ${figure("hero", figureNote)}
      </section>

      <section class="section research-band" id="research" aria-labelledby="research-title">
        <div class="wrap">
          <div class="section-heading">
            <h2 id="research-title">Research areas</h2>
            <a class="text-link" href="/publications/">Selected publications ${arrow}</a>
          </div>
          ${areaGrid(areas)}
        </div>
      </section>

      ${featuredNotes.length ? `<section class="section wrap" aria-labelledby="notes-title">
        <div class="section-heading">
          <h2 id="notes-title">Research notes</h2>
          <a class="text-link" href="/notes/">All notes ${arrow}</a>
        </div>
        ${notesList(featuredNotes, byArea)}
      </section>` : ""}

      <section class="ai-band" aria-labelledby="ai-title">
        <div class="wrap ai-inner">
          <div>
            <h2 id="ai-title">AI4Math</h2>
            <p>I use AI to explore examples, test conjectures, and look for gaps in proofs. Here I share exercises in checking those suggestions against mathematics.</p>
            <a class="button button-light" href="/ai4math/">Explore AI4Math ${arrow}</a>
          </div>
          ${aiExample ? `<a class="ai-example" href="${noteUrl(aiExample)}">
            <span class="eyebrow">Worked example</span>
            <h3>${escapeHtml(aiExample.title)}</h3>
            <p>${escapeHtml(aiExample.summary)}</p>
            ${arrow}
          </a>` : ""}
        </div>
      </section>`,
  });
}

export function researchPage({ profile, areas }) {
  const title = "Research";
  const description = "I work on problems in classical analysis, partial differential equations, number theory, scientific computing, and mathematical finance.";
  return page(profile, {
    title, description, active: "research",
    content: `${subhead(title, description, [])}
      <section class="section research-band">
        <div class="wrap">
          <h2 class="visually-hidden">Research areas</h2>
          ${areaGrid(areas)}
        </div>
      </section>`,
  });
}

export function topicPage({ profile, publications, notes, byArea }, area) {
  const relatedNotes = notes.filter(note => note.area === area.id);
  const relatedPapers = publications.filter(paper => paper.areas.includes(area.id));
  return page(profile, {
    title: area.title, description: area.description, active: "research",
    content: `${subhead(area.title, area.description, [["Research", "/research/"]], area.group)}
      <div class="wrap topic-body">
        <section>
          <h2>Research themes</h2>
          <ul class="theme-list">
            ${area.themes.map(theme => `<li><h3>${escapeHtml(theme.title)}</h3><p>${escapeHtml(theme.text)}</p></li>`).join("")}
          </ul>
        </section>
        <div class="topic-reading">
          ${relatedNotes.length ? `<section>
            <h2>Notes</h2>
            ${notesList(relatedNotes, byArea)}
          </section>` : ""}
          ${relatedPapers.length ? `<section>
            <h2>Selected papers</h2>
            ${publicationList(relatedPapers, true)}
          </section>` : ""}
        </div>
      </div>`,
  });
}

export function notesPage({ profile, notes, byArea }) {
  const title = "Notes";
  const description = "Short explanations of results, methods, and questions from my research.";
  return page(profile, {
    title, description, active: "notes",
    content: `${subhead(title, description, [])}
      <div class="wrap archive">
        <div class="filters" data-filters role="group" aria-label="Filter by research area" hidden>
          <button type="button" data-area="all" aria-pressed="true">All areas</button>
          ${[...byArea.values()].map(area => `<button type="button" data-area="${area.id}" aria-pressed="false">${escapeHtml(area.title)}</button>`).join("")}
        </div>
        <div class="visually-hidden" role="status" data-filter-status></div>
        <p class="empty-state" data-empty hidden>There are no notes in this area yet.</p>
        <h2 class="visually-hidden">Research notes</h2>
        ${notesList(notes, byArea)}
      </div>
      <script src="/assets/filters.js" defer></script>`,
  });
}

export function articlePage({ profile, byArea, publicationsById }, note) {
  const area = byArea.get(note.area);
  const references = (note.references ?? []).map(id => publicationsById.get(id));
  const active = note.area === "ai4math" ? "ai4math" : "notes";
  return page(profile, {
    title: note.title, description: note.summary, active, math: true,
    content: `
      <article class="wrap article">
        ${breadcrumbs([["Notes", "/notes/"]])}
        <div class="article-heading">
          <div class="article-meta">
            <a href="${areaUrl(area)}">${escapeHtml(area.title)}</a>
            ${note.date ? `<time datetime="${note.date}">${formatDate(note.date)}</time>` : ""}
            <span>${note.readingTime} min read</span>
          </div>
          <h1>${escapeHtml(note.title)}</h1>
          <p class="lead">${escapeHtml(note.summary)}</p>
        </div>
        ${note.figure === "annulus" ? figure("article") : ""}
        <div class="article-prose">${note.html}</div>
        ${references.length ? `<section class="article-references">
          <h2>Further reading</h2>
          ${publicationList(references, true)}
        </section>` : ""}
        <a class="text-link back-link" href="/notes/?area=${area.id}"><span aria-hidden="true">←</span> Browse ${escapeHtml(area.title)} notes</a>
      </article>`,
  });
}

export function publicationsPage({ profile, publications, projects }) {
  const title = "Selected publications";
  const description = "Papers, explanations of the main results, and links to manuscript files and supporting code.";
  return page(profile, {
    title, description, active: "publications",
    content: `${subhead(title, description, [])}
      <div class="wrap publication-archive">
        <a class="text-link" href="${escapeHtml(profile.scholar)}">View on Google Scholar ${external}</a>
        <section>
          <h2>Research projects</h2>
          <ul class="project-grid">
            ${projects.map(project => `<li>
              <a class="area-card" href="${projectUrl(project.id)}">
                <div class="card-title"><h3>${escapeHtml(project.title)}</h3>${arrow}</div>
                <p>${escapeHtml(project.summary)}</p>
              </a>
            </li>`).join("")}
          </ul>
        </section>
        <section><h2>Journal articles</h2>${publicationList(publications.filter(paper => paper.type === "Journal article"))}</section>
        <section><h2>Preprints</h2>${publicationList(publications.filter(paper => paper.type === "Preprint"))}</section>
      </div>`,
  });
}

function paperLinks(paper, repository, assets = {}) {
  const links = [];
  if (assets.pdf) links.push(["PDF on GitHub", `${repository}/blob/main/${assets.pdf}`]);
  if (assets.latex) links.push(["LaTeX source", `${repository}/tree/main/${assets.latex}`]);
  if (assets.code) links.push(["Supporting files", `${repository}/tree/main/${assets.code}`]);
  if (paper.arxiv) links.push(["arXiv", paper.arxiv]);
  if (paper.url !== paper.arxiv) links.push([paper.type === "Journal article" ? "Journal" : "Preprint", paper.url]);
  if (paper.openText) links.push(["Open full text", paper.openText]);
  return `<ul class="project-links">
    ${links.map(([label, url]) => `<li><a class="text-link" href="${escapeHtml(url)}">${label} ${external}</a></li>`).join("")}
  </ul>`;
}

export function projectPage({ profile, publications, paperAssets }, project) {
  const papers = publications.filter(paper => paper.project === project.id);
  const repository = `${profile.github}/${project.repository}`;
  return page(profile, {
    title: project.title, description: project.summary, active: "publications", math: true,
    content: `${subhead(project.title, project.summary, [["Publications", "/publications/"]])}
      <div class="wrap project-content">
        <a class="button button-primary project-repository" href="${escapeHtml(repository)}">GitHub repository ${external}</a>
        ${papers.map(paper => `<section class="project-paper" id="${paper.id}">
          <p class="publication-meta">${escapeHtml(paper.type)} <span aria-hidden="true">·</span> ${paper.year}</p>
          <h2>${escapeHtml(paper.title)}</h2>
          <p class="paper-citation">${escapeHtml(paper.authors)}<br><cite>${escapeHtml(paper.venue)}</cite></p>
          <div class="article-prose">${paper.resultsHtml}</div>
          ${paperLinks(paper, repository, paperAssets[paper.id])}
          ${paperAssets[paper.id]?.version ? `<p class="paper-version">Repository version ${escapeHtml(paperAssets[paper.id].version)}</p>` : ""}
        </section>`).join("")}
        <a class="text-link back-link" href="/publications/"><span aria-hidden="true">←</span> All publications</a>
      </div>`,
  });
}

export function aiPage({ profile, notes, byArea }) {
  const title = "AI4Math";
  const description = "Experiments in using AI to formulate conjectures, find counterexamples, and check mathematical arguments.";
  return page(profile, {
    title, description, active: "ai4math",
    content: `${subhead(title, description, [])}
      <div class="wrap topic-body">
        <section>
          <h2>How I use AI</h2>
          <ul class="theme-list">
            <li><h3>Explore examples</h3><p>Generate small cases, look for patterns, and repeat the calculations with exact arithmetic when possible.</p></li>
            <li><h3>Audit proofs</h3><p>Give the model a statement with its full hypotheses. Ask for a counterexample or for the first step that needs a separate argument.</p></li>
            <li><h3>Check and record</h3><p>Verify the proposed calculation or argument independently and keep the claim, assumptions, and verification together.</p></li>
          </ul>
        </section>
        <section class="topic-reading">
          <h2>Worked examples</h2>
          ${notesList(notes.filter(note => note.area === "ai4math"), byArea)}
        </section>
      </div>`,
  });
}

export function notFoundPage({ profile }) {
  return page(profile, {
    title: "Page not found",
    description: "Return to the home page to browse the research areas and notes.",
    content: `<div class="wrap subhead not-found">
      <h1>Page not found</h1>
      <p class="lead">Browse the research areas and notes from the home page.</p>
      <a class="button button-primary" href="/">Home ${arrow}</a>
    </div>`,
  });
}
