/**
 * Portfolio Interactive Controller
 * Hydrates verified profile data from window.PORTFOLIO_CONFIG, manages theme,
 * scroll indicators, active section highlighting, filters, resume modal/PDF,
 * and client-side JavaScript contact form handling.
 */
(function () {
  const cfg = window.PORTFOLIO_CONFIG || {};

  // -------------------------------------------------------------------------
  // 1. Theme Toggle (Default: Premium Dark)
  // -------------------------------------------------------------------------
  const THEME_KEY = "portfolio-theme-mode";
  const applyTheme = (mode) => {
    const isLight = mode === "light";
    document.body.classList.toggle("light-mode", isLight);
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
      btn.setAttribute("title", isLight ? "Switch to dark theme" : "Switch to light theme");
      btn.innerHTML = isLight
        ? '<i data-lucide="moon" aria-hidden="true"></i>'
        : '<i data-lucide="sun" aria-hidden="true"></i>';
    });
    if (window.lucide) window.lucide.createIcons();
  };

  const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
  applyTheme(savedTheme);

  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = document.body.classList.contains("light-mode") ? "dark" : "light";
      localStorage.setItem(THEME_KEY, next);
      applyTheme(next);
    });
  });

  // -------------------------------------------------------------------------
  // 2. Mobile Navigation Drawer
  // -------------------------------------------------------------------------
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener("click", () => {
      const open = mobileDrawer.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(open));
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("open");
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // -------------------------------------------------------------------------
  // 3. Scroll Progress Bar, Back-to-Top, and Reveal Observer
  // -------------------------------------------------------------------------
  const progressBar = document.getElementById("scroll-progress");
  const backToTopBtn = document.getElementById("back-to-top");

  const updateScrollUI = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      progressBar.style.width = `${pct}%`;
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle("visible", scrollTop > 420);
    }
  };

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Active Section Highlighting for Single-Page Scroll Views
  const sectionTargets = document.querySelectorAll("main section[id]");
  const navSectionLinks = document.querySelectorAll('.nav-link[href^="#"]');
  if (sectionTargets.length > 0 && navSectionLinks.length > 0 && "IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          document.querySelectorAll(`.nav-link[href^="#"]`).forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0.05 }
    );
    sectionTargets.forEach((sec) => sectionObserver.observe(sec));
  }

  // Reveal animations on scroll
  const observeReveals = () => {
    const revealEls = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("in-view"));
      return;
    }
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  };

  // -------------------------------------------------------------------------
  // 4. Hero Typing Role Animation & Profile Hydration
  // -------------------------------------------------------------------------
  const typedEl = document.getElementById("typed-role");
  const roles = cfg.profile?.roles || ["Full Stack Java Developer"];
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (typedEl && roles.length > 0) {
    if (prefersReducedMotion || roles.length === 1) {
      typedEl.textContent = roles[0];
    } else {
      let roleIdx = 0;
      let charIdx = roles[0].length;
      let deleting = true;

      const tick = () => {
        const current = roles[roleIdx];
        if (!deleting) {
          charIdx++;
          typedEl.textContent = current.slice(0, charIdx);
          if (charIdx === current.length) {
            deleting = true;
            setTimeout(tick, 1800);
            return;
          }
          setTimeout(tick, 55);
        } else {
          charIdx--;
          typedEl.textContent = current.slice(0, charIdx);
          if (charIdx === 0) {
            deleting = false;
            roleIdx = (roleIdx + 1) % roles.length;
            setTimeout(tick, 320);
            return;
          }
          setTimeout(tick, 32);
        }
      };
      setTimeout(tick, 1900);
    }
  }

  // Hydrate Hero Profile Stage & Socials without Dummy Links
  const hydrateProfile = () => {
    const eduPeriodEl = document.getElementById("edu-passing-year");
    if (eduPeriodEl && cfg.education?.[0]?.period) {
      eduPeriodEl.innerHTML = `<i data-lucide="calendar" aria-hidden="true"></i> ${escapeHtml(cfg.education[0].period)}`;
    }

    const resumeContactEl = document.getElementById("resume-contact-line");
    if (resumeContactEl) {
      const parts = [
        "B.Tech Computer Science and Engineering",
        "Symbiosis Skills and Professional University",
        "CGPA: 8.3 / 10"
      ];
      if (cfg.contact?.location) parts.push(cfg.contact.location);
      if (cfg.contact?.email) parts.push(cfg.contact.email);
      resumeContactEl.textContent = parts.join(" · ");
    }

    const avatarBox = document.getElementById("avatar-stage-content");
    if (avatarBox) {
      const renderMonogram = () => {
        avatarBox.innerHTML = `
          <div class="avatar-monogram">${escapeHtml(cfg.profile?.initials || "PD")}</div>
          <div class="avatar-caption">${escapeHtml(cfg.profile?.name || "Pratiksha Deshmukh")}</div>
          <div class="avatar-sub">${escapeHtml(cfg.profile?.role || "Full Stack Java Developer")}</div>
          <div class="avatar-stack-chips">
            <span class="chip">Java</span>
            <span class="chip">Spring Boot</span>
            <span class="chip">React.js</span>
            <span class="chip">MySQL</span>
          </div>
        `;
      };

      const rawPhotoUrl = cfg.profile?.photoUrl?.trim();
      if (rawPhotoUrl) {
        const driveMatch = rawPhotoUrl.match(/(?:\/d\/|[?&]id=)([a-zA-Z0-9_-]+)/);
        const candidates = driveMatch
          ? [
              `https://drive.google.com/thumbnail?id=${driveMatch[1]}&sz=w1000`,
              `https://lh3.googleusercontent.com/d/${driveMatch[1]}`
            ]
          : [rawPhotoUrl];

        const img = document.createElement("img");
        img.className = "avatar-photo";
        img.alt = cfg.profile?.name || "Profile photo";
        img.referrerPolicy = "no-referrer";

        let attempt = 0;
        img.addEventListener("error", () => {
          attempt += 1;
          if (attempt < candidates.length) {
            img.src = candidates[attempt];
          } else {
            renderMonogram();
          }
        });

        img.src = candidates[0];
        avatarBox.replaceChildren(img);
      } else {
        renderMonogram();
      }
    }

    const socialContainer = document.getElementById("hero-socials");
    if (socialContainer) {
      socialContainer.innerHTML = [
        renderSocialPill("github", "GitHub", cfg.contact?.github),
        renderSocialPill("linkedin", "LinkedIn", cfg.contact?.linkedin),
        renderSocialPill("mail", "Email", cfg.contact?.email ? `mailto:${cfg.contact.email}` : "")
      ].join("");
    }
  };

  function renderSocialPill(icon, label, url) {
    if (url && url.trim() !== "") {
      const isExternal = !url.startsWith("mailto:");
      const attrs = isExternal ? 'target="_blank" rel="noopener noreferrer"' : "";
      return `<a class="social-pill" href="${escapeHtml(url)}" ${attrs}><i data-lucide="${icon}" aria-hidden="true"></i><span>${label}</span></a>`;
    }
    return `<span class="social-pill is-unconfigured" title="Add your ${label} link in config.js"><i data-lucide="${icon}" aria-hidden="true"></i><span>${label}: Add in config.js</span></span>`;
  }

  // -------------------------------------------------------------------------
  // 5. Render Skills + Interactive Category Filter
  // -------------------------------------------------------------------------
  const skillsGrid = document.getElementById("skills-grid");
  const skillsFilterBar = document.getElementById("skills-filter-bar");

  const renderSkills = (activeCategory = "all") => {
    if (!skillsGrid || !Array.isArray(cfg.skills)) return;
    const filtered =
      activeCategory === "all"
        ? cfg.skills
        : cfg.skills.filter((group) => group.category === activeCategory);

    skillsGrid.innerHTML = filtered
      .map(
        (group) => `
      <article class="glass-card skill-card reveal in-view">
        <div class="skill-card-head">
          <div class="skill-icon-box"><i data-lucide="${escapeHtml(group.icon)}" aria-hidden="true"></i></div>
          <div>
            <h3>${escapeHtml(group.category)}</h3>
            <p>${escapeHtml(group.description)}</p>
          </div>
        </div>
        <div class="skill-items">
          ${group.items
            .map(
              (item) => `
            <div class="skill-badge">
              <strong>${escapeHtml(item.name)}</strong>
              <span>${escapeHtml(item.level)}</span>
            </div>`
            )
            .join("")}
        </div>
      </article>`
      )
      .join("");

    if (window.lucide) window.lucide.createIcons();
  };

  if (skillsFilterBar && Array.isArray(cfg.skills)) {
    const categories = ["all", ...cfg.skills.map((s) => s.category)];
    skillsFilterBar.innerHTML = categories
      .map(
        (cat) => `
      <button type="button" class="filter-pill ${cat === "all" ? "active" : ""}" data-skill-filter="${escapeHtml(cat)}">
        ${cat === "all" ? "All Categories" : escapeHtml(cat)}
      </button>`
      )
      .join("");

    skillsFilterBar.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-skill-filter]");
      if (!btn) return;
      skillsFilterBar.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      renderSkills(btn.dataset.skillFilter);
    });
    renderSkills("all");
  }

  // -------------------------------------------------------------------------
  // 6. Render Projects + Bespoke UI Previews + Filter
  // -------------------------------------------------------------------------
  const projectsGrid = document.getElementById("projects-grid");
  const projectsFilterBar = document.getElementById("projects-filter-bar");

  const renderProjectPreview = (project) => {
    if (project.screenshotUrl) {
      return `<img src="${escapeHtml(project.screenshotUrl)}" alt="${escapeHtml(project.title)} screenshot" loading="lazy" />`;
    }

    if (project.previewType === "farmhouse") {
      return `
        <div class="mockup-window" aria-label="Farm House Booking System interface preview">
          <div class="mockup-bar">
            <div class="mockup-dots"><span></span><span></span><span></span></div>
            <span class="mockup-tag">POST /api/bookings/check-slot</span>
          </div>
          <div class="mockup-body">
            <div class="mockup-row"><span>Greenwood Villa · Check-in Date</span><span class="mockup-pill-ok">Available ✓</span></div>
            <div class="mockup-row"><span>Slot Conflict Guard (Same Date/Time)</span><span class="mockup-pill-warn">Blocked ✕</span></div>
            <div class="mockup-row"><span>Coupon Applied (STAY15) · Payment</span><span class="mockup-pill-ok">Verified</span></div>
          </div>
        </div>`;
    }

    if (project.previewType === "bloodbank") {
      return `
        <div class="mockup-window" aria-label="Blood Bank Management System interface preview">
          <div class="mockup-bar">
            <div class="mockup-dots"><span></span><span></span><span></span></div>
            <span class="mockup-tag">GET /api/donors?group=O-</span>
          </div>
          <div class="mockup-body">
            <div class="mockup-blood-grid">
              <div class="blood-cell">A+<small>Ready</small></div>
              <div class="blood-cell">O-<small>Filter</small></div>
              <div class="blood-cell">B+<small>Ready</small></div>
              <div class="blood-cell">AB+<small>Ready</small></div>
            </div>
            <div class="mockup-row"><span>Donor Registry &amp; Blood Requests</span><span class="mockup-pill-ok">Spring Boot API</span></div>
          </div>
        </div>`;
    }

    return `
      <div class="mockup-window" aria-label="Spam Email Detection System interface preview">
        <div class="mockup-bar">
          <div class="mockup-dots"><span></span><span></span><span></span></div>
          <span class="mockup-tag">TF-IDF + MultinomialNB</span>
        </div>
        <div class="mockup-body">
          <div class="mockup-row"><span>Vectorization</span><span>TF-IDF Features</span></div>
          <div class="mockup-row"><span>Classifier Output</span><span class="mockup-pill-ok">Spam / Legitimate</span></div>
          <div>
            <div style="display:flex;justify-content:space-between;margin-bottom:5px;font-size:0.7rem;">
              <span>Prediction Pipeline</span><span>Streamlit App</span>
            </div>
            <div class="spam-meter-track"><div class="spam-meter-fill"></div></div>
          </div>
        </div>
      </div>`;
  };

  const renderProjectLinkBtn = (url, icon, label, variant = "secondary") => {
    if (url && url.trim() !== "") {
      return `<a class="btn btn-sm btn-${variant}" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer"><i data-lucide="${icon}" aria-hidden="true"></i>${label}</a>`;
    }
    return `<button type="button" class="btn btn-sm btn-secondary is-unconfigured" disabled title="Add real ${label} URL in config.js"><i data-lucide="${icon}" aria-hidden="true"></i>${label} Pending</button>`;
  };

  const renderProjects = (category = "all") => {
    if (!projectsGrid || !Array.isArray(cfg.projects)) return;
    const filtered =
      category === "all"
        ? cfg.projects
        : cfg.projects.filter((p) => p.category === category);

    projectsGrid.innerHTML = filtered
      .map(
        (project) => `
      <article class="glass-card project-card reveal in-view">
        <div class="project-preview">${renderProjectPreview(project)}</div>
        <div class="project-body">
          <span class="project-eyebrow">${escapeHtml(project.featuredBadge)}</span>
          <h3 class="project-title">${escapeHtml(project.title)}</h3>
          <p class="project-summary">${escapeHtml(project.summary)}</p>
          <ul class="project-features">
            ${project.features.map((feat) => `<li>${escapeHtml(feat)}</li>`).join("")}
          </ul>
          <div class="project-stack">
            ${project.stack.map((tech) => `<span class="tech-pill">${escapeHtml(tech)}</span>`).join("")}
          </div>
          <div class="project-actions">
            ${renderProjectLinkBtn(project.githubUrl, "github", "GitHub")}
            ${renderProjectLinkBtn(project.liveUrl, "external-link", "Live Demo", "primary")}
          </div>
        </div>
      </article>`
      )
      .join("");

    if (window.lucide) window.lucide.createIcons();
  };

  if (projectsFilterBar) {
    projectsFilterBar.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-project-filter]");
      if (!btn) return;
      projectsFilterBar.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(btn.dataset.projectFilter);
    });
    renderProjects("all");
  } else if (projectsGrid) {
    renderProjects("all");
  }

  // -------------------------------------------------------------------------
  // 7. Experience & Achievements Tabs (Strictly No Fabricated Items)
  // -------------------------------------------------------------------------
  const achievementsGrid = document.getElementById("achievements-grid");
  const achievementTabs = document.getElementById("achievement-tabs");

  const achievementCategoryLabels = {
    internships: "Internship Experience",
    certifications: "Technical Certifications",
    workshops: "Workshops & Training",
    events: "College Technical Events",
    achievements: "Academic Achievements",
    credentials: "Academic Credentials",
    portfolio: "Portfolio"
  };

  const renderAchievements = (selected = "all") => {
    if (!achievementsGrid || !cfg.experienceAndAchievements) return;
    const data = cfg.experienceAndAchievements;
    const keys = selected === "all" ? Object.keys(achievementCategoryLabels) : [selected];

    const cards = [];
    keys.forEach((key) => {
      const list = Array.isArray(data[key]) ? data[key] : [];
      if (list.length > 0) {
        list.forEach((item) => {
          const credentialUrl = item.credentialUrl || item.letterUrl;
          const driveFileId = credentialUrl?.match(/\/file\/d\/([^/?]+)/)?.[1]
            || (credentialUrl?.includes("drive.google.com") ? new URL(credentialUrl, window.location.href).searchParams.get("id") : null);
          const credentialActionUrl = driveFileId
            ? `https://drive.google.com/uc?export=download&id=${encodeURIComponent(driveFileId)}`
            : credentialUrl;
          const isDownloadableCredential = ["internships", "certifications", "workshops", "credentials"].includes(key);
          const credentialLink = credentialUrl
            ? `<a class="achievement-link" href="${escapeHtml(isDownloadableCredential ? credentialActionUrl : credentialUrl)}" target="_blank" rel="noopener noreferrer">
                 <i data-lucide="${isDownloadableCredential ? "download" : "external-link"}" aria-hidden="true"></i>
                 ${escapeHtml(item.linkLabel || (isDownloadableCredential ? (key === "internships" ? "Download Letter" : "Download Credential") : "Visit"))}
               </a>`
            : "";
          cards.push(`
            <article class="glass-card achievement-card reveal in-view">
              <span class="category-tag">${escapeHtml(achievementCategoryLabels[key])}</span>
              <h3>${escapeHtml(item.title)}</h3>
              <span class="achievement-meta">${escapeHtml(item.org || "")}${item.period ? " · " + escapeHtml(item.period) : ""}</span>
              <p>${escapeHtml(item.description || "")}</p>
              ${credentialLink}
            </article>
          `);
        });
      } else if (key !== "certifications" && key !== "achievements") {
        cards.push(`
          <article class="glass-card achievement-card is-empty reveal in-view">
            <span class="category-tag">${escapeHtml(achievementCategoryLabels[key])}</span>
            <h3>Ready for Your Verified ${escapeHtml(achievementCategoryLabels[key])}</h3>
            <p>No items added yet. Add verified entries in <code class="mono">config.js</code> under <code class="mono">experienceAndAchievements.${escapeHtml(key)}</code> when available.</p>
          </article>
        `);
      }
    });

    achievementsGrid.innerHTML = cards.join("");
  };

  if (!cfg.experienceAndAchievements.certifications?.length) {
    achievementTabs?.querySelector('[data-ach-tab="certifications"]')?.remove();
  }
  if (!cfg.experienceAndAchievements.achievements?.length) {
    achievementTabs?.querySelector('[data-ach-tab="achievements"]')?.remove();
  }

  if (achievementTabs && achievementsGrid) {
    achievementTabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-ach-tab]");
      if (!btn) return;
      achievementTabs.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      renderAchievements(btn.dataset.achTab);
    });
    renderAchievements("all");
  }

  // -------------------------------------------------------------------------
  // 8. Resume Preview Modal & PDF Download
  // -------------------------------------------------------------------------
  const resumeModal = document.getElementById("resume-modal");
  const openResumeBtns = document.querySelectorAll("[data-open-resume]");
  const downloadResumeBtns = document.querySelectorAll("[data-download-resume]");
  const closeResumeBtn = document.getElementById("close-resume-modal");
  const printResumeBtn = document.getElementById("print-resume-btn");
  const resumeDrivePreview = document.getElementById("resume-drive-preview");
  const downloadResumeLink = document.getElementById("download-resume-link");
  const resumePdfUrl = cfg.profile?.resumePdfUrl?.trim();

  if (resumePdfUrl && resumeDrivePreview && downloadResumeLink) {
    const driveFileId = resumePdfUrl.match(/\/file\/d\/([^/?]+)/)?.[1]
      || new URL(resumePdfUrl, window.location.href).searchParams.get("id");
    const previewUrl = driveFileId
      ? `https://drive.google.com/file/d/${encodeURIComponent(driveFileId)}/preview`
      : resumePdfUrl;
    const downloadUrl = driveFileId
      ? `https://drive.google.com/uc?export=download&id=${encodeURIComponent(driveFileId)}`
      : resumePdfUrl;

    resumeDrivePreview.src = previewUrl;
    downloadResumeLink.href = downloadUrl;
    downloadResumeLink.hidden = false;
    resumeModal?.classList.add("has-drive-preview");
    if (printResumeBtn) printResumeBtn.hidden = true;
  }

  const openResumeModal = () => {
    if (!resumeModal) return;
    resumeModal.classList.add("open");
    resumeModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeResumeModal = () => {
    if (!resumeModal) return;
    resumeModal.classList.remove("open");
    resumeModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  openResumeBtns.forEach((btn) => btn.addEventListener("click", openResumeModal));
  closeResumeBtn?.addEventListener("click", closeResumeModal);
  resumeModal?.addEventListener("click", (e) => {
    if (e.target === resumeModal) closeResumeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && resumeModal?.classList.contains("open")) {
      closeResumeModal();
    }
  });

  const handleDownloadResume = () => {
    if (resumePdfUrl) {
      const driveFileId = resumePdfUrl.match(/\/file\/d\/([^/?]+)/)?.[1]
        || new URL(resumePdfUrl, window.location.href).searchParams.get("id");
      const downloadUrl = driveFileId
        ? `https://drive.google.com/uc?export=download&id=${encodeURIComponent(driveFileId)}`
        : resumePdfUrl;
      window.open(downloadUrl, "_blank", "noopener,noreferrer");
      return;
    }
    openResumeModal();
    setTimeout(() => window.print(), 250);
  };

  downloadResumeBtns.forEach((btn) => btn.addEventListener("click", handleDownloadResume));
  printResumeBtn?.addEventListener("click", () => window.print());

  // -------------------------------------------------------------------------
  // 9. Contact Info Hydration & JavaScript Contact Form Handling
  // -------------------------------------------------------------------------
  const hydrateContactInfo = () => {
    const infoList = document.getElementById("contact-info-list");
    if (!infoList) return;

    const email = cfg.contact?.email;
    const linkedin = cfg.contact?.linkedin;
    const github = cfg.contact?.github;
    const location = cfg.contact?.location;

    infoList.innerHTML = `
      <div class="glass-card contact-info-card">
        <div class="contact-info-icon"><i data-lucide="mail" aria-hidden="true"></i></div>
        <div>
          <span class="contact-info-label">Email</span>
          ${
            email
              ? `<a class="contact-info-value" href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a>`
              : `<span class="contact-info-value" style="color:var(--muted)">Add email in config.js</span>`
          }
        </div>
      </div>
      <div class="glass-card contact-info-card">
        <div class="contact-info-icon"><i data-lucide="linkedin" aria-hidden="true"></i></div>
        <div>
          <span class="contact-info-label">LinkedIn</span>
          ${
            linkedin
              ? `<a class="contact-info-value" href="${escapeHtml(linkedin)}" target="_blank" rel="noopener noreferrer">View LinkedIn Profile ↗</a>`
              : `<span class="contact-info-value" style="color:var(--muted)">Add LinkedIn URL in config.js</span>`
          }
        </div>
      </div>
      <div class="glass-card contact-info-card">
        <div class="contact-info-icon"><i data-lucide="github" aria-hidden="true"></i></div>
        <div>
          <span class="contact-info-label">GitHub</span>
          ${
            github
              ? `<a class="contact-info-value" href="${escapeHtml(github)}" target="_blank" rel="noopener noreferrer">View GitHub Profile ↗</a>`
              : `<span class="contact-info-value" style="color:var(--muted)">Add GitHub URL in config.js</span>`
          }
        </div>
      </div>
      <div class="glass-card contact-info-card">
        <div class="contact-info-icon"><i data-lucide="map-pin" aria-hidden="true"></i></div>
        <div>
          <span class="contact-info-label">Location</span>
          <span class="contact-info-value">${location ? escapeHtml(location) : '<span style="color:var(--muted)">Add location in config.js</span>'}</span>
        </div>
      </div>
    `;

    if (window.lucide) window.lucide.createIcons();
  };

  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    const feedback = document.getElementById("form-feedback");
    const submitBtn = document.getElementById("contact-submit-btn");

    const setFieldError = (fieldName, msg) => {
      const errEl = contactForm.querySelector(`[data-error-for="${fieldName}"]`);
      if (errEl) errEl.textContent = msg || "";
    };

    const clearErrors = () => {
      contactForm.querySelectorAll(".field-error").forEach((el) => (el.textContent = ""));
      if (feedback) {
        feedback.className = "form-feedback";
        feedback.textContent = "";
      }
    };

    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      clearErrors();

      const fullName = contactForm.fullName.value.trim();
      const email = contactForm.email.value.trim();
      const subjectInput = contactForm.elements.namedItem("subject");
      const subject = subjectInput ? subjectInput.value.trim() : "";
      const message = contactForm.message.value.trim();

      let valid = true;
      if (fullName.length < 2) {
        setFieldError("fullName", "Please enter your full name (at least 2 characters).");
        valid = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setFieldError("email", "Please enter a valid email address.");
        valid = false;
      }
      if (subjectInput && subject.length < 3) {
        setFieldError("subject", "Please enter a subject (at least 3 characters).");
        valid = false;
      }
      if (message.length < 10) {
        setFieldError("message", "Please enter a message of at least 10 characters.");
        valid = false;
      }

      if (!valid) return;

      const formEndpoint = (cfg.contact?.formEndpoint || "").trim();
      const originalBtnHtml = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i data-lucide="loader-2" aria-hidden="true"></i> Sending...';
      if (window.lucide) window.lucide.createIcons();

      try {
        const payload = {
          name: fullName,
          email,
          _replyto: email,
          _subject: subject || `New Portfolio Message from ${fullName}`,
          ...(subject ? { subject } : {}),
          message
        };

        if (formEndpoint) {
          const res = await fetch(formEndpoint, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json"
            },
            body: JSON.stringify(payload)
          });

          const data = await res.json().catch(() => ({}));
          if (!res.ok || data.success === false || data.success === "false") {
            throw new Error(data.message || "Unable to send your message right now.");
          }

          if (feedback) {
            feedback.className = "form-feedback success";
            feedback.textContent = `Thank you, ${fullName}! Your message has been sent.`;
          }
        } else {
          const storageKey = "portfolio-contact-messages";
          try {
            const existing = JSON.parse(localStorage.getItem(storageKey) || "[]");
            existing.push({ ...payload, submittedAt: new Date().toISOString() });
            localStorage.setItem(storageKey, JSON.stringify(existing));
          } catch (_) {
            // Ignore storage errors in restricted browsing modes
          }

          if (feedback) {
            feedback.className = "form-feedback success";
            feedback.textContent = `Thank you, ${fullName}! Your message has been submitted.`;
          }
        }
        contactForm.reset();
      } catch (err) {
        if (feedback) {
          feedback.className = "form-feedback error";
          feedback.textContent = err.message || "Unable to send your message right now.";
        }
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
        if (window.lucide) window.lucide.createIcons();
      }
    });
  }

  // -------------------------------------------------------------------------
  // Helpers & Initialization
  // -------------------------------------------------------------------------
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  hydrateProfile();
  hydrateContactInfo();
  observeReveals();
  if (window.lucide) window.lucide.createIcons();
})();
