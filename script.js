const projects = [
  {
    title: "Cyber-Forge",
    category: "Browser game",
    description: "An offline-ready browser action roguelike featuring a 30-sector campaign, responsive controls and canvas-based gameplay.",
    image: "images/cyber-forge.webp",
    alt: "Cyber-Forge game project preview",
    visual: "game",
    technologies: ["HTML", "CSS", "JavaScript", "HTML5 Canvas"],
    github: "https://github.com/immaniyelu20/cyber-forge",
    live: "https://immaniyelu20.github.io/cyber-forge/"
  },
  {
    title: "Python Mini Projects",
    category: "Python · Fundamentals",
    description: "A collection of Python mini projects demonstrating programming fundamentals and practical problem-solving.",
    image: "images/python-mini-projects.webp",
    alt: "Illustration of programming, logic and small Python projects",
    visual: "code",
    technologies: ["Python"],
    github: "https://github.com/immaniyelu20",
    destinationLabel: "GitHub profile",
    live: null,
    status: "Browse GitHub"
  },
  {
    title: "To-Do List",
    category: "Task manager",
    description: "A responsive task manager for creating, editing and tracking everyday tasks with a clean, focused interface.",
    image: null,
    alt: "To-Do List project preview",
    visual: "tasks",
    technologies: ["Flask", "Python", "JavaScript"],
    github: "https://github.com/immaniyelu20/to-do-list",
    live: null,
    status: "Web application"
  },
  {
    title: "Personal Expense Tracker",
    category: "Web application",
    description: "A practical web application for recording personal expenses and reviewing spending data.",
    image: null,
    alt: "Personal Expense Tracker project preview",
    visual: "expense",
    technologies: ["Flask", "HTML", "JavaScript"],
    github: "https://github.com/immaniyelu20/personal-expense-tracker",
    live: null,
    status: "Web application"
  },
  {
    title: "Smart Expense Tracker",
    category: "Desktop application",
    description: "A Java Swing desktop application for entering expenses and saving records to local storage.",
    image: null,
    alt: "Smart Expense Tracker project preview",
    visual: "desktop",
    technologies: ["Java", "Swing"],
    github: "https://github.com/immaniyelu20/Smart-Expense-Tracker",
    live: null,
    status: "Desktop application"
  }
];

function escapeHtml(value) {
  const element = document.createElement("span");
  element.textContent = value;
  return element.innerHTML;
}

function renderProjects() {
  const list = document.getElementById("project-list");
  if (!list) return;

  list.innerHTML = projects.map((project, index) => {
    const tags = project.technologies.map(tag => `<span>${escapeHtml(tag)}</span>`).join("");
    const projectDestination = project.live || project.github;
    const projectTitle = projectDestination
      ? `<a href="${escapeHtml(projectDestination)}" target="_blank" rel="noopener noreferrer">${escapeHtml(project.title)}</a>`
      : escapeHtml(project.title);
    const github = project.github
      ? `<a class="project-link" href="${escapeHtml(project.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`
      : `<span class="project-link is-placeholder">Source code unavailable</span>`;
    const live = project.live
      ? `<a class="project-link" href="${escapeHtml(project.live)}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>`
      : "";
    const conceptVisual = project.visual === "game"
      ? `<div class="concept-game" aria-hidden="true">
          <div class="concept-game-top"><span>CYBER-FORGE / ARCADE</span><span>● ● ●</span></div>
          <div class="concept-game-center"><span class="concept-game-mark">CF</span><span class="concept-game-label">ENTER THE ARENA</span><span class="concept-game-line"></span></div>
          <div class="concept-game-bottom"><span>PLAYER 01</span><span>START GAME&nbsp; ↗</span></div>
        </div>`
      : project.visual === "code"
        ? `<div class="concept-code" aria-hidden="true">
            <div class="concept-code-top"><span>PYTHON / MINI PROJECTS</span><span>•••</span></div>
            <div class="concept-app-title">Small ideas.<br>Useful programs.</div>
            <div class="concept-code-bottom"><span>print("keep building")</span><span>PYTHON 3</span></div>
          </div>`
        : project.visual === "tasks"
        ? `<div class="concept-app concept-tasks" aria-hidden="true">
            <div class="concept-app-top"><span>MY TASKS</span><span>•••</span></div>
            <div class="concept-app-title">A little more<br>done today.</div>
            <div class="concept-task"><span class="task-check">✓</span><span>Plan the week</span><i>DONE</i></div>
            <div class="concept-task"><span class="task-check"></span><span>Build something</span><i>IN PROGRESS</i></div>
            <div class="concept-task"><span class="task-check"></span><span>Keep learning</span><i>UP NEXT</i></div>
          </div>`
        : project.visual === "expense"
          ? `<div class="concept-app concept-expense" aria-hidden="true">
              <div class="concept-app-top"><span>EXPENSES / OVERVIEW</span><span>THIS MONTH&nbsp;⌄</span></div>
              <div class="concept-expense-title">Your spending,<br>in perspective.</div>
              <div class="concept-expense-lines"><span>FOOD &amp; GROCERIES</span><i></i><span>TRANSPORT</span><i></i><span>EVERYDAY</span><i></i></div>
            </div>`
          : `<div class="concept-app concept-desktop" aria-hidden="true">
              <div class="concept-app-top"><span>SMART EXPENSE TRACKER</span><span>— □ ×</span></div>
              <div class="concept-desktop-content">
                <span class="concept-desktop-mark">ST</span>
                <div><strong>Expense log</strong><small>Record and review expenses</small></div>
                <div class="concept-desktop-row"><span>Category</span><span>Amount</span></div>
                <div class="concept-desktop-row"><span>Daily expense</span><span>••••</span></div>
              </div>
            </div>`;

    return `
      <article class="project-row reveal">
        <div class="project-meta">
          <p class="project-number">${String(index + 1).padStart(2, "0")} / ${escapeHtml(project.category || "Project")}</p>
          <h3>${projectTitle}</h3>
          <p class="project-description">${escapeHtml(project.description)}</p>
          ${tags ? `<div class="project-tags">${tags}</div>` : ""}
          <div class="project-links">${github}${live}</div>
        </div>
        ${projectDestination ? `<a class="project-visual project-visual--${escapeHtml(project.visual)}" href="${escapeHtml(projectDestination)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escapeHtml(project.title)} ${escapeHtml(project.live ? "live demo" : project.destinationLabel || "GitHub repository")}">` : `<div class="project-visual project-visual--${escapeHtml(project.visual)}" role="img" aria-label="Illustrative concept visual for ${escapeHtml(project.title)}">`}
          <div class="project-placeholder">
            ${conceptVisual}
          </div>
          ${project.image ? `<img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.alt)}" width="960" height="600" loading="lazy">` : ""}
          ${project.image ? `<span class="concept-label">Illustration · representative artwork</span>` : `<span class="concept-label">Illustrative concept</span>`}
        ${projectDestination ? `</a>` : `</div>`}
      </article>
    `;
  }).join("");

  list.querySelectorAll(".project-visual img").forEach(image => {
    image.addEventListener("error", () => {
      image.hidden = true;
    });
  });
}

function setupTheme() {
  const toggle = document.querySelector(".theme-toggle");
  const label = document.querySelector(".theme-label");
  const metaTheme = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const isDark = theme === "dark";
    if (toggle) {
      toggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
    }
    if (label) label.textContent = isDark ? "Light" : "Dark";
    if (metaTheme) metaTheme.setAttribute("content", isDark ? "#121815" : "#F6F1E7");
  }

  applyTheme(document.documentElement.dataset.theme || "light");

  toggle?.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("portfolio-theme", nextTheme);
    applyTheme(nextTheme);
  });
}

function setupNavigation() {
  const menuToggle = document.querySelector(".menu-toggle");
  const panel = document.querySelector(".nav-panel");
  const links = [...document.querySelectorAll(".nav-link")];

  function closeMenu() {
    if (!menuToggle || !panel) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    panel.classList.remove("open");
    document.body.classList.remove("menu-open");
  }

  menuToggle?.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    panel.classList.toggle("open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  links.forEach(link => link.addEventListener("click", closeMenu));

  const sections = [...document.querySelectorAll(".section-observe")];
  const sectionObserver = new IntersectionObserver(entries => {
    const visible = entries
      .filter(entry => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    links.forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === `#${visible.target.id}`);
    });
  }, { rootMargin: "-20% 0px -55%", threshold: [0.05, 0.25, 0.5] });

  sections.forEach(section => sectionObserver.observe(section));
}

function setupRevealAnimations() {
  const elements = document.querySelectorAll(".reveal");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    elements.forEach(element => element.classList.add("in-view"));
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px" });

  elements.forEach(element => observer.observe(element));
}

function setupPhotoFallback() {
  const image = document.querySelector(".portrait-frame img");
  if (!image) return;
  image.addEventListener("error", () => {
    image.hidden = true;
  });
}

function setupResumeDialog() {
  const dialog = document.getElementById("resume-dialog");
  const openButton = document.getElementById("open-resume");
  const closeButton = document.getElementById("close-resume");
  const printButton = document.getElementById("print-resume");
  if (!dialog || !openButton || !closeButton || !printButton) return;

  openButton.addEventListener("click", () => dialog.showModal());
  closeButton.addEventListener("click", () => dialog.close());
  printButton.addEventListener("click", () => window.print());
  dialog.addEventListener("close", () => openButton.focus());
}

function setupBackToTop() {
  const button = document.querySelector(".back-to-top");
  if (!button) return;

  window.addEventListener("scroll", () => {
    button.classList.toggle("visible", window.scrollY > 700);
  }, { passive: true });

  button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });
}

function setupContactFormSubmit() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  if (!form || !status) return;

  form.addEventListener("submit", event => {
    event.preventDefault();
    const fields = [...form.querySelectorAll("input, textarea")];
    const valid = fields.map(field => {
      const error = field.parentElement.querySelector(".field-error");
      let message = "";
      if (!field.value.trim()) message = "Please complete this field.";
      if (field.type === "email" && field.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())) {
        message = "Please enter a valid email address.";
      }
      field.classList.toggle("invalid", Boolean(message));
      field.setAttribute("aria-invalid", String(Boolean(message)));
      if (error) error.textContent = message;
      return !message;
    }).every(Boolean);

    if (!valid) {
      status.textContent = "Please correct the highlighted fields.";
      form.querySelector(".invalid")?.focus();
      return;
    }

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const subject = form.elements.subject.value.trim();
    const message = form.elements.message.value.trim();
    const body = `Hi Tamarapu,\n\n${message}\n\nFrom:\n${name}\n${email}`;
    window.location.href = `mailto:25nu1a42i6@nsrit.edu.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.textContent = "Your email app is opening with the message prepared.";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  setupTheme();
  setupNavigation();
  setupRevealAnimations();
  setupPhotoFallback();
  setupResumeDialog();
  setupBackToTop();
  setupContactFormSubmit();

  const year = document.getElementById("current-year");
  if (year) year.textContent = new Date().getFullYear();
});
