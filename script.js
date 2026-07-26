// ── Theme toggle ─────────────────────────────────────────────────────
const THEME_KEY = "portfolio_theme";
const root = document.documentElement;
const toggleBtn = document.getElementById("theme-toggle");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  toggleBtn.textContent = theme === "dark" ? "☀" : "◐";
  localStorage.setItem(THEME_KEY, theme);
}

(function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved) {
    applyTheme(saved);
  } else {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(prefersDark ? "dark" : "light");
  }
})();

toggleBtn.addEventListener("click", () => {
  const current = root.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

// ── Mobile nav menu ──────────────────────────────────────────────────
const navEl = document.getElementById("nav");
const navMobileToggle = document.getElementById("nav-mobile-toggle");
const navLinksEl = document.getElementById("nav-links");

navMobileToggle.addEventListener("click", () => {
  const isOpen = navEl.classList.toggle("menu-open");
  navMobileToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinksEl.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navEl.classList.remove("menu-open");
    navMobileToggle.setAttribute("aria-expanded", "false");
  });
});

// ── Active-section nav highlighting (wayfinding) ────────────────────
const sectionIds = ["about", "experience", "skills", "projects", "contact"];
const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
const navLinkFor = (id) => navLinksEl.querySelector(`a[data-section="${id}"]`);

if ("IntersectionObserver" in window && sections.length) {
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const link = navLinkFor(entry.target.id);
        if (!link) return;
        if (entry.isIntersecting) {
          navLinksEl.querySelectorAll("a").forEach((a) => a.classList.remove("active"));
          link.classList.add("active");
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );
  sections.forEach((s) => spy.observe(s));
}

// ── Scroll-reveal ────────────────────────────────────────────────────
const revealTargets = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );
  revealTargets.forEach((el) => observer.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add("is-visible"));
}
