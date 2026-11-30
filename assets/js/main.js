/* =========================================================
   La Patrona Food Service · interacción + estadísticas
   ========================================================= */

/* ---- Google Analytics 4 ----
   1. Crea una propiedad en https://analytics.google.com
   2. Copia el "ID de medición" (empieza con G-) y pégalo aquí abajo.
   Mientras esté vacío, no se carga nada. */
const GA_ID = "";

(function analytics() {
  if (!GA_ID) return;
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag("js", new Date());
  gtag("config", GA_ID);
})();

function track(name) {
  if (typeof window.gtag === "function") gtag("event", name);
}

// Registra clics en botones importantes (llamar, WhatsApp, cotizar…)
document.querySelectorAll("[data-track]").forEach((el) => {
  el.addEventListener("click", () => track(el.dataset.track));
});

// ---- Navegación ----
const nav = document.getElementById("nav");
const toggle = document.getElementById("navToggle");

const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", open);
  document.body.style.overflow = open ? "hidden" : "";
});
document.querySelectorAll("#menu a").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  })
);

// ---- Animación al aparecer ----
const items = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  items.forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 80 + "ms";
    io.observe(el);
  });
} else {
  items.forEach((el) => el.classList.add("is-in"));
}

// ---- Año del footer ----
document.getElementById("year").textContent = new Date().getFullYear();

// ---- Fecha mínima del formulario = hoy ----
const fecha = document.querySelector('input[name="fecha"]');
if (fecha) fecha.min = new Date().toISOString().split("T")[0];
