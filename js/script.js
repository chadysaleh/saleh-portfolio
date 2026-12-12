// Builds the page from the data files in this folder.
function make(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

// A name with a grey line under it
function entry(name, detail) {
  const item = make("div", "item");
  item.append(make("h3", "title", name), make("div", "muted", detail));
  return item;
}

const byId = (id) => document.getElementById(id);

// A name and grey line that expand on click. The panel slides open and its rows
// fade in one after another (see .drop in the CSS).
let dropCount = 0;
function dropdown(name, detail, content, rows) {
  const box = make("div", "item drop");
  const toggle = make("button", "drop-toggle");
  toggle.type = "button";
  toggle.setAttribute("aria-expanded", "false");
  toggle.append(make("span", "name", name), make("span", "muted", detail));
  const heading = make("h3", "title");
  heading.append(toggle);
  const body = make("div", "drop-body");
  body.id = "drop-" + ++dropCount;
  toggle.setAttribute("aria-controls", body.id);
  const clip = make("div");
  rows.forEach((row, i) => {
    row.classList.add("drop-row");
    row.style.setProperty("--i", i);
  });
  clip.append(content);
  body.append(clip);
  box.append(heading, body);
  toggle.addEventListener("click", () => toggle.setAttribute("aria-expanded", String(box.classList.toggle("open"))));
  return box;
}

// Screenshot gallery: one pop-up shared by every project. Section tabs across the top,
// the large screenshot in the middle, a strip of thumbnails to jump to any screen.
// Arrow keys or swiping step through; Escape, the close button or a click outside closes it.
const gal = {
  dialog: make("dialog", "gallery"),
  title: make("h2", "g-title"),
  tabs: make("div", "g-tabs"),
  close: make("button", "g-close"),
  stage: make("div", "g-stage"),
  img: make("img", "g-img"),
  prev: make("button", "g-arrow g-prev"),
  next: make("button", "g-arrow g-next"),
  caption: make("p", "g-caption"),
  strip: make("div", "g-strip"),
  shots: [],
  at: 0,
  trigger: null,
};
(() => {
  const g = gal;
  g.dialog.setAttribute("aria-labelledby", "g-title");
  g.title.id = "g-title";
  [g.close, g.prev, g.next].forEach((b) => (b.type = "button"));
  g.close.setAttribute("aria-label", "Close screenshots");
  g.close.textContent = "×";
  g.prev.setAttribute("aria-label", "Previous screenshot");
  g.next.setAttribute("aria-label", "Next screenshot");
  g.prev.textContent = "‹";
  g.next.textContent = "›";
  g.caption.setAttribute("aria-live", "polite");
  const head = make("div", "g-head");
  head.append(g.title, g.tabs, g.close);
  g.stage.append(g.prev, g.img, g.next);
  const panel = make("div", "g-panel");
  panel.append(head, g.stage, g.caption, g.strip);
  g.dialog.append(panel);
  document.body.append(g.dialog);

  g.prev.addEventListener("click", () => showShot(g.at - 1));
  g.next.addEventListener("click", () => showShot(g.at + 1));
  g.close.addEventListener("click", () => g.dialog.close());
  g.dialog.addEventListener("click", (e) => { if (e.target === g.dialog) g.dialog.close(); });
  g.dialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); showShot(g.at - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); showShot(g.at + 1); }
  });
  g.dialog.addEventListener("close", () => {
    if (!document.querySelector("dialog.board[open]")) document.documentElement.classList.remove("no-scroll");
    if (g.trigger) g.trigger.focus();
  });
  // Swipe left or right on the picture (touch screens)
  let startX = null;
  g.stage.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
  g.stage.addEventListener("touchend", (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    startX = null;
    if (Math.abs(dx) > 40) showShot(g.at + (dx < 0 ? 1 : -1));
  });
})();

function showShot(i) {
  const g = gal;
  g.at = (i + g.shots.length) % g.shots.length;
  const shot = g.shots[g.at];
  g.img.src = shot.full;
  g.img.alt = shot.caption;
  g.caption.textContent = shot.caption + " · " + (g.at + 1) + " / " + g.shots.length;
  [...g.tabs.children].forEach((t) => t.setAttribute("aria-current", String(t.dataset.group === shot.group)));
  [...g.strip.children].forEach((t, n) => t.setAttribute("aria-current", String(n === g.at)));
  // Keep the current thumbnail and section tab in view (the rows scroll sideways on phones)
  const centre = (row, el) => row.scrollTo({ left: el.offsetLeft - row.clientWidth / 2 + el.offsetWidth / 2, behavior: "smooth" });
  centre(g.strip, g.strip.children[g.at]);
  centre(g.tabs, [...g.tabs.children].find((t) => t.dataset.group === shot.group));
  // Fetch the neighbours so the next step is instant
  [g.at - 1, g.at + 1].forEach((n) => { new Image().src = g.shots[(n + g.shots.length) % g.shots.length].full; });
}

function openGallery(project, shots, trigger) {
  const g = gal;
  g.shots = shots;
  g.trigger = trigger;
  g.title.textContent = project.title;
  g.tabs.replaceChildren(...project.gallery.map((group) => {
    const tab = make("button", "g-tab", group.name);
    tab.type = "button";
    tab.dataset.group = group.name;
    tab.addEventListener("click", () => showShot(shots.findIndex((s) => s.group === group.name)));
    return tab;
  }));
  g.strip.replaceChildren(...shots.map((shot, n) => {
    const thumb = make("button", "g-thumb");
    thumb.type = "button";
    thumb.setAttribute("aria-label", "Screenshot " + (n + 1) + ": " + shot.caption);
    const img = make("img");
    img.src = shot.thumb;
    img.alt = "";
    thumb.append(img);
    thumb.addEventListener("click", () => showShot(n));
    return thumb;
  }));
  document.documentElement.classList.add("no-scroll");
  g.dialog.showModal();
  g.close.focus();
  showShot(0);
}

// A project's screenshots: one line under the description that opens the gallery
function screenshots(project) {
  const shots = project.gallery.flatMap((group) => group.shots.map(([file, caption]) => ({
    group: group.name, caption, full: project.folder + file, thumb: project.folder + "thumbs/" + file,
  })));
  const button = make("button", "shots-open");
  button.type = "button";
  button.setAttribute("aria-haspopup", "dialog");
  button.append(make("span", "name", "Screenshots"), make("span", "muted", shots.length + " screens"));
  button.addEventListener("click", () => openGallery(project, shots, button));
  return button;
}

// A link to the running app, opened in a new tab
function demoLink(project) {
  const link = make("a", "shots-link");
  link.href = project.demo;
  link.target = "_blank";
  link.rel = "noopener";
  link.append(make("span", "name", "Live demo"), make("span", "sr-only", " (opens in a new tab)"));
  return link;
}

// A company with several named projects: one line on the page opens a pop-up board with a
// card per project. A card with a write-up expands in place when clicked (summary, Screenshots,
// sections); a plain-text project shows as a "Coming soon" card.
function boardEntry(p) {
  const dialog = make("dialog", "board");
  dialog.setAttribute("aria-labelledby", "b-title");
  const title = make("h2", "g-title", p.title);
  title.id = "b-title";
  if (p.note) title.append(make("span", "muted g-note", p.note));
  const close = make("button", "g-close", "\u00d7");
  close.type = "button";
  close.setAttribute("aria-label", "Close " + p.title);
  const head = make("div", "g-head");
  head.append(title, close);
  const kanban = make("div", p.even ? "kanban even" : "kanban");
  const cards = p.items.map((it) => {
    const card = make("div", "k-card");
    if (typeof it === "string") {
      card.classList.add("k-soon");
      card.append(make("h3", "k-name", it), make("div", "muted k-note", "Coming soon"));
      return card;
    }
    const toggle = make("button", "k-head");
    toggle.type = "button";
    toggle.setAttribute("aria-expanded", "false");
    toggle.append(make("span", "k-name", it.name));
    const body = make("div", "k-body");
    if (it.tagline) body.append(make("div", "k-tagline", it.tagline));
    if (it.summary) body.append(make("div", "muted proj", it.summary));
    if (it.gallery) {
      const row = make("div", "shots");
      row.append(screenshots({ title: it.name, folder: it.folder, gallery: it.gallery }));
      body.append(row);
      // A few small, non-clickable previews to tempt a click on Screenshots
      if (it.preview) {
        const strip = make("div", "previews");
        strip.setAttribute("aria-hidden", "true");
        it.preview.forEach((file) => {
          const img = make("img");
          img.src = it.folder + "thumbs/" + file;
          img.alt = "";
          img.loading = "lazy";
          img.draggable = false;
          strip.append(img);
        });
        row.append(strip);
      }
    }
    if (it.demo) {
      const row = make("div", "shots");
      row.append(demoLink(it));
      body.append(row);
    }
    // PDFs open in a new tab, in the browser's own viewer, so they scroll normally
    (it.docs || []).forEach((d) => {
      const row = make("div", "shots");
      const link = make("a", "shots-link");
      link.href = d.file;
      link.target = "_blank";
      link.rel = "noopener";
      link.append(make("span", "name", d.name), make("span", "sr-only", " (PDF, opens in a new tab)"));
      row.append(link);
      body.append(row);
    });
    (it.sections || []).forEach((sec) => {
      const block = make("div", "proj");
      block.append(make("div", "proj-head", sec.heading));
      if (sec.text) block.append(make("div", "muted", sec.text));
      if (sec.list) {
        const ul = make("ul", "bullets");
        ul.append(...sec.list.map((t) => make("li", "", t)));
        block.append(ul);
      }
      body.append(block);
    });
    body.id = "k-" + ++dropCount;
    toggle.setAttribute("aria-controls", body.id);
    toggle.addEventListener("click", () => toggle.setAttribute("aria-expanded", String(card.classList.toggle("open"))));
    // Open from the start: fewer clicks. Each card can still be collapsed.
    card.classList.add("open");
    toggle.setAttribute("aria-expanded", "true");
    card.append(toggle, body);
    return card;
  });
  kanban.append(...cards);
  const panel = make("div", "b-panel");
  panel.append(head, kanban);
  dialog.append(panel);
  document.body.append(dialog);

  const item = make("div", "item");
  const heading = make("h3", "title");
  const open = make("button", "shots-open");
  open.type = "button";
  open.setAttribute("aria-haspopup", "dialog");
  open.append(make("span", "name", p.title), make("span", "muted", p.items.length + (p.items.length === 1 ? " project" : " projects")));
  heading.append(open);
  item.append(heading);
  open.addEventListener("click", () => { document.documentElement.classList.add("no-scroll"); dialog.showModal(); close.focus(); });
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => { document.documentElement.classList.remove("no-scroll"); open.focus(); });
  return item;
}

projects.forEach((p) => {
  if (p.items) {
    byId("work-list").append(boardEntry(p));
    return;
  }
  const item = entry(p.title, p.description);
  if (p.gallery) {
    const row = make("div", "shots");
    row.append(screenshots(p));
    item.append(row);
  }
  if (p.demo) {
    const row = make("div", "shots");
    row.append(demoLink(p));
    item.append(row);
  }
  byId("work-list").append(item);
});

// Roles with bullet points open on click
experience.forEach((job) => {
  const detail = job.company + ", " + job.period.split(" · ")[0];
  if (!job.bullets.length) {
    byId("experience-list").append(entry(job.role, detail));
    return;
  }
  const rows = job.bullets.map((text) => make("li", "", text));
  const list = make("ul", "bullets");
  list.append(...rows);
  byId("experience-list").append(dropdown(job.role, detail, list, rows));
});

// Degree on the first grey line, date and GPA on a second one, so the column stays narrow
education.forEach((e) => {
  const [degree, ...rest] = e.degree.split(" - ")[1].split(" \u00b7 ");
  const item = entry(e.school, degree);
  if (rest.length) item.append(make("div", "muted", rest.join(" \u00b7 ")));
  byId("education-list").append(item);
});

// One certificate; those with a verification link get a clickable title
function certEntry(cert, showIssuer) {
  // Dates stay in the data file but are not shown
  const item = entry(cert.title, showIssuer ? cert.issuer : "");
  if (!showIssuer) item.lastChild.remove();
  if (cert.url) {
    const link = make("a");
    const arrow = make("span", "", "↗");
    arrow.setAttribute("aria-hidden", "true");
    link.append(document.createTextNode(cert.title + "\u00a0"), arrow, make("span", "sr-only", " (opens in a new tab)"));
    link.href = cert.url;
    link.target = "_blank";
    link.rel = "noopener";
    item.firstChild.replaceChildren(link);
  }
  return item;
}

// Several certificates from one place, collapsed into a dropdown
function certDropdown(set) {
  const rows = set.items.map((cert) => certEntry(cert, false));
  const list = make("div", "cert-list");
  list.append(...rows);
  const detail = [set.issuer, set.items.length + " certificates"].filter(Boolean).join(", ");
  return dropdown(set.title, detail, list, rows);
}

certificateGroups.forEach((group) => {
  const column = make("div");
  column.append(make("h3", "strong item", group.category));
  group.items.forEach((cert) => column.append(cert.items ? certDropdown(cert) : certEntry(cert, true)));
  byId("certificate-list").append(column);
});

// Light / dark button. Dark is the default; choosing light is remembered,
// and choosing dark again goes back to the default.
const root = document.documentElement;
byId("theme").addEventListener("click", () => {
  const dark = root.classList.toggle("dark");
  byId("theme").setAttribute("aria-pressed", String(dark));
  try {
    if (dark) localStorage.removeItem("theme");
    else localStorage.setItem("theme", "light");
  } catch (e) {}
});

byId("theme").setAttribute("aria-pressed", String(root.classList.contains("dark")));

byId("year").textContent = new Date().getFullYear();

// Connect box: opens on click, closes on outside click or Escape
const connectButton = byId("connect-button");
const connectBox = byId("connect-box");
function setConnect(open) {
  connectBox.classList.toggle("open", open);
  connectButton.setAttribute("aria-expanded", String(open));
}
connectButton.addEventListener("click", () => setConnect(!connectBox.classList.contains("open")));
document.addEventListener("click", (e) => { if (!e.target.closest(".connect")) setConnect(false); });
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (connectBox.contains(document.activeElement)) connectButton.focus();
  setConnect(false);
});
// Close when keyboard focus moves out of the Connect area (no relatedTarget = mouse/touch, leave alone)
const connectArea = connectButton.closest(".connect");
connectArea.addEventListener("focusout", (e) => {
  if (e.relatedTarget && !connectArea.contains(e.relatedTarget)) setConnect(false);
});

// Copy the email address; the address reads "Copied" for a moment
const copyButton = byId("copy-email");
let copyTimer;
copyButton.addEventListener("click", () => {
  const copyFailed = () => {
    const status = byId("copy-status");
    status.textContent = "Copy failed. The address is " + copyButton.dataset.email;
    const emailLink = copyButton.parentElement.querySelector("a");
    if (emailLink) {
      const range = document.createRange();
      range.selectNodeContents(emailLink);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => { status.textContent = ""; }, 3000);
  };
  if (!navigator.clipboard) { copyFailed(); return; }
  navigator.clipboard.writeText(copyButton.dataset.email).then(() => {
    copyButton.parentElement.classList.add("copied");
    byId("copy-status").textContent = "Email copied";
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      copyButton.parentElement.classList.remove("copied");
      byId("copy-status").textContent = "";
    }, 1500);
  }, copyFailed);
});
