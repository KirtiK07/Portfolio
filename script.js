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
  toggleBtn.classList.add("spin");
  setTimeout(() => toggleBtn.classList.remove("spin"), 420);
  applyTheme(current === "dark" ? "light" : "dark");
});

// Soft entrance: theme is already applied above, so this can't flash the
// wrong theme -- just gives the page a beat to settle in on first paint.
requestAnimationFrame(() => document.body.classList.add("loaded"));

// ── Magnetic hero buttons ───────────────────────────────────────────
// Desktop-only tactile touch: buttons nudge slightly toward the cursor
// within a small radius, and settle back on mouseleave.
if (window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll("[data-magnetic]").forEach((el) => {
    const strength = 14;
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${(x / rect.width) * strength}px, ${(y / rect.height) * strength}px)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });
}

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
