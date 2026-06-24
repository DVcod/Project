const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const savedTheme = localStorage.getItem("site-theme") || "blue";

document.documentElement.dataset.theme = savedTheme === "violet" ? "violet" : "blue";

const siteLinks = [
  ["Главная", "index.html", "../index.html"],
  ["Работа", "pages/responsibilities.html", "responsibilities.html"],
  ["Hard skills", "pages/hard-skills.html", "hard-skills.html"],
  ["Soft skills", "pages/soft-skills.html", "soft-skills.html"],
  ["Студенту", "pages/student-start.html", "student-start.html"],
  ["ЭР-Телеком", "pages/er-telecom.html", "er-telecom.html"],
  ["Инструменты", "pages/tools.html", "tools.html"],
  ["Рост", "pages/growth.html", "growth.html"],
];

const isPage = location.pathname.includes("/pages/");
const currentFile = location.pathname.split("/").pop() || "index.html";

function addPageHelpers() {
  const progress = document.createElement("div");
  progress.className = "read-progress";
  document.body.prepend(progress);

  const map = document.createElement("div");
  map.className = "quick-map";
  map.innerHTML = `<div class="quick-map-inner">${siteLinks
    .map(([label, rootHref, pageHref]) => {
      const href = isPage ? pageHref : rootHref;
      const file = href.split("/").pop();
      const active = file === currentFile ? " active" : "";
      return `<a class="${active}" href="${href}">${label}</a>`;
    })
    .join("")}</div>`;
  document.querySelector(".site-header")?.after(map);

  const topButton = document.createElement("button");
  topButton.className = "back-top";
  topButton.type = "button";
  topButton.setAttribute("aria-label", "Наверх");
  topButton.textContent = "↑";
  document.body.append(topButton);
  topButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  window.addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const percent = max > 0 ? (window.scrollY / max) * 100 : 0;
    progress.style.width = `${percent}%`;
    topButton.classList.toggle("visible", window.scrollY > 420);
  });
}

addPageHelpers();

function addThemeToggle() {
  const nav = document.querySelector(".nav");
  if (!nav || document.querySelector(".theme-toggle")) return;

  const button = document.createElement("button");
  button.className = "theme-toggle";
  button.type = "button";

  function syncLabel() {
    const isViolet = document.documentElement.dataset.theme === "violet";
    button.textContent = isViolet ? "Синяя тема" : "Розовая тема";
    button.setAttribute(
      "aria-label",
      isViolet ? "Переключить на голубо-синюю тему" : "Переключить на розово-фиолетовую тему"
    );
  }

  button.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "violet" ? "blue" : "violet";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("site-theme", next);
    syncLabel();
  });

  syncLabel();
  nav.insertBefore(button, navLinks || nav.lastElementChild);
}

addThemeToggle();

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

document.querySelectorAll(".card[data-expand]").forEach((card) => {
  card.addEventListener("click", () => {
    card.classList.toggle("is-open");
    const extra = card.querySelector(".extra");
    if (extra) {
      extra.hidden = !extra.hidden;
    }
  });
});

document.querySelectorAll(".tabs").forEach((tabs) => {
  const buttons = tabs.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(`[data-tab-group="${tabs.dataset.tabGroup}"]`);

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => item.classList.remove("active"));
      panels.forEach((panel) => panel.classList.remove("active"));
      button.classList.add("active");
      document.getElementById(button.dataset.tabTarget)?.classList.add("active");
    });
  });
});

const progressBar = document.querySelector(".progress span");
const progressText = document.querySelector(".progress-text");
const checks = document.querySelectorAll(".check-item input");

function updateProgress() {
  if (!progressBar || !checks.length) return;
  const done = [...checks].filter((item) => item.checked).length;
  const percent = Math.round((done / checks.length) * 100);
  progressBar.style.width = `${percent}%`;
  if (progressText) {
    progressText.textContent = `Готовность плана: ${percent}%`;
  }
}

checks.forEach((item) => item.addEventListener("change", updateProgress));
updateProgress();

document.querySelectorAll("[data-quiz]").forEach((quiz) => {
  const result = quiz.querySelector(".quiz-result");
  quiz.querySelectorAll("button[data-answer]").forEach((button) => {
    button.addEventListener("click", () => {
      const correct = button.dataset.answer === "true";
      result.textContent = correct
        ? "Верно: сначала фиксируем состояние и собираем факты, потом меняем настройки."
        : "Почти. В эксплуатации средств защиты важно не торопиться: сначала журнал, масштаб и влияние.";
      result.style.color = correct ? "#23a36f" : "#b46b00";
    });
  });
});

document.querySelectorAll(".chip-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const group = button.parentElement;
    group.querySelectorAll(".chip-btn").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const target = document.querySelector(button.dataset.target);
    if (target) {
      target.textContent = button.dataset.text;
    }
  });
});
