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
const fecha = document.getElementById("fecha");
if (fecha) fecha.min = new Date().toISOString().split("T")[0];

// ---- Formulario: deja los datos claros y fáciles de leer para Dayline ----
// (fecha escrita en español y servicios separados por comas)
const form = document.querySelector('form[name="cotizacion"]');
if (form) {
  form.addEventListener("submit", () => {
    const f = form.querySelector('input[name="Fecha del evento"]');
    if (fecha && fecha.value) {
      const [y, m, d] = fecha.value.split("-").map(Number);
      const txt = new Date(y, m - 1, d).toLocaleDateString("es-PR", {
        weekday: "long", day: "numeric", month: "long", year: "numeric"
      });
      f.value = txt.charAt(0).toUpperCase() + txt.slice(1);
    } else {
      f.value = "Por definir";
    }
    const elegidos = [...form.querySelectorAll("[data-servicio]:checked")].map((c) => c.value);
    form.querySelector('input[name="Servicios"]').value = elegidos.length ? elegidos.join(", ") : "No especificó";
  });
}

// ---- Visor de fotos de la galería ----
(function lightbox() {
  const box = document.getElementById("lightbox");
  if (!box) return;
  const figs = Array.from(document.querySelectorAll(".gallery__grid .g"));
  const img = box.querySelector("img");
  const cap = box.querySelector("figcaption");
  let idx = 0, lastFocus = null;

  const show = (i) => {
    idx = (i + figs.length) % figs.length;
    const src = figs[idx].querySelector("img");
    img.src = src.getAttribute("src"); // foto en tamaño completo
    img.alt = src.alt;
    cap.textContent = figs[idx].querySelector("figcaption").textContent;
  };
  const open = (i) => {
    lastFocus = document.activeElement;
    show(i);
    box.hidden = false;
    requestAnimationFrame(() => box.classList.add("is-open"));
    document.body.style.overflow = "hidden";
    box.querySelector(".lightbox__close").focus();
    track("galeria_foto");
  };
  const close = () => {
    box.classList.remove("is-open");
    document.body.style.overflow = "";
    setTimeout(() => { box.hidden = true; }, 250);
    if (lastFocus) lastFocus.focus();
  };

  figs.forEach((f, i) => {
    f.tabIndex = 0;
    f.setAttribute("role", "button");
    f.addEventListener("click", () => open(i));
    f.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(i); }
    });
  });
  box.querySelector(".lightbox__close").addEventListener("click", close);
  box.querySelector(".lightbox__prev").addEventListener("click", () => show(idx - 1));
  box.querySelector(".lightbox__next").addEventListener("click", () => show(idx + 1));
  box.addEventListener("click", (e) => { if (e.target === box) close(); });
  document.addEventListener("keydown", (e) => {
    if (box.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(idx - 1);
    if (e.key === "ArrowRight") show(idx + 1);
  });

  // Deslizar con el dedo en celular
  let x0 = null;
  box.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
    x0 = null;
  });
})();
