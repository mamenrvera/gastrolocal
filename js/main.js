/* ============================================================
   GastroLocal — Interacciones
   ============================================================ */

(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------- Mobile menu ---------- */
  const menuToggle = $("#menuToggle");
  const menuToggleFloat = $("#menuToggleFloat");
  const mobileMenu = $("#mobileMenu");
  const mobileOverlay = $("#mobileOverlay");
  const mobileClose = $("#mobileClose");

  function openMenu() {
    mobileMenu.classList.add("is-open");
    mobileOverlay.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }
  function closeMenu() {
    mobileMenu.classList.remove("is-open");
    mobileOverlay.classList.remove("is-open");
    document.body.style.overflow = "";
  }
  if (menuToggle) menuToggle.addEventListener("click", openMenu);
  if (menuToggleFloat) menuToggleFloat.addEventListener("click", openMenu);
  if (mobileClose) mobileClose.addEventListener("click", closeMenu);
  if (mobileOverlay) mobileOverlay.addEventListener("click", closeMenu);
  $$("#mobileMenu a").forEach((a) => a.addEventListener("click", closeMenu));

  /* ---------- Floating header ---------- */
  const floatingHeader = $("#floatingHeader");
  const hero = $("#hero");
  function updateFloating() {
    const threshold = hero ? hero.offsetHeight - 80 : 220;
    if (window.scrollY > threshold) floatingHeader.classList.add("is-visible");
    else floatingHeader.classList.remove("is-visible");
  }
  window.addEventListener("scroll", updateFloating, { passive: true });
  updateFloating();

  /* ---------- Gastro tabs ---------- */
  const tabs = $$(".gastro-tab");
  const panels = $$(".gastro-panel");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.target;
      tabs.forEach((t) => t.classList.remove("is-active"));
      tab.classList.add("is-active");
      panels.forEach((p) => {
        p.hidden = p.id !== target;
      });
    });
  });

  /* ---------- FAQ accordion ---------- */
  $$(".faq-item__q").forEach((q) => {
    q.addEventListener("click", () => {
      const item = q.closest(".faq-item");
      const isOpen = item.classList.contains("is-open");
      $$(".faq-item").forEach((i) => i.classList.remove("is-open"));
      if (!isOpen) item.classList.add("is-open");
    });
  });

  /* ---------- Scroll reveal ---------- */
  const revealEls = $$(".reveal, .stagger");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Smooth anchor scroll (offset for floating header) ---------- */
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });
})();
