// ===== Blush & Bloom — script.js =====

document.addEventListener("DOMContentLoaded", () => {
  initNav();
  initTheme();
  initScrollEffects();
  initCounters();
  initReveal();
  initLightbox();
  initContactForm();
});

/* ---------- Navbar ---------- */
function initNav() {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => links.classList.toggle("active"));
    links.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => links.classList.remove("active"))
    );
  }

  // highlight active page link
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((a) => {
    if (a.getAttribute("href") === path) a.classList.add("active");
  });
}

/* ---------- Dark / Light theme ---------- */
function initTheme() {
  const btn = document.querySelector(".theme-toggle");
  const saved = localStorage.getItem("bb-theme");
  if (saved) document.documentElement.setAttribute("data-theme", saved);
  updateThemeIcon();

  if (btn) {
    btn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("bb-theme", next);
      updateThemeIcon();
    });
  }
}
function updateThemeIcon() {
  const btn = document.querySelector(".theme-toggle");
  if (!btn) return;
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  btn.textContent = isDark ? "☀️" : "🌙";
}

/* ---------- Scroll-based effects: navbar shadow + scroll-to-top ---------- */
function initScrollEffects() {
  const navbar = document.querySelector(".navbar");
  const scrollTopBtn = document.querySelector(".scroll-top-btn");

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    if (navbar) navbar.style.boxShadow = y > 10 ? "0 6px 20px -10px rgba(0,0,0,0.25)" : "none";
    if (scrollTopBtn) scrollTopBtn.classList.toggle("show", y > 400);
  });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }
}

/* ---------- Animated counters ---------- */
function initCounters() {
  const counters = document.querySelectorAll(".stat-num");
  if (!counters.length) return;

  const animate = (el) => {
    const target = parseInt(el.dataset.target, 10) || 0;
    const duration = 1500;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    };
    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach((c) => observer.observe(c));
}

/* ---------- Reveal-on-scroll ---------- */
function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  items.forEach((i) => observer.observe(i));
}

/* ---------- Gallery Lightbox ---------- */
function initLightbox() {
  const items = document.querySelectorAll(".gallery-item img");
  const lightbox = document.querySelector(".lightbox");
  if (!items.length || !lightbox) return;

  const lbImg = lightbox.querySelector("img");
  const closeBtn = lightbox.querySelector(".lightbox-close");
  const prevBtn = lightbox.querySelector(".lightbox-prev");
  const nextBtn = lightbox.querySelector(".lightbox-next");
  const images = Array.from(items).map((img) => img.src);
  let current = 0;

  const open = (index) => {
    current = index;
    lbImg.src = images[current];
    lightbox.classList.add("active");
  };
  const close = () => lightbox.classList.remove("active");
  const show = (delta) => {
    current = (current + delta + images.length) % images.length;
    lbImg.src = images[current];
  };

  items.forEach((img, i) => img.addEventListener("click", () => open(i)));
  closeBtn?.addEventListener("click", close);
  prevBtn?.addEventListener("click", () => show(-1));
  nextBtn?.addEventListener("click", () => show(1));
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) close(); });
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("active")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(-1);
    if (e.key === "ArrowRight") show(1);
  });
}

/* ---------- Contact form ---------- */
function initContactForm() {
  const form = document.querySelector("#contactForm");
  if (!form) return;
  const success = document.querySelector(".form-success");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    success?.classList.add("show");
    form.reset();
    setTimeout(() => success?.classList.remove("show"), 4000);
  });
}
