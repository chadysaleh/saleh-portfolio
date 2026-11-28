// ---------- Projects ----------
const projectsGrid = document.querySelector("#projects .projects-grid");

function renderProjects() {
  if (!Array.isArray(projects) || projects.length === 0) {
    projectsGrid.innerHTML = '<p class="tagline">No projects yet — add some in js/projects.js.</p>';
    return;
  }

  projectsGrid.innerHTML = "";

  projects.forEach((project) => {
    const card = document.createElement("a");
    card.className = "project-card";
    card.href = project.link || "#";

    const img = document.createElement("img");
    img.src = project.logo || project.image;
    img.alt = project.title;
    img.loading = "lazy";
    if (project.logo) img.classList.add("is-logo");

    const body = document.createElement("div");
    body.className = "card-body";

    const title = document.createElement("h2");
    title.textContent = project.title;

    const desc = document.createElement("p");
    desc.textContent = project.description;

    body.appendChild(title);
    body.appendChild(desc);

    if (project.tags && project.tags.length) {
      const tags = document.createElement("div");
      tags.className = "card-tags";
      project.tags.forEach((tag) => {
        const span = document.createElement("span");
        span.textContent = tag;
        tags.appendChild(span);
      });
      body.appendChild(tags);
    }

    card.appendChild(img);
    card.appendChild(body);
    projectsGrid.appendChild(card);
  });
}

// ---------- Certificates ----------
const certGroupsEl = document.querySelector(".cert-groups");

function renderCertificates() {
  if (typeof certificateGroups === "undefined" || !certificateGroups.length) {
    return;
  }

  certificateGroups.forEach((group) => {
    const section = document.createElement("section");
    section.className = "cert-column";

    const header = document.createElement("div");
    header.className = "cert-column-head";

    const heading = document.createElement("h2");
    heading.className = "cert-group-title";
    heading.textContent = group.category;

    const count = document.createElement("span");
    count.className = "cert-count";
    count.textContent = group.items.length;

    header.appendChild(heading);
    header.appendChild(count);
    section.appendChild(header);

    const list = document.createElement("div");
    list.className = "cert-list";

    group.items.forEach((cert) => {
      const card = document.createElement("article");
      card.className = "cert-card";

      const issuer = document.createElement("div");
      issuer.className = "cert-issuer";

      if (cert.logo) {
        const logo = document.createElement("img");
        logo.className = "cert-logo";
        logo.src = cert.logo;
        logo.alt = cert.issuer;
        logo.loading = "lazy";
        issuer.appendChild(logo);
      }

      const issuerName = document.createElement("span");
      issuerName.textContent = cert.issuer;
      issuer.appendChild(issuerName);

      const title = document.createElement("h3");
      title.className = "cert-title";
      title.textContent = cert.title;

      card.appendChild(issuer);
      card.appendChild(title);

      const metaParts = [];
      if (cert.date) metaParts.push(cert.date);
      if (cert.expiry) metaParts.push(cert.expiry);
      if (metaParts.length) {
        const meta = document.createElement("p");
        meta.className = "cert-meta";
        meta.textContent = metaParts.join(" · ");
        card.appendChild(meta);
      }

      if (cert.credentialId) {
        const cid = document.createElement("p");
        cid.className = "cert-id";
        cid.textContent = "Credential ID: " + cert.credentialId;
        card.appendChild(cid);
      }

      list.appendChild(card);
    });

    section.appendChild(list);
    certGroupsEl.appendChild(section);
  });
}

// ---------- Education ----------
const eduGrid = document.querySelector(".edu-grid");

function renderEducation() {
  if (typeof education === "undefined" || !education.length) {
    return;
  }

  education.forEach((entry) => {
    const card = document.createElement("article");
    card.className = "edu-card";

    const school = document.createElement("div");
    school.className = "edu-school";

    if (entry.logo) {
      const logo = document.createElement("img");
      logo.className = "edu-logo";
      logo.src = entry.logo;
      logo.alt = entry.school;
      logo.loading = "lazy";
      school.appendChild(logo);
    }

    const schoolName = document.createElement("span");
    schoolName.textContent = entry.school;
    school.appendChild(schoolName);

    const degree = document.createElement("h3");
    degree.className = "edu-degree";
    degree.textContent = entry.degree;

    card.appendChild(school);
    card.appendChild(degree);
    eduGrid.appendChild(card);
  });
}

// ---------- Experience ----------
const experienceList = document.querySelector(".experience-list");

function renderExperience() {
  if (typeof experience === "undefined" || !experience.length) {
    return;
  }

  experience.forEach((job) => {
    const item = document.createElement("article");
    item.className = "exp-item";

    const role = document.createElement("h3");
    role.className = "exp-role";
    role.textContent = job.role;

    const company = document.createElement("div");
    company.className = "exp-company";

    if (job.logo) {
      const logo = document.createElement("img");
      logo.className = "exp-logo";
      logo.src = job.logo;
      logo.alt = job.company;
      logo.loading = "lazy";
      company.appendChild(logo);
    }

    const companyText = document.createElement("span");
    companyText.textContent = job.company + (job.type ? " · " + job.type : "");
    company.appendChild(companyText);

    item.appendChild(role);
    item.appendChild(company);

    if (job.period) {
      const period = document.createElement("p");
      period.className = "exp-meta";
      period.textContent = job.period;
      item.appendChild(period);
    }

    if (job.location) {
      const location = document.createElement("p");
      location.className = "exp-meta";
      location.textContent = job.location;
      item.appendChild(location);
    }

    if (job.bullets && job.bullets.length) {
      const list = document.createElement("ul");
      list.className = "exp-bullets";
      job.bullets.forEach((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        list.appendChild(li);
      });
      item.appendChild(list);
    }

    experienceList.appendChild(item);
  });
}

// ---------- Tabs ----------
function initTabs() {
  const tabs = document.querySelectorAll(".tab");
  const panels = document.querySelectorAll(".panel");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.target;

      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });

      panels.forEach((panel) => {
        panel.classList.toggle("is-active", panel.id === target);
      });
    });
  });
}

function setYear() {
  const el = document.getElementById("year");
  if (el) el.textContent = new Date().getFullYear();
}

renderProjects();
renderCertificates();
renderEducation();
renderExperience();
initTabs();
setYear();
