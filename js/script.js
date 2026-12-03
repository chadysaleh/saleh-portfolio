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

// Screenshot viewer: one dialog shared by every gallery. Arrow keys and the buttons
// step through the shots, Escape or a click outside the picture closes it.
const viewer = make("dialog", "viewer");
viewer.setAttribute("aria-label", "Screenshot viewer");
const viewerImg = make("img");
const viewerCaption = make("p", "viewer-caption");
const viewerPrev = make("button", "viewer-btn", "Previous");
const viewerNext = make("button", "viewer-btn", "Next");
const viewerClose = make("button", "viewer-btn", "Close");
[viewerPrev, viewerNext, viewerClose].forEach((b) => (b.type = "button"));
const viewerBar = make("div", "viewer-bar");
viewerBar.append(viewerPrev, viewerCaption, viewerNext, viewerClose);
viewer.append(viewerImg, viewerBar);
document.body.append(viewer);

let viewerShots = [];
let viewerAt = 0;
function showShot(i) {
  viewerAt = (i + viewerShots.length) % viewerShots.length;
  const shot = viewerShots[viewerAt];
  viewerImg.src = shot.full;
  viewerImg.alt = shot.caption;
  viewerCaption.textContent = shot.caption + "  (" + (viewerAt + 1) + " of " + viewerShots.length + ")";
}
viewerPrev.addEventListener("click", () => showShot(viewerAt - 1));
viewerNext.addEventListener("click", () => showShot(viewerAt + 1));
viewerClose.addEventListener("click", () => viewer.close());
viewer.addEventListener("click", (e) => { if (e.target === viewer) viewer.close(); });
viewer.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") showShot(viewerAt - 1);
  if (e.key === "ArrowRight") showShot(viewerAt + 1);
});

// A project's screenshots: collapsed under the description, grouped by area.
// Pictures only start loading the first time the section opens.
function gallery(project) {
  const all = project.gallery.flatMap((g) => g.shots.map(([file, caption]) => ({ caption, full: project.folder + file, thumb: project.folder + "thumbs/" + file })));
  const rows = project.gallery.map((group) => {
    const row = make("div", "shot-group");
    row.append(make("div", "muted", group.name));
    const grid = make("div", "shot-grid");
    group.shots.forEach(([file, caption]) => {
      const shot = all.find((s) => s.full === project.folder + file);
      const thumb = make("button", "thumb");
      thumb.type = "button";
      thumb.setAttribute("aria-label", "View larger: " + caption);
      const img = make("img");
      img.alt = caption;
      img.width = 800;
      img.height = 500;
      img.dataset.src = shot.thumb;
      thumb.append(img);
      thumb.addEventListener("click", () => {
        viewerShots = all;
        showShot(all.indexOf(shot));
        viewer.showModal();
      });
      grid.append(thumb);
    });
    row.append(grid);
    return row;
  });
  const content = make("div", "shots-list");
  content.append(...rows);
  const box = dropdown("Screenshots", all.length + " screens", content, rows);
  box.classList.add("shots");
  let loaded = false;
  box.querySelector(".drop-toggle").addEventListener("click", () => {
    if (loaded) return;
    loaded = true;
    box.querySelectorAll("img[data-src]").forEach((img) => (img.src = img.dataset.src));
  });
  return box;
}

projects.forEach((p) => {
  const item = entry(p.title, p.description);
  if (p.gallery) item.append(gallery(p));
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

education.forEach((e) => byId("education-list").append(entry(e.school, e.degree.split(" - ")[1])));

// One certificate; those with a verification link get a clickable title
function certEntry(cert, showIssuer) {
  const date = (cert.date || "").replace("Issued ", "");
  const item = entry(cert.title, [showIssuer && cert.issuer, date].filter(Boolean).join(", "));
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
