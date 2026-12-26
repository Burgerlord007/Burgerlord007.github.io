(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const STORAGE_KEY = "portfolio_preferred_lang";
  let currentLang = getInitialLang();
  let currentFilter = "all";
  let copyTimer = null;

  function getInitialLang() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "th" || saved === "en") return saved;
    } catch (_) {
      // Ignore storage errors in restricted environments
    }
    return DATA.defaultLang === "en" ? "en" : "th";
  }

  function safeUrl(url, fallback) {
    if (typeof url !== "string") return fallback || "#";
    const trimmed = url.trim();
    if (
      trimmed.startsWith("https://") ||
      trimmed.startsWith("http://") ||
      trimmed.startsWith("mailto:") ||
      trimmed.startsWith("#") ||
      trimmed.startsWith("assets/")
    ) {
      return trimmed;
    }
    return fallback || "#";
  }

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el && typeof text === "string") {
      el.textContent = text;
    }
  }

  function setButtonLabel(id, text) {
    const el = document.getElementById(id);
    if (!el || typeof text !== "string") return;
    const span = el.querySelector("span");
    if (span) {
      span.textContent = text;
    } else {
      el.textContent = text;
    }
  }

  function createIconSvg(type) {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");

    if (type === "external") {
      svg.setAttribute("fill", "none");
      svg.setAttribute("stroke", "currentColor");
      svg.setAttribute("stroke-width", "2.2");
      const p1 = document.createElementNS(svgNS, "path");
      p1.setAttribute("d", "M14 4h6v6M10 14 20 4M20 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5");
      svg.appendChild(p1);
    } else {
      svg.setAttribute("fill", "currentColor");
      const p = document.createElementNS(svgNS, "path");
      p.setAttribute(
        "d",
        "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.56 9.56 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"
      );
      svg.appendChild(p);
    }

    return svg;
  }

  function renderFacts(facts) {
    const list = document.getElementById("hero-facts");
    if (!list) return;
    list.replaceChildren();

    facts.forEach(function (fact) {
      const li = document.createElement("li");
      li.className = "fact-card";

      const valueEl = document.createElement("span");
      valueEl.className = "fact-value";
      valueEl.textContent = fact.value;

      const labelEl = document.createElement("span");
      labelEl.className = "fact-label";
      labelEl.textContent = fact.label;

      li.append(valueEl, labelEl);
      list.appendChild(li);
    });
  }

  function renderFilters(projectsData) {
    const bar = document.getElementById("project-filters");
    if (!bar) return;
    bar.replaceChildren();

    const categories = new Set(projectsData.items.map(function (item) {
      return item.category;
    }));
    if (projectsData.items.length <= 1 || categories.size <= 1) {
      bar.hidden = true;
      currentFilter = "all";
      return;
    }

    bar.hidden = false;
    projectsData.filters.forEach(function (filter) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-btn";
      btn.dataset.filter = filter.id;
      btn.setAttribute("aria-pressed", String(currentFilter === filter.id));
      btn.textContent = filter.label;

      btn.addEventListener("click", function () {
        currentFilter = filter.id;
        renderFilters(DATA[currentLang].projects);
        renderProjects(DATA[currentLang].projects);
      });

      bar.appendChild(btn);
    });
  }

  function renderProjects(projectsData) {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;
    grid.replaceChildren();

    const filtered = projectsData.items.filter(function (item) {
      return currentFilter === "all" || item.category === currentFilter;
    });

    grid.classList.toggle("is-single", filtered.length === 1);

    filtered.forEach(function (project) {
      const card = document.createElement("article");
      card.className = "project-card";

      // Thumbnail
      const thumb = document.createElement("div");
      thumb.className = "project-thumb";
      const img = document.createElement("img");
      img.src = safeUrl(project.image, "assets/project-clinic.svg");
      img.alt = project.imageAlt || project.title;
      img.loading = "lazy";
      img.width = 640;
      img.height = 360;
      thumb.appendChild(img);

      // Card Body
      const body = document.createElement("div");
      body.className = "project-body";

      const meta = document.createElement("div");
      meta.className = "project-meta";
      const year = document.createElement("span");
      year.className = "project-year";
      year.textContent = project.year;
      meta.appendChild(year);

      const title = document.createElement("h3");
      title.className = "project-title";
      title.textContent = project.title;

      const summary = document.createElement("p");
      summary.className = "project-summary";
      summary.textContent = project.summary;

      const role = document.createElement("p");
      role.className = "project-role";
      const roleStrong = document.createElement("strong");
      roleStrong.textContent = projectsData.roleLabel + " ";
      role.append(roleStrong, document.createTextNode(project.role));

      // Tech Tags
      const tagList = document.createElement("ul");
      tagList.className = "tag-list";
      project.tags.forEach(function (tag) {
        const tagItem = document.createElement("li");
        tagItem.className = "tag-item";
        tagItem.textContent = tag;
        tagList.appendChild(tagItem);
      });

      // Action Buttons (skip any link intentionally left empty in data.js)
      const actions = document.createElement("div");
      actions.className = "project-actions";

      if (project.demoUrl && project.demoUrl.trim()) {
        const demoLink = document.createElement("a");
        demoLink.className = "btn btn-primary";
        demoLink.href = safeUrl(project.demoUrl, "#");
        demoLink.target = "_blank";
        demoLink.rel = "noopener noreferrer";
        demoLink.append(createIconSvg("external"), document.createTextNode(projectsData.demoButton));
        actions.appendChild(demoLink);
      }

      if (project.codeUrl && project.codeUrl.trim()) {
        const codeLink = document.createElement("a");
        codeLink.className = "btn btn-secondary";
        codeLink.href = safeUrl(project.codeUrl, "#");
        codeLink.target = "_blank";
        codeLink.rel = "noopener noreferrer";
        codeLink.append(createIconSvg("github"), document.createTextNode(projectsData.codeButton));
        actions.appendChild(codeLink);
      }
      body.append(meta, title, summary, role, tagList, actions);
      card.append(thumb, body);
      grid.appendChild(card);
    });
  }

  function renderSkills(skillsData) {
    const grid = document.getElementById("skills-grid");
    if (!grid) return;
    grid.replaceChildren();

    skillsData.groups.forEach(function (group) {
      const card = document.createElement("article");
      card.className = "skill-card";

      const title = document.createElement("h3");
      title.className = "skill-card-title";
      title.textContent = group.title;

      const desc = document.createElement("p");
      desc.className = "skill-card-desc";
      desc.textContent = group.description;

      const list = document.createElement("ul");
      list.className = "skill-list";

      group.items.forEach(function (skillName) {
        const li = document.createElement("li");
        const dot = document.createElement("span");
        dot.className = "skill-bullet";
        dot.setAttribute("aria-hidden", "true");
        li.append(dot, document.createTextNode(skillName));
        list.appendChild(li);
      });

      card.append(title, desc, list);
      grid.appendChild(card);
    });
  }

  function renderExperience(expData) {
    const list = document.getElementById("experience-list");
    if (!list) return;
    list.replaceChildren();

    expData.items.forEach(function (entry) {
      const li = document.createElement("li");
      li.className = "timeline-item";

      const header = document.createElement("div");
      header.className = "timeline-header";

      const role = document.createElement("h3");
      role.className = "timeline-role";
      role.textContent = entry.role;

      const period = document.createElement("span");
      period.className = "timeline-period";
      period.textContent = entry.period;

      header.append(role, period);

      const org = document.createElement("p");
      org.className = "timeline-org";
      org.textContent = entry.organization;

      const details = document.createElement("p");
      details.className = "timeline-details";
      details.textContent = entry.details;

      li.append(header, org, details);
      list.appendChild(li);
    });
  }

  function renderPage(lang) {
    const t = DATA[lang];
    const profile = DATA.profile;
    if (!t || !profile) return;

    document.documentElement.lang = lang;
    document.title = t.pageTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t.pageDescription);

    // Header & Nav
    setText("skip-link", t.skipToContent);
    setText("brand-name", t.brandName);
    setText("brand-role", t.brandRoleShort);
    setText("nav-projects", t.nav.projects);
    setText("nav-skills", t.nav.skills);
    setText("nav-experience", t.nav.experience);
    setText("nav-contact", t.nav.contact);

    const langToggle = document.getElementById("lang-toggle");
    if (langToggle) {
      langToggle.setAttribute("aria-label", t.langSwitchAria);
      setText("lang-toggle-text", t.langSwitchLabel);
    }

    updateMenuLabel();

    // Hero
    setText("hero-status", t.hero.statusBadge);
    setText("hero-greeting", t.hero.greeting);
    setText("hero-name", t.hero.name);
    setText("hero-role", t.hero.role);
    setText("hero-summary", t.hero.summary);
    setButtonLabel("hero-primary-cta", t.hero.primaryCta);
    setButtonLabel("hero-secondary-cta", t.hero.secondaryCta);
    setButtonLabel("hero-github-cta", t.hero.githubCta);

    const heroGithub = document.getElementById("hero-github-cta");
    if (heroGithub) heroGithub.href = safeUrl(profile.githubUrl, "#");

    const avatarImg = document.getElementById("hero-avatar");
    if (avatarImg) {
      avatarImg.src = safeUrl(profile.avatar, "assets/avatar.svg");
      avatarImg.alt = t.hero.avatarAlt;
      avatarImg.onerror = function () {
        this.onerror = null;
        this.src = "assets/avatar.svg";
      };
    }

    renderFacts(t.hero.quickFacts);

    // Sections
    setText("projects-title", t.projects.sectionTitle);
    setText("projects-subtitle", t.projects.sectionSubtitle);
    renderFilters(t.projects);
    renderProjects(t.projects);

    setText("skills-title", t.skills.sectionTitle);
    setText("skills-subtitle", t.skills.sectionSubtitle);
    renderSkills(t.skills);

    setText("experience-title", t.experience.sectionTitle);
    setText("experience-subtitle", t.experience.sectionSubtitle);
    renderExperience(t.experience);

    // Contact
    setText("contact-title", t.contact.sectionTitle);
    setText("contact-subtitle", t.contact.sectionSubtitle);
    setText("contact-email-text", profile.email);
    setButtonLabel("contact-email-btn", t.contact.emailLabel);
    setButtonLabel("copy-email-btn", t.contact.copyEmailLabel);
    setButtonLabel("contact-github-btn", t.contact.githubLabel);
    setButtonLabel("contact-linkedin-btn", t.contact.linkedinLabel);
    setButtonLabel("contact-resume-btn", t.contact.resumeLabel);

    const emailBtn = document.getElementById("contact-email-btn");
    if (emailBtn) emailBtn.href = "mailto:" + profile.email;

    const githubBtn = document.getElementById("contact-github-btn");
    if (githubBtn) githubBtn.href = safeUrl(profile.githubUrl, "#");

    const linkedinBtn = document.getElementById("contact-linkedin-btn");
    if (linkedinBtn) {
      if (profile.linkedinUrl && profile.linkedinUrl.trim()) {
        linkedinBtn.hidden = false;
        linkedinBtn.href = safeUrl(profile.linkedinUrl, "#");
      } else {
        linkedinBtn.hidden = true;
      }
    }

    const resumeBtn = document.getElementById("contact-resume-btn");
    if (resumeBtn) {
      if (profile.resumeUrl && profile.resumeUrl.trim()) {
        resumeBtn.hidden = false;
        const safeResume = safeUrl(profile.resumeUrl, "#contact");
        resumeBtn.href = safeResume;
        if (safeResume.endsWith(".pdf")) {
          resumeBtn.setAttribute("target", "_blank");
          resumeBtn.setAttribute("rel", "noopener noreferrer");
        } else {
          resumeBtn.removeAttribute("target");
          resumeBtn.removeAttribute("rel");
        }
      } else {
        resumeBtn.hidden = true;
      }
    }

    // Footer
    const year = new Date().getFullYear();
    setText("footer-copyright", "© " + year + " " + t.footer.copyrightName);
    setText("footer-note", t.footer.note);
    setButtonLabel("back-to-top", t.footer.backToTop);
  }

  function updateMenuLabel() {
    const nav = document.getElementById("main-nav");
    const menuBtn = document.getElementById("menu-toggle");
    if (!nav || !menuBtn) return;
    const isOpen = nav.classList.contains("is-open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    setText("menu-toggle-text", isOpen ? DATA[currentLang].menuButtonClose : DATA[currentLang].menuButtonOpen);
  }

  function initEvents() {
    // Language Switcher
    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        currentLang = currentLang === "th" ? "en" : "th";
        try {
          window.localStorage.setItem(STORAGE_KEY, currentLang);
        } catch (_) {
          // Ignore storage errors
        }
        renderPage(currentLang);
      });
    }

    // Mobile Menu Toggle
    const menuBtn = document.getElementById("menu-toggle");
    const nav = document.getElementById("main-nav");
    if (menuBtn && nav) {
      menuBtn.addEventListener("click", function () {
        nav.classList.toggle("is-open");
        updateMenuLabel();
      });

      nav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          nav.classList.remove("is-open");
          updateMenuLabel();
        });
      });
    }

    // Copy Email Helper
    const copyBtn = document.getElementById("copy-email-btn");
    const feedback = document.getElementById("copy-feedback");
    if (copyBtn && feedback) {
      copyBtn.addEventListener("click", function () {
        const email = DATA.profile.email;
        const done = function () {
          feedback.textContent = DATA[currentLang].contact.copyEmailSuccess;
          if (copyTimer) window.clearTimeout(copyTimer);
          copyTimer = window.setTimeout(function () {
            feedback.textContent = "";
          }, 3500);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(done).catch(function () {
            fallbackCopy(email);
            done();
          });
        } else {
          fallbackCopy(email);
          done();
        }
      });
    }
  }

  function fallbackCopy(text) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
    } catch (_) {
      // Ignore fallback errors
    }
    document.body.removeChild(area);
  }

  initEvents();
  renderPage(currentLang);
})();
