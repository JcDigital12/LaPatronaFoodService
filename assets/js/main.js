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

/* =========================================================
   INTERACTIVO
   ========================================================= */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const lang = () => (document.documentElement.lang === "en" ? "en" : "es");
const onLangChange = (fn) =>
  new MutationObserver(fn).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

// ---- Barra de progreso dorada ----
(function progressBar() {
  const bar = document.querySelector(".progress span");
  if (!bar) return;
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
  };
  update();
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
})();

// ---- Números que cuentan ----
(function counters() {
  const els = document.querySelectorAll("[data-count]");
  if (!els.length || reduceMotion || !("IntersectionObserver" in window)) return;
  const run = (el) => {
    const to = +el.dataset.count, from = +(el.dataset.from || 0), suf = el.dataset.suffix || "";
    const t0 = performance.now(), dur = 1600;
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(from + (to - from) * e) + suf;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { run(e.target); io.unobserve(e.target); }
  }), { threshold: .6 });
  els.forEach((el) => { el.textContent = (el.dataset.from || 0) + (el.dataset.suffix || ""); io.observe(el); });
})();

// ---- Video del Charcuterie: solo se reproduce cuando se ve ----
(function featureVideo() {
  const v = document.querySelector(".feature__video");
  if (!v) return;
  if (reduceMotion) { v.removeAttribute("autoplay"); v.pause(); return; }
  if (!("IntersectionObserver" in window)) return;
  new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
  }), { threshold: .2 }).observe(v);
})();

// ---- Video promocional con sonido (cambia según el idioma) ----
(function promoVideo() {
  const v = document.querySelector(".video-sec__video");
  const wrap = document.querySelector(".video-sec__phone");
  const btn = document.querySelector(".video-sec__play");
  if (!v || !btn) return;
  const setLang = () => {
    const l = lang();
    v.pause();
    v.removeAttribute("src");
    v.poster = v.dataset["poster" + (l === "en" ? "En" : "Es")];
    v.load();
    wrap.classList.remove("is-playing");
    v.removeAttribute("controls");
  };
  btn.addEventListener("click", () => {
    if (!v.getAttribute("src")) v.src = v.dataset["src" + (lang() === "en" ? "En" : "Es")];
    v.muted = false;
    v.controls = true;
    v.play().then(() => wrap.classList.add("is-playing")).catch(() => {});
  });
  v.addEventListener("ended", () => wrap.classList.remove("is-playing"));
  setLang();
  onLangChange(setLang);
})();

// ---- Foto de portada con relieve al mover el mouse ----
(function heroTilt() {
  const ph = document.querySelector(".hero__photo");
  if (!ph || reduceMotion || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const hero = document.querySelector(".hero");
  hero.addEventListener("mousemove", (e) => {
    const r = hero.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    ph.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
  });
  hero.addEventListener("mouseleave", () => { ph.style.transform = ""; });
})();

// ---- Arma tu evento ----
(function planner() {
  const root = document.getElementById("planifica");
  if (!root) return;
  const range = root.querySelector("#pInvitados"), out = root.querySelector("#pInvitadosOut");
  const sum = root.querySelector("#pSummary"), meter = root.querySelector("#pMeter");
  const wa = root.querySelector("#pWhats"), fill = root.querySelector("#pFill");
  const state = { tipo: null, servicios: new Set(), invitados: +range.value };

  const T = {
    es: {
      tipos: { Boda: "Boda", "Cumpleaños": "Cumpleaños", Corporativo: "Evento corporativo", Familiar: "Actividad familiar", Privado: "Evento privado", Otro: "Tu evento" },
      servicios: { Catering: "Catering", "Charcuterie Mobile Bar": "Charcuterie Bar", "Estación de café": "Estación de café", "Estación de entremeses": "Entremeses", "Cóctel de bienvenida": "Cóctel de bienvenida", "Bandejas personalizadas": "Bandejas" },
      empty: "Escoge qué celebras para empezar ✨",
      guests: (n) => `para ${n}${n >= 300 ? "+" : ""} invitados`,
      noServ: "Aún no has escogido servicios",
      msg: (t, n, s) => `¡Hola! Quiero cotizar un evento con La Patrona Food Service.\n\n• Evento: ${t}\n• Invitados: ${n}\n• Servicios: ${s}\n\n¿Me pueden enviar una propuesta?`,
      none: "Por definir",
      note: (t, n, s) => `Armé mi evento en la página: ${t}, ${n} invitados. Servicios: ${s}.`,
    },
    en: {
      tipos: { Boda: "Wedding", "Cumpleaños": "Birthday", Corporativo: "Corporate event", Familiar: "Family gathering", Privado: "Private event", Otro: "Your event" },
      servicios: { Catering: "Catering", "Charcuterie Mobile Bar": "Charcuterie Bar", "Estación de café": "Coffee station", "Estación de entremeses": "Appetizers", "Cóctel de bienvenida": "Welcome cocktail", "Bandejas personalizadas": "Platters" },
      empty: "Pick what you're celebrating to start ✨",
      guests: (n) => `for ${n}${n >= 300 ? "+" : ""} guests`,
      noServ: "No services picked yet",
      msg: (t, n, s) => `Hi! I'd like a quote for an event with La Patrona Food Service.\n\n• Event: ${t}\n• Guests: ${n}\n• Services: ${s}\n\nCould you send me a proposal?`,
      none: "To be decided",
      note: (t, n, s) => `I planned my event on the website: ${t}, ${n} guests. Services: ${s}.`,
    },
  };

  const render = () => {
    const t = T[lang()];
    const n = state.invitados;
    out.textContent = n >= 300 ? "300+" : n;
    range.style.setProperty("--fill", ((n - range.min) / (range.max - range.min)) * 100 + "%");
    const serv = [...state.servicios];
    if (!state.tipo && !serv.length) {
      sum.innerHTML = `<p class="psum__empty">${t.empty}</p>`;
    } else {
      const tipo = state.tipo ? t.tipos[state.tipo] : t.tipos.Otro;
      sum.innerHTML =
        `<p class="psum__type"><em>${tipo}</em></p><p class="psum__guests">${t.guests(n)}</p>` +
        (serv.length ? `<ul class="psum__list">${serv.map((s) => `<li>${t.servicios[s]}</li>`).join("")}</ul>`
                     : `<p class="psum__guests">${t.noServ}</p>`);
    }
    const done = (state.tipo ? 1 : 0) + 1 + (serv.length ? 1 : 0);
    meter.style.width = (done / 3) * 100 + "%";
    const tipoTxt = state.tipo ? t.tipos[state.tipo] : t.none;
    const servTxt = serv.length ? serv.map((s) => t.servicios[s]).join(", ") : t.none;
    wa.href = "https://wa.me/17879226021?text=" + encodeURIComponent(t.msg(tipoTxt, out.textContent, servTxt));
  };

  root.querySelectorAll(".pchips").forEach((group) => {
    const multi = group.hasAttribute("data-multi");
    group.querySelectorAll("button").forEach((b) => {
      b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", () => {
        const v = b.dataset.value;
        if (multi) {
          const on = b.getAttribute("aria-pressed") !== "true";
          b.setAttribute("aria-pressed", on);
          on ? state.servicios.add(v) : state.servicios.delete(v);
        } else {
          group.querySelectorAll("button").forEach((o) => o.setAttribute("aria-pressed", o === b));
          state.tipo = v;
        }
        render();
      });
    });
  });
  range.addEventListener("input", () => { state.invitados = +range.value; render(); });

  // Pasa lo escogido al formulario de cotización
  fill.addEventListener("click", () => {
    const f = document.querySelector('form[name="cotizacion"]');
    if (!f) return;
    if (state.tipo) f.querySelector('select[name="Tipo de evento"]').value = state.tipo;
    f.querySelector('input[name="Invitados"]').value = state.invitados;
    f.querySelectorAll("[data-servicio]").forEach((c) => { c.checked = state.servicios.has(c.value); });
    const t = T[lang()], serv = [...state.servicios];
    const msg = f.querySelector('textarea[name="Mensaje"]');
    if (!msg.value.trim()) {
      msg.value = t.note(state.tipo ? t.tipos[state.tipo] : t.none, out.textContent,
        serv.length ? serv.map((s) => t.servicios[s]).join(", ") : t.none);
    }
    document.getElementById("cotizar").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    setTimeout(() => f.querySelector('input[name="Nombre"]').focus({ preventScroll: true }), 700);
  });

  render();
  onLangChange(render);
})();

// ---- Entrada de lujo: se quita sola (máximo 2.5 s, por si algo tarda) ----
(function intro() {
  const html = document.documentElement;
  if (!html.classList.contains("intro")) return;
  const t0 = performance.now();
  const done = () => setTimeout(() => html.classList.add("intro-done"), Math.max(0, 1150 - (performance.now() - t0)));
  if (document.readyState === "complete") done(); else addEventListener("load", done, { once: true });
  setTimeout(() => html.classList.add("intro-done"), 2500);
})();

// ---- Video de fondo de la portada ----
(function heroVideo() {
  const v = document.querySelector(".hero__bg");
  if (!v) return;
  if (reduceMotion) { v.removeAttribute("autoplay"); v.pause(); return; }
  if (!("IntersectionObserver" in window)) return;
  new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
  })).observe(v);
})();

// ---- Aviso de temporada (cambia solo según el mes) ----
(function promoBar() {
  const bar = document.getElementById("promo");
  if (!bar) return;
  const m = new Date().getMonth() + 1; // 1 = enero
  // [id, español, inglés] — para cambiar un mensaje, edita esta lista
  const SEASONS = [
    [[11, 12], "navidad", "🎄 Reserva temprano tu fiesta de Navidad<strong> · Arma tu evento →</strong>", "🎄 Book your holiday party early<strong> · Plan your event →</strong>"],
    [[1], "anonuevo", "✨ Empieza el año celebrando<strong> · Reserva tu evento →</strong>", "✨ Start the year celebrating<strong> · Book your event →</strong>"],
    [[2], "sanvalentin", "💝 San Valentín: sorprende con una mesa de charcutería<strong> · Cotiza →</strong>", "💝 Valentine's: surprise them with a charcuterie table<strong> · Get a quote →</strong>"],
    [[3, 4], "primavera", "🌸 Temporada de celebraciones<strong> · Reserva tu fecha →</strong>", "🌸 Celebration season<strong> · Book your date →</strong>"],
    [[5], "madres", "💐 Día de las Madres: celébrala con una mesa especial<strong> · Cotiza →</strong>", "💐 Mother's Day: celebrate her with a special table<strong> · Get a quote →</strong>"],
    [[6], "graduaciones", "🎓 Graduaciones y Día de los Padres<strong> · Reserva tu fecha →</strong>", "🎓 Graduations and Father's Day<strong> · Book your date →</strong>"],
    [[7, 8], "verano", "☀️ Verano de eventos<strong> · Reserva tu fecha →</strong>", "☀️ Summer of events<strong> · Book your date →</strong>"],
    [[9, 10], "findeano", "🍂 Planifica desde ya tus fiestas de fin de año<strong> · Cotiza →</strong>", "🍂 Start planning your year-end parties<strong> · Get a quote →</strong>"],
  ];
  const season = SEASONS.find((s) => s[0].includes(m));
  if (!season) return;
  const key = "lp-promo-" + season[1] + "-" + new Date().getFullYear();
  try { if (localStorage.getItem(key)) return; } catch (e) {}
  const text = bar.querySelector(".promo__text");
  const render = () => { text.innerHTML = lang() === "en" ? season[3] : season[2]; };
  render();
  onLangChange(render);
  bar.hidden = false;
  document.documentElement.classList.add("has-promo");
  bar.querySelector(".promo__close").addEventListener("click", () => {
    bar.hidden = true;
    document.documentElement.classList.remove("has-promo");
    try { localStorage.setItem(key, "1"); } catch (e) {}
  });
})();

// ---- Explora la mesa (puntos dorados) ----
(function explore() {
  const root = document.getElementById("explora");
  if (!root) return;
  const DATA = {
    es: [
      ["Rosa de salami", "Salami doblado a mano, pétalo por pétalo, hasta formar una rosa. El detalle que todo el mundo fotografía."],
      ["Uvas verdes", "Frescas y dulces, para darle color y frescura a cada bocado."],
      ["Pistachos", "Un toque crujiente y salado que combina con los quesos y los embutidos."],
      ["Rosa de pavo y queso", "Pavo y queso enrollados en forma de flor: elegante y fácil de servir."],
      ["Tabla de quesos", "Quesos en abanico con una rosa de pepperoni al centro, para que la mesa se vea abundante."],
      ["Rollos de canela", "Un dulce clásico, glaseado y en tamaño mini, para cerrar con sabor."],
    ],
    en: [
      ["Salami rose", "Salami folded by hand, petal by petal, into a rose. The detail everyone takes a picture of."],
      ["Green grapes", "Fresh and sweet, adding color and freshness to every bite."],
      ["Pistachios", "A crunchy, salty touch that pairs with the cheeses and cured meats."],
      ["Turkey & cheese rose", "Turkey and cheese rolled into a flower: elegant and easy to serve."],
      ["Cheese board", "Fanned cheeses with a pepperoni rose in the center, so the table looks abundant."],
      ["Cinnamon rolls", "A classic treat, glazed and mini-sized, to finish on a sweet note."],
    ],
  };
  const spots = [...root.querySelectorAll(".hotspot")];
  const card = root.querySelector(".explore__card");
  const k = card.querySelector(".explore__k"), t = card.querySelector(".explore__t"), d = card.querySelector(".explore__d");
  let cur = 0, touched = false, timer = null;

  const show = (i, user) => {
    cur = (i + spots.length) % spots.length;
    const L = lang(), item = DATA[L][cur];
    spots.forEach((s, j) => s.classList.toggle("is-on", j === cur));
    k.textContent = (L === "en" ? "Detail " : "Detalle ") + (cur + 1) + (L === "en" ? " of " : " de ") + spots.length;
    t.textContent = item[0];
    d.textContent = item[1];
    card.classList.remove("is-swap"); void card.offsetWidth; card.classList.add("is-swap");
    if (user) { touched = true; clearInterval(timer); track("explora_detalle"); }
  };
  const labels = () => spots.forEach((s, j) => s.setAttribute("aria-label", DATA[lang()][j][0]));

  spots.forEach((s, j) => s.addEventListener("click", () => show(j, true)));
  root.querySelector(".explore__prev").addEventListener("click", () => show(cur - 1, true));
  root.querySelector(".explore__next").addEventListener("click", () => show(cur + 1, true));
  labels();
  show(0);
  onLangChange(() => { labels(); show(cur); });

  // Recorre los detalles solo mientras se ve la sección y nadie ha tocado nada
  if (!reduceMotion && "IntersectionObserver" in window) {
    new IntersectionObserver((es) => es.forEach((e) => {
      clearInterval(timer);
      if (e.isIntersecting && !touched) timer = setInterval(() => show(cur + 1), 3800);
    }), { threshold: .5 }).observe(root.querySelector(".explore__stage"));
  }
})();
