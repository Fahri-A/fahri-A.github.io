(function () {
  "use strict";

  const PROFILE = window.CV_PROFILE;
  if (!PROFILE) return;

  const { meta, content } = PROFILE;

  // Application state
  const state = {
    lang: getSavedValue("cv-lang", ["en", "id"], "en"),
    theme: getSavedValue("cv-theme", ["dark", "light"], "dark"),
    expFilter: "all",
    skillQuery: "",
    githubRepos: null, // null = loading, [] = empty, array = loaded, false = error/offline
  };

  // Inline SVG icon library (zero external icon font dependency)
  const ICONS = {
    shield:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    crosshair:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><line x1="22" y1="12" x2="18" y2="12"/><line x1="6" y1="12" x2="2" y2="12"/><line x1="12" y1="6" x2="12" y2="2"/><line x1="12" y1="22" x2="12" y2="18"/></svg>',
    bug:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="14" x="8" y="6" rx="4"/><path d="m19 7-3 2"/><path d="m5 7 3 2"/><path d="m19 19-3-2"/><path d="m5 19 3-2"/><path d="M20 13h-4"/><path d="M4 13h4"/><path d="m10 4 1 2"/><path d="m14 4-1 2"/></svg>',
    activity:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
    globe:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    radar:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19.07 4.93A10 10 0 0 0 6.99 3.34"/><path d="M4 6h.01"/><path d="M2.29 9.62A10 10 0 1 0 21.31 8.35"/><path d="M16.24 7.76A6 6 0 1 0 8.23 16.67"/><path d="M12 18h.01"/><path d="M17.99 11.66A6 6 0 0 1 15.77 16.67"/><circle cx="12" cy="12" r="2"/><path d="m13.41 10.59 5.66-5.66"/></svg>',
    "file-text":
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
    "git-branch":
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></svg>',
    "check-circle":
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    terminal:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
    wrench:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    layers:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    mail:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>',
    github:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11.02 11.02 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>',
    whatsapp:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
    award:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
    external:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="14" height="14"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>',
  };

  function getSavedValue(key, allowed, fallback) {
    try {
      const value = localStorage.getItem(key);
      if (allowed.includes(value)) return value;
    } catch (_) {}
    return fallback;
  }

  function saveValue(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (_) {}
  }

  function $(id) {
    return document.getElementById(id);
  }

  function setText(id, text) {
    const el = $(id);
    if (el) el.textContent = text;
  }

  function buildWhatsAppUrl(message) {
    return `https://wa.me/${meta.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  // 3-Tier Profile Photo Loader:
  // 1) Local file (./assets/profile.jpg) -> 2) GitHub Avatar -> 3) FA Monogram
  function initProfilePhoto() {
    const frame = $("avatar-frame");
    const img = $("profile-photo");
    const monogram = $("avatar-monogram");
    if (!frame || !img) return;

    if (monogram) monogram.textContent = meta.initials || "FA";

    const sources = [];
    if (meta.photoLocal) sources.push(meta.photoLocal);
    if (meta.useGitHubAvatarFallback && meta.githubUsername) {
      sources.push(`https://github.com/${encodeURIComponent(meta.githubUsername)}.png?size=240`);
    }

    let attempt = 0;

    function tryNext() {
      if (attempt >= sources.length) {
        frame.classList.add("show-monogram");
        return;
      }
      img.src = sources[attempt];
      attempt += 1;
    }

    img.addEventListener("load", () => {
      if (img.naturalWidth > 0) {
        frame.classList.remove("show-monogram");
      } else {
        tryNext();
      }
    });

    img.addEventListener("error", tryNext);
    tryNext();
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    saveValue("cv-theme", theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "light" ? "#F8FAFC" : "#070B12");
    }
  }

  function showToast(message) {
    const toast = $("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  function renderAll() {
    const t = content[state.lang];
    document.documentElement.lang = state.lang;
    document.title = t.pageTitle;

    // Update language toggle buttons
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === state.lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    // Update static i18n data attributes (navigation & buttons)
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const path = el.dataset.i18n.split(".");
      let val = t;
      for (const seg of path) val = val && val[seg];
      if (typeof val === "string") el.textContent = val;
    });

    // Print contact header
    setText(
      "print-meta",
      `${meta.location}  |  ${meta.email}  |  WhatsApp: ${meta.whatsappDisplay}  |  ${meta.linkedinDisplay}  |  ${meta.githubDisplay}`
    );

    // HERO
    setText("hero-status", t.hero.statusBadge);
    setText("hero-name", meta.name);
    setText("hero-lead", t.hero.lead);

    const rolesEl = $("hero-roles");
    if (rolesEl) {
      rolesEl.innerHTML = "";
      t.hero.roles.forEach((role) => {
        const span = document.createElement("span");
        span.className = "role-chip";
        span.textContent = role;
        rolesEl.appendChild(span);
      });
    }

    const waBtn = $("cta-whatsapp");
    if (waBtn) waBtn.href = buildWhatsAppUrl(t.hero.whatsappPrefill);
    setText("cta-whatsapp-label", t.hero.ctaWhatsApp);

    const emailBtn = $("cta-email");
    if (emailBtn) emailBtn.href = `mailto:${meta.email}`;
    setText("cta-email-label", t.hero.ctaEmail);
    setText("copy-email-label", t.hero.ctaCopyEmail);

    // Social verified links
    const socialsEl = $("hero-socials");
    if (socialsEl) {
      const links = [
        { icon: "linkedin", label: meta.linkedinDisplay, href: meta.linkedinUrl },
        { icon: "github", label: meta.githubDisplay, href: meta.githubUrl },
        { icon: "award", label: meta.certificationDisplay, href: meta.certificationUrl },
      ];
      socialsEl.innerHTML = "";
      links.forEach((item) => {
        const a = document.createElement("a");
        a.className = "social-pill";
        a.href = item.href;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.innerHTML = ICONS[item.icon] || "";
        const span = document.createElement("span");
        span.textContent = item.label;
        a.appendChild(span);
        socialsEl.appendChild(a);
      });
    }

    // Dossier Card
    setText("dossier-label", t.hero.dossierLabel);
    setText("dossier-name", meta.name);
    setText("dossier-location", meta.location);
    setText("dossier-cert-label", t.hero.ctaCredentials);
    const dossierCertLink = $("dossier-cert-link");
    if (dossierCertLink) dossierCertLink.href = meta.certificationUrl;

    const metricsEl = $("hero-metrics");
    if (metricsEl) {
      metricsEl.innerHTML = "";
      t.hero.metrics.forEach((m) => {
        const box = document.createElement("div");
        box.className = "metric-box";
        const val = document.createElement("span");
        val.className = "metric-value";
        val.textContent = m.value;
        const lbl = document.createElement("span");
        lbl.className = "metric-label";
        lbl.textContent = m.label;
        box.append(val, lbl);
        metricsEl.appendChild(box);
      });
    }

    setText("focus-label", t.hero.focusLabel);
    const focusTagsEl = $("focus-tags");
    if (focusTagsEl) {
      focusTagsEl.innerHTML = "";
      t.hero.focusTags.forEach((tag) => {
        const el = document.createElement("span");
        el.className = "focus-tag";
        el.textContent = tag;
        focusTagsEl.appendChild(el);
      });
    }

    // 01. SUMMARY & COMPETENCIES
    setText("summary-eyebrow", t.sections.summaryEyebrow);
    setText("summary-title", t.sections.summaryTitle);
    setText("summary-text", t.sections.summaryText);
    setText("competencies-subtitle", t.sections.competenciesSubtitle);

    const compGrid = $("competencies-grid");
    if (compGrid) {
      compGrid.innerHTML = "";
      t.competencies.forEach((item) => {
        const card = document.createElement("article");
        card.className = "competency-card";

        const iconWrap = document.createElement("div");
        iconWrap.className = "competency-icon";
        iconWrap.setAttribute("aria-hidden", "true");
        iconWrap.innerHTML = ICONS[item.icon] || ICONS.shield;

        const body = document.createElement("div");
        const h4 = document.createElement("h4");
        h4.textContent = item.title;
        const p = document.createElement("p");
        p.textContent = item.desc;
        body.append(h4, p);

        card.append(iconWrap, body);
        compGrid.appendChild(card);
      });
    }

    // 02. EXPERIENCE
    setText("experience-eyebrow", t.sections.experienceEyebrow);
    setText("experience-title", t.sections.experienceTitle);
    setText("experience-filter-label", t.sections.experienceFilterLabel);
    renderExperienceFilters(t);
    renderExperienceTimeline(t);

    // 03. ACHIEVEMENTS
    setText("achievements-eyebrow", t.sections.achievementsEyebrow);
    setText("achievements-title", t.sections.achievementsTitle);
    const achGrid = $("achievements-grid");
    if (achGrid) {
      achGrid.innerHTML = "";
      t.achievements.forEach((ach) => {
        const card = document.createElement("article");
        card.className = "achievement-card";

        const top = document.createElement("div");
        top.className = "achievement-top";

        const badge = document.createElement("span");
        badge.className = "achievement-badge";
        badge.textContent = ach.badge;

        const metric = document.createElement("span");
        metric.className = "achievement-metric";
        metric.textContent = ach.metric;

        top.append(badge, metric);

        const h3 = document.createElement("h3");
        h3.textContent = ach.title;

        const p = document.createElement("p");
        p.textContent = ach.desc;

        card.append(top, h3, p);
        achGrid.appendChild(card);
      });
    }

    // 04. SKILLS
    setText("skills-eyebrow", t.sections.skillsEyebrow);
    setText("skills-title", t.sections.skillsTitle);
    const skillInput = $("skill-search");
    if (skillInput) {
      skillInput.placeholder = t.sections.skillsSearchPlaceholder;
      skillInput.value = state.skillQuery;
    }
    setText("skills-empty", t.sections.skillsNoMatch);
    renderSkills(t);

    // 05. EDUCATION, CERTIFICATIONS, ADDITIONAL & GITHUB
    setText("education-eyebrow", t.sections.educationEyebrow);
    setText("education-title", t.sections.educationTitle);
    setText("education-sub", t.sections.educationSub);
    setText("certifications-sub", t.sections.certificationsSub);
    setText("additional-sub", t.sections.additionalSub);
    setText("github-sub", t.sections.githubSub);
    setText("github-handle", `@${meta.githubUsername} • ${meta.githubDisplay}`);
    setText("github-profile-btn-label", t.sections.githubViewProfile);

    const ghBtn = $("github-profile-btn");
    if (ghBtn) ghBtn.href = meta.githubUrl;

    const eduList = $("education-list");
    if (eduList) {
      eduList.innerHTML = "";
      t.education.forEach((edu) => {
        const item = document.createElement("article");
        item.className = "edu-item";

        const top = document.createElement("div");
        top.className = "edu-top";

        const deg = document.createElement("h4");
        deg.className = "edu-degree";
        deg.textContent = edu.degree;

        const period = document.createElement("span");
        period.className = "edu-period";
        period.textContent = edu.period;

        top.append(deg, period);

        const inst = document.createElement("p");
        inst.className = "edu-institution";
        inst.textContent = edu.institution;

        const detail = document.createElement("p");
        detail.className = "edu-detail";
        detail.textContent = edu.detail;

        item.append(top, inst, detail);
        eduList.appendChild(item);
      });
    }

    const certList = $("certifications-list");
    if (certList) {
      certList.innerHTML = "";
      t.certifications.forEach((cert) => {
        const item = document.createElement("div");
        item.className = "cert-item";

        const title = document.createElement("strong");
        title.textContent = cert.title;

        const issuer = document.createElement("span");
        issuer.textContent = cert.issuer;

        const link = document.createElement("a");
        link.className = "cert-link";
        link.href = cert.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        const linkText = document.createElement("span");
        linkText.textContent = cert.linkLabel;
        link.appendChild(linkText);
        link.insertAdjacentHTML("beforeend", ICONS.external);

        item.append(title, issuer, link);
        certList.appendChild(item);
      });
    }

    const addList = $("additional-list");
    if (addList) {
      addList.innerHTML = "";
      t.additionalInfo.forEach((row) => {
        const wrap = document.createElement("div");
        wrap.className = "info-row";
        const dt = document.createElement("dt");
        dt.textContent = row.label;
        const dd = document.createElement("dd");
        dd.textContent = row.value;
        wrap.append(dt, dd);
        addList.appendChild(wrap);
      });
    }

    renderGitHubRepos(t);

    // 06. CONTACT & FOOTER
    setText("contact-eyebrow", t.sections.contactEyebrow);
    setText("contact-title", t.sections.contactTitle);
    setText("contact-subtitle", t.sections.contactSubtitle);
    setText("footer-year", String(new Date().getFullYear()));
    setText("footer-note", t.sections.footerNote);

    const channelsEl = $("contact-channels");
    if (channelsEl) {
      const channels = [
        {
          icon: "whatsapp",
          label: "WhatsApp",
          value: meta.whatsappDisplay,
          href: buildWhatsAppUrl(t.hero.whatsappPrefill),
          external: true,
        },
        {
          icon: "mail",
          label: "Email",
          value: meta.email,
          href: `mailto:${meta.email}`,
          external: false,
        },
        {
          icon: "linkedin",
          label: "LinkedIn",
          value: meta.linkedinDisplay,
          href: meta.linkedinUrl,
          external: true,
        },
        {
          icon: "github",
          label: "GitHub",
          value: meta.githubDisplay,
          href: meta.githubUrl,
          external: true,
        },
      ];

      channelsEl.innerHTML = "";
      channels.forEach((ch) => {
        const a = document.createElement("a");
        a.className = "contact-tile";
        a.href = ch.href;
        if (ch.external) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }

        const icon = document.createElement("span");
        icon.className = "contact-tile-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.innerHTML = ICONS[ch.icon] || "";

        const textWrap = document.createElement("span");
        textWrap.className = "contact-tile-text";
        const sm = document.createElement("small");
        sm.textContent = ch.label;
        const st = document.createElement("strong");
        st.textContent = ch.value;
        textWrap.append(sm, st);

        a.append(icon, textWrap);
        channelsEl.appendChild(a);
      });
    }
  }

  function renderExperienceFilters(t) {
    const container = $("experience-filters");
    if (!container) return;
    container.innerHTML = "";

    t.sections.filters.forEach((f) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-pill" + (state.expFilter === f.id ? " is-active" : "");
      btn.textContent = f.label;
      btn.setAttribute("aria-pressed", String(state.expFilter === f.id));
      btn.addEventListener("click", () => {
        state.expFilter = f.id;
        renderExperienceFilters(content[state.lang]);
        renderExperienceTimeline(content[state.lang]);
      });
      container.appendChild(btn);
    });
  }

  function renderExperienceTimeline(t) {
    const timeline = $("experience-timeline");
    if (!timeline) return;
    timeline.innerHTML = "";

    t.experience.forEach((job) => {
      if (state.expFilter !== "all" && !job.filterable) return;

      const card = document.createElement("article");
      card.className = "exp-card";

      const header = document.createElement("div");
      header.className = "exp-header";

      const titleWrap = document.createElement("div");
      const h3 = document.createElement("h3");
      h3.className = "exp-role";
      h3.textContent = job.role;

      const compRow = document.createElement("div");
      compRow.className = "exp-company-row";
      const comp = document.createElement("span");
      comp.className = "exp-company";
      comp.textContent = job.company;
      const dot = document.createElement("span");
      dot.className = "exp-sector";
      dot.textContent = `• ${job.sector}`;
      compRow.append(comp, dot);

      titleWrap.append(h3, compRow);

      const period = document.createElement("span");
      period.className = "exp-period" + (job.current ? " is-current" : "");
      period.textContent = job.period;

      header.append(titleWrap, period);

      const list = document.createElement("ul");
      list.className = "exp-list";

      job.highlights.forEach((hl) => {
        const li = document.createElement("li");
        li.className = "exp-item";
        const isVisible =
          !job.filterable || state.expFilter === "all" || hl.category === state.expFilter;
        li.hidden = !isVisible;

        const tag = document.createElement("span");
        tag.className = "exp-tag";
        tag.textContent = hl.tag;

        const text = document.createElement("span");
        text.textContent = hl.text;

        li.append(tag, text);
        list.appendChild(li);
      });

      card.append(header, list);
      timeline.appendChild(card);
    });
  }

  function renderSkills(t) {
    const grid = $("skills-grid");
    const emptyEl = $("skills-empty");
    if (!grid) return;

    const query = state.skillQuery.trim().toLowerCase();
    grid.innerHTML = "";
    let visibleGroups = 0;

    t.skills.forEach((group) => {
      const groupMatches = group.category.toLowerCase().includes(query);
      const matchedItems = group.items.filter((item) => item.toLowerCase().includes(query));
      const showGroup = !query || groupMatches || matchedItems.length > 0;

      const card = document.createElement("article");
      card.className = "skill-card";
      card.hidden = !showGroup;

      if (showGroup) visibleGroups += 1;

      const head = document.createElement("div");
      head.className = "skill-card-head";

      const icon = document.createElement("span");
      icon.className = "skill-card-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.innerHTML = ICONS[group.icon] || ICONS.layers;

      const h3 = document.createElement("h3");
      h3.textContent = group.category;

      head.append(icon, h3);

      const chips = document.createElement("div");
      chips.className = "skill-chips";

      group.items.forEach((skillName) => {
        const chip = document.createElement("span");
        const isExactMatch = Boolean(query) && skillName.toLowerCase().includes(query);
        chip.className = "skill-chip" + (isExactMatch ? " is-match" : "");
        chip.textContent = skillName;
        chips.appendChild(chip);
      });

      card.append(head, chips);
      grid.appendChild(card);
    });

    if (emptyEl) {
      emptyEl.hidden = visibleGroups > 0;
    }
  }

  function renderGitHubRepos(t) {
    const container = $("github-repos");
    if (!container) return;
    container.innerHTML = "";
    container.classList.toggle(
      "is-single",
      Array.isArray(state.githubRepos) && state.githubRepos.length === 1
    );

    if (state.githubRepos === null) {
      const p = document.createElement("p");
      p.className = "github-status-msg";
      p.textContent = t.sections.githubLoading;
      container.appendChild(p);
      return;
    }

    if (state.githubRepos === false) {
      const p = document.createElement("p");
      p.className = "github-status-msg";
      p.textContent = t.sections.githubOffline;
      container.appendChild(p);
      return;
    }

    if (state.githubRepos.length === 0) {
      const p = document.createElement("p");
      p.className = "github-status-msg";
      p.textContent = t.sections.githubEmpty;
      container.appendChild(p);
      return;
    }

    state.githubRepos.forEach((repo) => {
      const card = document.createElement("a");
      card.className = "repo-card";
      card.href = repo.html_url;
      card.target = "_blank";
      card.rel = "noopener noreferrer";

      const name = document.createElement("span");
      name.className = "repo-name";
      name.textContent = repo.name;

      const desc = document.createElement("p");
      desc.className = "repo-desc";
      desc.textContent =
        repo.description ||
        (state.lang === "id"
          ? "Repositori publik di profil GitHub Fahri Awaludin."
          : "Public repository on Fahri Awaludin's GitHub profile.");

      const metaRow = document.createElement("div");
      metaRow.className = "repo-meta";

      if (repo.language) {
        const lang = document.createElement("span");
        lang.textContent = repo.language;
        metaRow.appendChild(lang);
      }

      const stars = document.createElement("span");
      stars.textContent = `★ ${repo.stargazers_count || 0}`;
      metaRow.appendChild(stars);

      const updated = document.createElement("span");
      const d = new Date(repo.updated_at);
      if (!Number.isNaN(d.getTime())) {
        updated.textContent = d.toLocaleDateString(state.lang === "id" ? "id-ID" : "en-US", {
          year: "numeric",
          month: "short",
        });
        metaRow.appendChild(updated);
      }

      card.append(name, desc, metaRow);
      container.appendChild(card);
    });
  }

  async function fetchGitHubRepos() {
    if (!meta.githubUsername) {
      state.githubRepos = false;
      renderGitHubRepos(content[state.lang]);
      return;
    }

    try {
      const url = `https://api.github.com/users/${encodeURIComponent(meta.githubUsername)}/repos?sort=updated&per_page=6`;
      const response = await fetch(url, { headers: { Accept: "application/vnd.github+json" } });
      if (!response.ok) throw new Error("GitHub API unavailable");
      const repos = await response.json();
      if (!Array.isArray(repos)) throw new Error("Unexpected response");

      const originalRepos = repos.filter((r) => !r.fork);
      state.githubRepos = (originalRepos.length > 0 ? originalRepos : repos).slice(0, 4);
    } catch (_) {
      state.githubRepos = false;
    }

    renderGitHubRepos(content[state.lang]);
  }

  function initScrollSpy() {
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".main-nav a[data-nav]");
    if (!("IntersectionObserver" in window) || sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((a) => {
            a.classList.toggle("is-active", a.dataset.nav === id);
          });
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  function bindEvents() {
    // Language toggle
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextLang = btn.dataset.lang;
        if (nextLang !== "en" && nextLang !== "id") return;
        state.lang = nextLang;
        saveValue("cv-lang", nextLang);
        renderAll();
      });
    });

    // Theme toggle
    const themeBtn = $("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        applyTheme(state.theme === "dark" ? "light" : "dark");
      });
    }

    // Print / Save PDF
    const printBtn = $("print-btn");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }

    // Copy email
    const copyBtn = $("copy-email-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(meta.email);
        } catch (_) {
          const temp = document.createElement("textarea");
          temp.value = meta.email;
          temp.style.position = "fixed";
          temp.style.opacity = "0";
          document.body.appendChild(temp);
          temp.select();
          document.execCommand("copy");
          document.body.removeChild(temp);
        }
        showToast(content[state.lang].hero.copiedToast);
      });
    }

    // Technical skill search
    const skillInput = $("skill-search");
    if (skillInput) {
      skillInput.addEventListener("input", (e) => {
        state.skillQuery = e.target.value;
        renderSkills(content[state.lang]);
      });
    }

    // Mobile nav toggle
    const menuBtn = $("mobile-menu-btn");
    const mobileNav = $("mobile-nav");
    if (menuBtn && mobileNav) {
      menuBtn.addEventListener("click", () => {
        const isOpen = !mobileNav.hidden;
        mobileNav.hidden = isOpen;
        menuBtn.setAttribute("aria-expanded", String(!isOpen));
      });
      mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          mobileNav.hidden = true;
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  // Boot
  applyTheme(state.theme);
  initProfilePhoto();
  bindEvents();
  renderAll();
  initScrollSpy();
  fetchGitHubRepos();
})();
