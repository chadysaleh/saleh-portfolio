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
  item.append(make("div", "", name), make("div", "muted", detail));
  return item;
}

const byId = (id) => document.getElementById(id);

projects.forEach((p) => byId("work-list").append(entry(p.title, p.description)));

// Roles with bullet points open on click
experience.forEach((job) => {
  const detail = job.company + ", " + job.period.split(" · ")[0];
  if (!job.bullets.length) {
    byId("experience-list").append(entry(job.role, detail));
    return;
  }
  const item = make("details", "item");
  const summary = make("summary");
  summary.append(make("span", "name", job.role), make("div", "muted", detail));
  const list = make("ul");
  job.bullets.forEach((text) => list.append(make("li", "", text)));
  item.append(summary, list);
  byId("experience-list").append(item);
});

education.forEach((e) => byId("education-list").append(entry(e.school, e.degree.split(" - ")[1])));

// One certificate; those with a verification link get a clickable title
function certEntry(cert, showIssuer) {
  const date = cert.date.replace("Issued ", "");
  const item = entry(cert.title, [showIssuer && cert.issuer, date].filter(Boolean).join(", "));
  if (cert.url) {
    const link = make("a", "", cert.title + "\u00a0↗");
    link.href = cert.url;
    link.target = "_blank";
    link.rel = "noopener";
    item.firstChild.replaceChildren(link);
  }
  return item;
}

// Several certificates from one place, collapsed into a dropdown.
// The list slides open and its rows fade in one after another (see .cert-set in the CSS).
function certDropdown(set) {
  const box = make("div", "item cert-set");
  const toggle = make("button", "cert-toggle");
  toggle.type = "button";
  toggle.setAttribute("aria-expanded", "false");
  const detail = [set.issuer, set.items.length + " certificates"].filter(Boolean).join(", ");
  toggle.append(make("span", "name", set.title), make("span", "muted", detail));
  const body = make("div", "cert-body");
  const list = make("div");
  set.items.forEach((cert, i) => {
    const row = certEntry(cert, false);
    row.style.setProperty("--i", i);
    list.append(row);
  });
  body.append(list);
  box.append(toggle, body);
  toggle.addEventListener("click", () => toggle.setAttribute("aria-expanded", String(box.classList.toggle("open"))));
  return box;
}

certificateGroups.forEach((group) => {
  const column = make("div");
  column.append(make("h2", "strong item", group.category));
  group.items.forEach((cert) => column.append(cert.items ? certDropdown(cert) : certEntry(cert, true)));
  byId("certificate-list").append(column);
});

// Light / dark button. A choice that differs from the device setting is remembered;
// choosing the device setting goes back to following it.
const root = document.documentElement;
byId("theme").addEventListener("click", () => {
  const dark = root.classList.toggle("dark");
  try {
    if (dark === window.matchMedia("(prefers-color-scheme: dark)").matches) localStorage.removeItem("theme");
    else localStorage.setItem("theme", dark ? "dark" : "light");
  } catch (e) {}
});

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
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setConnect(false); });

// Copy the email address; the address reads "Copied" for a moment
const copyButton = byId("copy-email");
let copyTimer;
copyButton.addEventListener("click", () => {
  if (!navigator.clipboard) return;
  navigator.clipboard.writeText(copyButton.dataset.email).then(() => {
    copyButton.parentElement.classList.add("copied");
    byId("copy-status").textContent = "Email copied";
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      copyButton.parentElement.classList.remove("copied");
      byId("copy-status").textContent = "";
    }, 1500);
  }).catch(() => {});
});
