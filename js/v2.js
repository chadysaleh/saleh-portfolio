// Version 2 layout. Reads the same data files as the original page
// (projects, experience, education, certificateGroups) and reuses its project pop-ups.
(function () {
  "use strict";
  var root = document.documentElement;
  var EMAIL = "salehchady1@gmail.com";
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function h(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function a(href, text) {
    var l = h("a", "", text);
    l.href = href;
    if (/^https?:/.test(href) || /\.pdf$/.test(href)) { l.target = "_blank"; l.rel = "noopener"; }
    return l;
  }
  function fade(el, from, to, ms, easing) {
    if (reduced) return Promise.resolve();
    return el.animate([{ opacity: from }, { opacity: to }], { duration: ms, easing: easing, fill: "both" }).finished;
  }

  // ---------- Theme (shares the original page's setting: dark unless light was chosen) ----------
  var themeBtn = h("button", "chip-btn");
  themeBtn.type = "button";
  themeBtn.setAttribute("aria-label", "Toggle theme");
  themeBtn.append(h("span", "icon-light", "☀"), h("span", "icon-dark", "☾"));
  themeBtn.addEventListener("click", function () {
    var dark = root.classList.toggle("dark");
    try { if (dark) localStorage.removeItem("theme"); else localStorage.setItem("theme", "light"); } catch (e) {}
  });

  var back1 = h("button", "chip-btn", "Version 1");
  back1.type = "button";
  back1.dataset.layout = "1";

  // ---------- Header ----------
  var header = h("header");
  var top = h("div", "header-top");
  top.append(back1, themeBtn);
  var tagline = h("p", "tagline");
  tagline.append(
    "Building data pipelines, vision workflows, and internal tools that improve operations. AI Business Associate at Eurocomp Garage. MS in AI Business at ",
    a("https://www.asu.edu/", "Arizona State University"),
    " (GPA 3.9), BS in Economics from the ",
    a("https://www.arizona.edu/", "University of Arizona"),
    "."
  );
  header.append(top, h("h1", "", "Chady Saleh"), tagline);

  // ---------- Accordion rows (one open at a time) ----------
  var rows = [];
  function row(id, label, content) {
    var d = h("details");
    d.id = id;
    var s = h("summary");
    s.append(h("h2", "", label));
    var body = h("div", "details-content");
    body.append(content);
    d.append(s, body);
    s.addEventListener("click", function (e) { e.preventDefault(); toggle(d); });
    rows.push(d);
    return d;
  }
  function closeRow(d) {
    var c = d.querySelector(".details-content");
    if (reduced) { d.open = false; return; }
    var ht = c.offsetHeight;
    c.animate([{ height: ht + "px", overflow: "hidden" }, { height: "0px", overflow: "hidden" }], { duration: 100, easing: "ease-out" })
      .finished.then(function () { d.open = false; });
  }
  function openRow(d) {
    rows.forEach(function (o) { if (o !== d && o.open) closeRow(o); });
    d.open = true;
    var c = d.querySelector(".details-content");
    var go = function () { d.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" }); };
    if (reduced) { go(); return; }
    c.animate([{ height: "0px", overflow: "hidden" }, { height: c.scrollHeight + "px", overflow: "hidden" }], { duration: 100, easing: "ease-out" })
      .finished.then(go);
  }
  function toggle(d) { if (d.open) closeRow(d); else openRow(d); }

  // About: three short paragraphs; the links open the matching row
  function rowLink(id, text) {
    var l = h("a", "", text);
    l.href = "#" + id;
    l.addEventListener("click", function (e) { e.preventDefault(); openRow(document.getElementById(id)); });
    return l;
  }
  var about = h("div");
  var p1 = h("p");
  p1.append("I build tools that take manual work out of operations. I finished a Master’s in AI Business at Arizona State University with a 3.9 GPA, after a Bachelor’s in Economics at the University of Arizona.");
  var p2 = h("p");
  p2.append(
    "These days I’m the AI Business Associate at Eurocomp Garage, building the shop’s ",
    rowLink("projects", "tools"),
    ": vehicle intake with computer vision, parts search across many suppliers, and repair-order autofill. Before that I held AI and data ",
    rowLink("experience", "roles"),
    " in healthcare, dental revenue cycle, and finance, across the US and the UAE."
  );
  var p3 = h("p", "", "Right now I’m focused on practical AI: agents, vision, and automation that give operations teams their time back.");
  about.append(p1, p2, p3);

  // Experience: year range on the left, role, company, then the bullets
  function years(period) {
    var p = period.split(" · ")[0].split(" - ");
    var y = function (s) { var m = s && s.match(/\d{4}/); return m ? m[0] : "now"; };
    var s = y(p[0]), e = p[1] ? y(p[1]) : s;
    return s === e ? s : s + "–" + e;
  }
  function bullet(text) {
    var li = h("li");
    var m = text.match(/^([^:.]{3,60}):\s+([\s\S]*)$/);
    if (m && m[1].split(" ").length <= 5) li.append(h("strong", "", m[1] + ":"), " " + m[2]);
    else li.textContent = text;
    return li;
  }
  function careerItem(date, title, sub, lines, bullets) {
    var item = h("div", "career-item");
    var meta = h("div", "career-meta");
    meta.append(h("span", "career-date", date));
    var d = h("div", "career-details");
    d.append(h("span", "career-title", title), h("h3", "", sub));
    (lines || []).forEach(function (t) { d.append(h("p", "", t)); });
    if (bullets && bullets.length) {
      var ul = h("ul");
      bullets.forEach(function (b) { ul.append(bullet(b)); });
      d.append(ul);
    }
    item.append(meta, d);
    return item;
  }
  var expList = h("div");
  experience.forEach(function (j) { expList.append(careerItem(years(j.period), j.role, j.company, [], j.bullets)); });

  // Projects: one row per company; opens the original pop-up board
  var projList = h("div", "project-list");
  var boards = projects.filter(function (p) { return p.items; });
  boards.forEach(function (p, i) {
    var b = h("button", "project-item");
    b.type = "button";
    b.setAttribute("aria-haspopup", "dialog");
    b.append(
      h("strong", "", p.title),
      h("span", "", p.items.map(function (it) { return typeof it === "string" ? it : it.name; }).join(" · "))
    );
    b.addEventListener("click", function () {
      var opens = document.querySelectorAll("#work-list .shots-open");
      if (opens[i]) opens[i].click();
    });
    projList.append(b);
  });

  // Study
  var studyList = h("div");
  education.forEach(function (e) {
    var parts = e.degree.split(" - ")[1].split(" · ");
    var m = (parts[1] || "").match(/\d{4}/);
    var item = careerItem(m ? m[0] : "", e.school, parts[0], parts.slice(2), []);
    studyList.append(item);
  });

  // Certificates, grouped by category
  var certs = h("div");
  function certRow(c, sub) {
    var r = c.url ? h("a", "project-item") : h("div", "project-item");
    if (c.url) { r.href = c.url; r.target = "_blank"; r.rel = "noopener"; }
    r.append(h("strong", "", c.title + (c.url ? " ↗" : "")), h("span", "", sub));
    return r;
  }
  certificateGroups.forEach(function (g) {
    certs.append(h("div", "cert-cat", g.category));
    var list = h("div", "project-list");
    g.items.forEach(function (c) {
      if (c.items) {
        var r = h("div", "project-item");
        r.append(h("strong", "", c.title), h("span", "", [c.issuer, c.items.length + " certificates"].filter(Boolean).join(", ")));
        var ul = h("ul", "cert-sub");
        c.items.forEach(function (s) {
          var li = h("li");
          li.append(s.url ? a(s.url, s.title) : document.createTextNode(s.title));
          ul.append(li);
        });
        r.append(ul);
        list.append(r);
      } else {
        list.append(certRow(c, c.issuer || ""));
      }
    });
    certs.append(list);
  });

  var main = h("main");
  main.append(
    row("about", "About", about),
    row("experience", "Experience", expList),
    row("projects", "Projects", projList),
    row("study", "Study", studyList),
    row("certificates", "Certificates", certs)
  );

  // ---------- Help button, footer ----------
  var helpBtn = h("button", "help-trigger", "How I can help");
  helpBtn.type = "button";
  var footer = h("footer");
  footer.append(
    a("https://www.linkedin.com/in/chady-saleh/", "LinkedIn"),
    a("https://github.com/chadysaleh", "GitHub"),
    a("mailto:" + EMAIL, "Email"),
    a("Chady-Saleh-Resume.pdf", "Resume")
  );
  var page = h("div", "page");
  page.id = "v2-page";
  page.append(header, main, helpBtn, footer);

  // ---------- "How I can help": replaces the page, closes with the arrow or Escape ----------
  var things = [
    ["Data & AI pipelines", "Turning large, messy records into pipelines and agents that find revenue and cut manual review."],
    ["Vision & automation", "Camera and document workflows that replace retyping: VINs, invoices and estimates straight into the system."],
    ["Internal tools", "Web apps and dashboards for operations teams: parts search, live financials, customer follow-ups."]
  ];
  var help = h("div", "help-view");
  help.hidden = true;
  var backBtn = h("button", "help-back", "←");
  backBtn.type = "button";
  backBtn.setAttribute("aria-label", "Go back");
  var sub = h("p", "help-subtitle");
  sub.setAttribute("aria-live", "polite");
  var chips = things.map(function (t) {
    var b = h("button", "help-btn", t[0]);
    b.type = "button";
    b.setAttribute("aria-pressed", "false");
    var show = function () { sub.textContent = t[1]; sub.style.opacity = "1"; };
    b.addEventListener("mouseenter", show);
    b.addEventListener("focus", show);
    b.addEventListener("mouseleave", function () { if (!chips.some(function (c) { return c.getAttribute("aria-pressed") === "true"; })) sub.style.opacity = "0"; });
    b.addEventListener("click", function () {
      chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c === b)); });
      show();
    });
    return b;
  });
  var buttons = h("div", "help-buttons");
  buttons.append.apply(buttons, chips);
  var contact = a("mailto:" + EMAIL, "Contact me");
  contact.className = "help-contact";
  var content = h("div", "help-content");
  content.append(h("h2", "help-title", "3 things I can help with"), buttons, sub, contact);
  help.append(backBtn, content);

  function openHelp() {
    window.scrollTo(0, 0);
    fade(page, 1, 0, 250, "ease-out").then(function () {
      page.hidden = true;
      help.hidden = false;
      backBtn.focus();
      return fade(help, 0, 1, 250, "ease-in");
    });
  }
  function closeHelp() {
    if (help.hidden) return;
    fade(help, 1, 0, 250, "ease-out").then(function () {
      help.hidden = true;
      page.hidden = false;
      chips.forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
      sub.style.opacity = "0";
      helpBtn.focus();
      return fade(page, 0, 1, 250, "ease-in");
    });
  }
  helpBtn.addEventListener("click", openHelp);
  backBtn.addEventListener("click", closeHelp);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !help.hidden) closeHelp(); });

  // ---------- Mount, deep links ----------
  var mountPoint = h("div");
  mountPoint.id = "v2";
  mountPoint.append(page, help);
  document.body.append(mountPoint);

  function fromHash() {
    var d = location.hash && document.getElementById(location.hash.slice(1));
    if (d && rows.indexOf(d) > -1) openRow(d);
  }
  window.addEventListener("hashchange", fromHash);
  fromHash();

  root.classList.add("v2-ready");
})();
