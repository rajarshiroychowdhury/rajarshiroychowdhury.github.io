// When the PDF is ready, set this to its relative path, e.g. "assets/cv.pdf".
const cvFile = "";

if (cvFile) {
  document.querySelectorAll(".cv").forEach(link => {
    link.href = cvFile;
    link.target = "_blank";
    link.rel = "noopener";
    link.querySelector("span").textContent = "View résumé";
  });
}

const menu = document.querySelector(".toggle");
const nav = document.querySelector("nav");
function closeMenu() {
  menu.setAttribute("aria-expanded", "false");
}
menu.addEventListener("click", () => {
  menu.setAttribute("aria-expanded", menu.getAttribute("aria-expanded") !== "true");
});
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) closeMenu();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menu.focus();
  }
});
document.addEventListener("focusin", event => {
  if (!event.target.closest("header")) closeMenu();
});

function element(tag, content, className) {
  const node = document.createElement(tag);
  if (content) node.textContent = content;
  if (className) node.className = className;
  return node;
}

function publicationLink(paper) {
  const link = element("a", paper.title);
  link.href = paper.url || "https://doi.org/" + paper.doi;
  link.target = "_blank";
  link.rel = "noopener";
  link.insertAdjacentHTML("beforeend", '<svg aria-hidden="true"><use href="/assets/profile/icons.svg#up-right"/></svg>');
  return link;
}

function renderPaper(paper) {
  const article = element("article", "", "paper");
  const meta = element("div");
  meta.append(element("time", paper.year), element("small", paper.type));
  const body = element("div");
  const title = element("h3");
  title.append(publicationLink(paper));
  const authors = element("p");
  paper.authors.forEach((name, index) => {
    if (index) authors.append(", ");
    authors.append(name === "Rajarshi Roychowdhury" ? element("strong", name) : name);
  });
  body.append(title, authors, element("p", paper.journal, "journal"));
  if (paper.award) {
    const award = element("a", paper.award, "award-link");
    award.href = "/activities/#awards";
    body.append(award);
  }
  article.append(meta, body);
  return article;
}

const list = document.querySelector(".papers");
const archive = document.querySelector(".archive");
if (archive) {
  const form = archive.querySelector("form");
  const search = form.querySelector("input");
  const year = form.querySelector("#year");
  const type = form.querySelector("#type");
  const status = archive.querySelector('[role="status"]');
  const reset = archive.querySelector("button");
  const years = [...new Set(publications.map(p => p.year))].sort((a,b) => b - a);
  years.forEach(value => year.add(new Option(value, value)));

  function filter() {
    const terms = search.value.toLowerCase().trim().split(/\s+/);
    const matches = publications.filter(p => {
      if (year.value && p.year !== Number(year.value)) return false;
      if (type.value && p.type !== type.value) return false;
      const text = [p.title, ...p.authors, p.journal, p.doi, p.type, p.year].join(" ").toLowerCase();
      return terms.every(term => text.includes(term));
    });
    status.textContent = matches.length + (matches.length === 1 ? " record" : " records");
    reset.hidden = !(year.value || type.value || search.value);
    list.replaceChildren(...matches.map(renderPaper));
    if (!matches.length) {
      list.append(element("p", "No matches. Try a different search or clear the filters.", "empty"));
    }
  }
  form.addEventListener("submit", event => event.preventDefault());
  form.addEventListener("input", filter);
  reset.addEventListener("click", () => {
    form.reset();
    filter();
    search.focus();
  });
  filter();
} else if (document.querySelector(".hero")) {
  const sections = document.querySelectorAll("main > section");
  const links = nav.querySelectorAll("a:not(.btn)");
  function setActive() {
    let active = 0;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top < 150) active = i;
    });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) active = -1;
    links.forEach((link, i) => {
      if (i === active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", setActive, { passive: true });
  setActive();

  const areas = {
    planning: {
      title: "Transmission Planning",
      description: "A transmission line can carry more power in some weather conditions than in others. My work examines how seasonal conditions and equipment outages affect the capacity planners can count on when connecting new generation and large loads.",
      papers: ["10.48550/arXiv.2611.08614", "10.20944/preprints202610.2691.v1", "10.1109/pesgm51994.2024.10688870"]
    },
    stability: {
      title: "Power System Stability",
      description: "After a disturbance, power flows can oscillate across a wide area. I study how to measure those oscillations and detect early signs of instability, even when sensors produce noisy or incomplete data.",
      papers: ["10.1109/pesgm52009.2025.11225386", "10.1016/j.segan.2025.102029", "10.1109/pesgm51994.2024.10688880"]
    },
    storage: {
      title: "Energy Storage & Resilience",
      description: "Where should a utility place a battery to reduce peak demand or help restore service after a storm? I study how the location, size, and operation of storage affect reliability in distribution networks.",
      papers: ["10.1109/tsg.2025.3526778", "10.1016/j.est.2024.112305", "10.1109/pesgm51994.2024.10688751"]
    }
  };
  const byDoi = doi => publications.find(p => p.doi === doi);
  const selected = [
    "10.48550/arXiv.2611.08614",
    "10.1109/tpwrs.2026.3733885",
    "10.1109/tsg.2026.3677352"
  ].map(byDoi);
  list.replaceChildren(...selected.sort((a, b) => b.year - a.year).map(renderPaper));
  const dialog = document.querySelector("dialog");
  document.querySelectorAll(".area").forEach(button => {
    button.addEventListener("click", () => {
      const area = areas[button.dataset.area];
      dialog.querySelector("h2").textContent = area.title;
      dialog.querySelector("p").textContent = area.description;
      dialog.querySelector(".related").replaceChildren(...area.papers.map(doi => publicationLink(byDoi(doi))));
      dialog.showModal();
    });
  });
  dialog.querySelector(".close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    const box = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom)) dialog.close();
  });
}

const activities = document.querySelector(".activities");
if (activities) {
  const talks = activities.querySelector("#talks");
  const filters = talks.querySelector(".talk-filters");
  const role = filters.querySelector("#role");
  const year = filters.querySelector("#talk-year");
  const reset = talks.querySelector(".result-bar button");
  const status = talks.querySelector('[role="status"]');
  const events = Array.from(talks.querySelectorAll("[data-role]"));
  const eventYear = item => item.querySelector("time").dateTime.slice(0, 4);
  const years = [...new Set(events.map(eventYear))].sort().reverse();
  years.forEach(y => year.add(new Option(y, y)));

  function filterTalks() {
    let count = 0;
    for (const item of events) {
      const hasRole = !role.value || item.dataset.role.split(" ").includes(role.value);
      item.hidden = !hasRole || (year.value && eventYear(item) !== year.value);
      if (!item.hidden) count++;
    }
    status.textContent = count === 0 ? "No matches. Try another year or role."
      : count + (count === 1 ? " engagement" : " engagements");
    reset.hidden = !(role.value || year.value);
  }
  filters.hidden = false;
  filters.addEventListener("change", filterTalks);
  reset.addEventListener("click", () => {
    role.value = year.value = "";
    filterTalks();
    role.focus();
  });
  filterTalks();

  const jumps = activities.querySelector(".activity-jumps");
  const items = [...jumps.querySelectorAll("a")].map(link => ({
    link, section: document.querySelector(link.hash)
  }));
  function highlightSection() {
    const top = jumps.getBoundingClientRect().bottom + 60;
    const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
    const active = atEnd ? items.at(-1) : items.findLast(item => item.section.getBoundingClientRect().top <= top) || items[0];
    for (const item of items) {
      if (item === active) item.link.setAttribute("aria-current", "location");
      else item.link.removeAttribute("aria-current");
    }
  }
  window.addEventListener("scroll", highlightSection, { passive: true });
  highlightSection();
}
