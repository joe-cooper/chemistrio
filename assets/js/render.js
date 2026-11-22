/* =========================================================
   SHARED RENDERING
   Pure HTML-building functions used by BOTH runtimes:

     - the browser, where app.js calls them and writes the result
       into the DOM (this file is a plain <script> in index.html,
       loaded before app.js), and
     - Node, where scripts/build-seo-pages.js requires this file to
       bake the same markup into the static per-route HTML shells so
       crawlers see real content before any JS runs.

   Nothing in here may touch `document`, `window` or `fetch` — that's
   what keeps it require()-able under Node. Data comes in as an
   argument rather than being read off the `simulations` / `resources`
   globals, for the same reason.

   The page list lives here too (PAGE_META) so the build script and
   the router agree on which routes exist. app.js turns it into its
   own PAGES array by attaching each page's init() callback.
   ========================================================= */

const PAGE_META = [
  { id: "home", label: "Home", fragment: "/pages/home.html",
    title: "chemistr.io | Chemistry Simulations and Resources",
    description: "Free interactive chemistry simulations and teaching notes for GCSE, A-level and Pre-University Chemistry: kinetics, equilibrium, acids and bases, quantum and organic mechanisms." },
  { id: "sims", label: "Simulations", fragment: "/pages/sims.html",
    title: "Chemistry Simulations for GCSE and A-level | chemistr.io",
    description: "Browse free interactive chemistry simulations for GCSE, A-level and pre-university, covering kinetic theory, rates, equilibrium, acids and bases, bonding, quantum chemistry and organic mechanisms." },
    { id: "quizzes", label: "Quizzes", fragment: "/pages/quizzes.html",
    title: "Chemistry Quizzes for GCSE and A-level | chemistr.io",
    description: "Free chemistry practice quizzes for GCSE and A-level, with the working shown after every answer. Start with writing the formulae of ionic compounds." },
  { id: "resources", label: "Resources", fragment: "/pages/resources.html",
    title: "Chemistry Teaching Resources | chemistr.io",
    description: "Chemistry teaching resources and links, including extension material for the Cambridge Chemistry Challenge and UK Chemistry Olympiad." },
  // hidden: still a prototype, so it's reachable at /quizzes but left
  // out of the nav bar. Drop the flag to put it in the nav.
  { id: "about", label: "About", fragment: "/pages/about.html",
    title: "About chemistr.io | Free Chemistry Simulations",
    description: "About chemistr.io: free chemistry simulations and teaching notes made by a UK chemistry teacher, plus how to get in touch or support the site." }
];

function pageMeta(id) {
  return PAGE_META.find(p => p.id === id) || PAGE_META[0];
}

function uniq(a){ return [...new Set(a)]; }

/* Everything from data.js goes through this before being interpolated
   into markup. Topic names like "Acids & Bases" were previously written
   out with a bare "&", which is invalid HTML, and a resource URL with a
   query string produced a bare "&" in an href. Nothing in data.js is
   pre-encoded, so there's no double-escaping to worry about. */
function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function pagePath(id) { return id === "home" ? "/" : "/" + id; }

function simPath(id) { return "/sims/" + id; }

function quizPath(id) { return "/quizzes/" + id; }

/* ---------- "New" badge ----------
   A sim shows the badge for this many days after its `added` date.
   `now` is a parameter rather than a straight Date.now() call so the
   build script's output is a pure function of its inputs; the badge
   in a generated file is therefore frozen at build time, but app.js
   re-renders the same list on boot and corrects it for real visitors. */
const NEW_BADGE_DAYS = 30;

function isNewSim(s, now) {
  if (!s.added) return false;
  const ageMs = (now === undefined ? Date.now() : now) - Date.parse(s.added);
  return ageMs >= 0 && ageMs < NEW_BADGE_DAYS * 24 * 60 * 60 * 1000;
}

function newBadge(s, now) {
  return isNewSim(s, now) ? `<span class="new-badge">New</span>` : "";
}

/* ---------- Page titles and descriptions ----------
   Shared because both runtimes write them: the build bakes them into
   each route's <head>, and app.js sets the same values on the document
   as you navigate. They have to agree — a search engine that renders
   the page reads the title app.js leaves behind, so if this drifts,
   the generated one is silently thrown away.

   The format leads with the simulation's name, the word "simulation"
   and the teaching level, and drops the brand: the level suffix alone
   is ~26 characters and a search result shows about 60, so there isn't
   room for all three. */

const DESCRIPTION_LIMIT = 160;

/* The one origin every canonical URL points at, whatever host the page
   is actually being served from (a preview URL, www, a local server).
   scripts/build-seo-pages.js has its own copy as SITE_URL; they must
   match.

   This is the apex, not www: CNAME is `chemistr.io`, and GitHub Pages
   301s www.chemistr.io to it. Pointing canonicals at www — as they used
   to — aimed every one of them at a URL that redirects away. */
const CANONICAL_ORIGIN = "https://chemistr.io";

/* GitHub Pages serves /sims/<id> from /sims/<id>/index.html and 301s
   the slashless form to the trailing-slash one, so the trailing-slash
   URL is the one that actually resolves. Canonicals, og:url, the
   sitemap and the structured data all use it; a canonical that itself
   redirects is a wasted signal. In-page links deliberately keep the
   slashless form — they never hit the network, because app.js turns
   them into pushState navigations. */
function canonicalUrl(routePath) {
  if (routePath === "/") return CANONICAL_ORIGIN + "/";
  return CANONICAL_ORIGIN + routePath.replace(/\/?$/, "/");
}

// data.js has both "A-level" and "A-Level", sometimes inside a
// combined level ("GCSE / A-Level"); normalise for display.
function normLevel(level) {
  return String(level).replace(/\ba-level\b/gi, "A-level");
}

/* ---------- Level filter ----------
   The Simulations, Quizzes and Resources lists can be narrowed to one
   level. An item's `level` in data.js can name more than one
   ("GCSE / A-level"), so it's split into keys and the item matches any
   of them. The keys go on each row as data-levels; app.js does the
   actual hiding. An item with no level (a resource, say) has no keys
   and stays visible under every filter. */
const LEVEL_FILTERS = [
  { key: "all", label: "All levels" },
  { key: "gcse", label: "GCSE" },
  { key: "alevel", label: "A-level" },
  { key: "preu", label: "Pre-U" }
];

function levelKeys(level) {
  return String(level || "").split("/").map(part => {
    const p = part.trim().toLowerCase();
    if (p === "gcse") return "gcse";
    if (p === "a-level") return "alevel";
    if (p === "pre-university" || p === "pre-u") return "preu";
    return "";
  }).filter(Boolean);
}

// `selected` defaults to "all", which is what the build bakes in; app.js
// re-renders with whatever the visitor last picked.
function levelFilterHtml(selected) {
  const sel = selected || "all";
  return LEVEL_FILTERS.map(f =>
    `<button type="button" class="level-chip" data-level="${f.key}" aria-pressed="${f.key === sel}">${esc(f.label)}</button>`
  ).join("");
}

// Cuts at a word boundary rather than mid-word.
function truncateText(s, max) {
  if (s.length <= max) return s;
  const cut = s.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).trimEnd() + "…";
}

function simTitle(sim) {
  return `${sim.seoTitle || sim.title} Simulation | ${normLevel(sim.level)} Chemistry`;
}

function quizTitle(quiz) {
  return `${quiz.seoTitle || quiz.title} Quiz | ${normLevel(quiz.level)} Chemistry`;
}

// The `desc` fields are written for the site's own listings and several
// are far shorter than a search result will show, so a standard tail is
// appended where there's room. Two lengths are tried before giving up,
// since dropping the "teaching notes" clause is usually enough to fit.
function itemDescription(item, noun) {
  // Not every `desc` ends in a full stop; without one the appended
  // sentence runs straight on from it.
  const base = String(item.desc || "").trim().replace(/([^.!?…])$/, "$1.");
  const level = normLevel(item.level);
  const withNotes = ` Free interactive ${level} chemistry ${noun} with teaching notes.`;
  const plain = ` Free interactive ${level} chemistry ${noun}.`;
  if (item.notes && base.length + withNotes.length <= DESCRIPTION_LIMIT) return base + withNotes;
  if (base.length + plain.length <= DESCRIPTION_LIMIT) return base + plain;
  return truncateText(base, DESCRIPTION_LIMIT);
}

function simDescription(sim) { return itemDescription(sim, "simulation"); }

function quizDescription(quiz) { return itemDescription(quiz, "quiz"); }

/* ---------- Viewer kinds ----------
   Simulations and quizzes both open in the same viewer (an iframe of a
   self-contained page), at /sims/<id> and /quizzes/<id>. This is what
   differs between the two, for app.js and the build alike. */
const VIEWER_KINDS = {
  sim: {
    list: "sims", listName: "Simulations", back: "Back to simulations",
    noun: "simulation", resourceType: "Interactive simulation",
    path: simPath, title: simTitle, description: simDescription
  },
  quiz: {
    list: "quizzes", listName: "Quizzes", back: "Back to quizzes",
    noun: "quiz", resourceType: "Quiz",
    path: quizPath, title: quizTitle, description: quizDescription
  }
};

/* ---------- Lists ----------
   Each simulation is a real <a href="/sims/<id>"> rather than a
   button with an onclick: crawlers can then follow it and read its
   anchor text, and the delegated click handler in app.js still turns
   it into a pushState navigation for visitors, so nothing about the
   in-page behaviour changes. */
function orderTopics(simulations, topicOrder) {
  const seen = uniq(simulations.map(s => s.topic));
  const listed = (topicOrder || []).filter(t => seen.includes(t));
  return listed.concat(seen.filter(t => !listed.includes(t)));
}

function simCategoriesHtml(simulations, now, topicOrder) {
  return categoriesHtml(simulations, simPath, ["simulation", "simulations"], now, topicOrder);
}

function quizCategoriesHtml(quizzes, now, topicOrder) {
  return categoriesHtml(quizzes, quizPath, ["quiz", "quizzes"], now, topicOrder);
}

function categoriesHtml(list, pathOf, [one, many], now, topicOrder) {
  const topics = orderTopics(list, topicOrder);
  return topics.map((topic, i) => {
    const items = list.filter(s => s.topic === topic);
    const rows = items.map(s => `
      <li data-levels="${esc(levelKeys(s.level).join(" "))}">
        <a class="item-row" href="${esc(pathOf(s.id))}">
          <span class="item-main">
            <span class="item-title">${esc(s.title)}</span>${newBadge(s, now)}<br>
            <span class="item-desc">${esc(s.desc)}</span>
          </span>
          <span class="level-tag">${esc(normLevel(s.level))}</span>
          <span class="open-hint">Open &rarr;</span>
        </a>
      </li>`).join("");
    return `
      <details class="category" ${i === 0 ? "open" : ""}>
        <summary>
          <span class="arrow">&#9654;</span>
          <span>${esc(topic)}</span>
          <span class="count" data-one="${one}" data-many="${many}">${items.length} ${items.length > 1 ? many : one}</span>
        </summary>
        <ul class="cat-list">${rows}</ul>
      </details>`;
  }).join("");
}

function resourceCategoriesHtml(resources) {
  return resources.map((g, i) => {
    const rows = g.items.map(it => `
      <li data-levels="${esc(levelKeys(it.level).join(" "))}">
        <div class="res-row">
          <span class="item-main">
            <span class="item-title">${esc(it.title)}</span><br>
            <span class="item-desc">${esc(it.desc)}</span>
          </span>
          ${it.level ? `<span class="level-tag">${esc(normLevel(it.level))}</span>` : ""}
          ${it.url
            ? `<a class="dl" href="${esc(it.url)}" target="_blank" rel="noopener">${esc(it.type)}</a>`
            : it.file
            ? `<a class="dl" href="${esc(it.file)}" download>${esc(it.type)}</a>`
            : `<span class="dl disabled" title="Add a file path in the data to enable">${esc(it.type)}</span>`}
        </div>
      </li>`).join("");
    return `
      <details class="category" ${i === 0 ? "open" : ""}>
        <summary>
          <span class="arrow">&#9654;</span>
          <span>${esc(g.topic)}</span>
          <span class="count" data-one="item" data-many="items">${g.items.length} item${g.items.length>1?"s":""}</span>
        </summary>
        <ul class="cat-list">${rows}</ul>
      </details>`;
  }).join("");
}

// Home page "Try a simulation" / "Try a quiz" lists: whatever's
// flagged `featured: true` in data.js, in data.js order.
function featuredHtml(items, pathOf, now) {
  return items.filter(s => s.featured).map(s => `
    <li>
      <a class="linkish" href="${esc(pathOf(s.id))}">
        <span>${esc(s.title)}</span>${newBadge(s, now)}
        <span class="meta">${esc(s.topic)} &middot; ${esc(s.level)}</span>
      </a>
    </li>`).join("");
}

function navHtml(pages) {
  return pages
    .filter(p => !p.hidden)
    .map(p => `<a data-nav="${esc(p.id)}" href="${esc(pagePath(p.id))}">${esc(p.label)}</a>`)
    .join("");
}

/* ---------- Teaching notes (Markdown + LaTeX) ----------
   Marked applies CommonMark backslash-escaping (e.g. "\," -> ",")
   before KaTeX ever sees the markdown, which mangles LaTeX spacing
   macros like \, \; \! \\. Swap math spans out for placeholders
   before marked runs, then restore the untouched original text for
   KaTeX to render. The placeholders are private-use codepoints
   (U+E000/U+E001), which can't occur in real note text and which
   marked passes through untouched. */
const MATH_SPAN_RE = /\$\$[\s\S]*?\$\$|\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\)|\$(?:\\.|[^\$\\\n])*\$/g;

function protectMath(md) {
  const store = [];
  const protectedMd = md.replace(MATH_SPAN_RE, (match) => {
    store.push(match);
    return `${store.length - 1}`;
  });
  return { protectedMd, store };
}

function restoreMath(html, store) {
  return html.replace(/(\d+)/g, (_, idx) => store[Number(idx)]);
}

// `markedLib` is passed in because the two runtimes get it from
// different places: `window.marked` in the browser (CDN/vendored
// <script>), `require(".../marked.min.js").marked` under Node.
function notesHtml(md, markedLib) {
  const { protectedMd, store } = protectMath(md);
  return restoreMath(markedLib.parse(protectedMd), store);
}

/* Node-only export; harmless in the browser, where this file is just
   a plain <script> and the declarations above are already globals.
   Same dual-use trick as assets/js/data.js. */
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    PAGE_META, NEW_BADGE_DAYS, DESCRIPTION_LIMIT, CANONICAL_ORIGIN, canonicalUrl,
    uniq, esc, pagePath, simPath, quizPath, pageMeta, isNewSim, newBadge,
    normLevel, LEVEL_FILTERS, levelKeys, levelFilterHtml, truncateText, simTitle, quizTitle, simDescription, quizDescription, VIEWER_KINDS,
    orderTopics, simCategoriesHtml, quizCategoriesHtml, resourceCategoriesHtml, featuredHtml, navHtml,
    MATH_SPAN_RE, protectMath, restoreMath, notesHtml
  };
}
