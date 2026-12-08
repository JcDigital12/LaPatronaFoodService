/* =========================================================
   Traducción ES / EN
   - El español está escrito directamente en index.html.
   - Aquí está el inglés: selector CSS → texto (o lista de textos,
     uno por cada elemento que coincide, en orden; null = no cambiar).
   ========================================================= */
(function () {
  const EN_TEXT = {
    ".skip": "Skip to content",
    "#menu a": ["Services", "Charcuterie Bar", "Gallery", "My story", "Reviews", "Get a quote"],

    ".hero__title": "The art of <em>serving</em><br>with elegance.",
    ".hero__lead": "Catering and culinary experiences for family celebrations, corporate events and private gatherings, with every detail designed around your guests.",
    ".hero__cta .btn--gold": "Request a quote",
    ".hero__proof-t": "<strong>100% recommended</strong> on Facebook",
    ".hero__badge-k": "Chef &amp; Founder",
    ".marquee__track span": [
      "Family events", "Corporate", "Private gatherings", "Charcuterie Mobile Bar", "Coffee station", "Welcome cocktail",
      "Family events", "Corporate", "Private gatherings", "Charcuterie Mobile Bar", "Coffee station", "Welcome cocktail"
    ],

    ".intro__copy .eyebrow": "About us",
    ".intro__copy .h2": "Experiences worth <em>remembering</em>.",
    ".intro__copy > p:not(.eyebrow)": [
      "<strong>La Patrona Food Service</strong> is a company dedicated to catering services and culinary experiences for every kind of occasion: family, corporate and private.",
      "Our commitment is to deliver <span class=\"gold\">quality, elegance and flavor</span>, taking care of every detail to make each occasion a special experience."
    ],
    ".facts__t": [
      "of clients recommend her on Facebook",
      "the year La Patrona Food Service was born",
      "services to build your event your way"
    ],
    ".intro__copy .link-arrow": "View services <span aria-hidden=\"true\">→</span>",

    "#servicios .eyebrow": "Services",
    "#servicios .h2": "Everything your event <em>needs</em>.",
    "#servicios .section__sub": "Proposals tailored to your occasion, your guests and your budget.",
    ".card h3": ["Event catering", "Coffee station", "Charcuterie Mobile Bar", "Appetizer station", "Welcome cocktail", "Custom platters"],
    ".card p": [
      "Full-service catering for every kind of event: birthdays, weddings, baptisms, business meetings and more.",
      "A stylish coffee station so your guests can enjoy a great cup of coffee throughout the event.",
      "Our signature: cheeses, fruits, cured meats and accompaniments presented on a bar that becomes the centerpiece of your event.",
      "A variety of beautifully presented bites, perfect for sharing while your guests mingle.",
      "Welcome your guests with an unforgettable first impression from the moment they arrive.",
      "Platters and culinary proposals designed around your occasion, your taste and your guest count."
    ],

    "#charcuterie .eyebrow": "Signature service",
    "#charcuterie .feature__copy > p:not(.eyebrow)": "A table that steals the show: fine cheeses, fresh fruit, honey and a presentation crafted down to the last detail, with wood, flowers and greenery. We bring the complete experience to your event.",
    ".checks li": [
      "Setup and presentation crafted down to the last detail",
      "Ideal for weddings, grand openings and corporate events",
      "Pairs perfectly with our coffee station and welcome cocktail",
      "Real setups from our events",
      "Charcuterie, appetizers, fruit and more",
      "More videos on our Instagram"
    ],
    "#charcuterie .btn": "Book the Charcuterie Bar",

    "#galeria .eyebrow": "Gallery",
    "#galeria .h2": "Every detail <em>matters</em>.",
    ".g figcaption": [
      "Charcuterie table", "Grazing board & desserts", "Meatballs in sauce", "Appetizer station",
      "Charcuterie board", "Cheese board", "Mini cinnamon rolls", "Fruit & brie",
      "Brie with honey", "Gourmet mini croissants"
    ],

    "#chef .eyebrow": "My story",
    ".chef__quote": "“Flavor and Faith in every dish.”",
    ".chef__creds li": [
      "<strong>Culinary Arts Specialist</strong><span>Escuela Hotelera de San Juan, Mayagüez · 2018</span>",
      "<strong>Founder of La Patrona</strong><span>Since 2020</span>"
    ],
    ".chef__story p": [
      "My passion for cooking was born during a season of my life when circumstances pushed me to become independent. What began as a necessity turned into the discovery of a passion. I started cooking by watching videos, teaching myself and slowly discovering my culinary skills.",
      "That desire to learn and grow led me to train professionally as a Culinary Arts Specialist at the Escuela Hotelera de San Juan, Mayagüez campus, where I completed my studies in 2018.",
      "In 2020, La Patrona Food Service was born: a business that represents my story of effort, perseverance, growth and, above all, faith.",
      "<strong>My CEO is God</strong>, because this vision was born in His heart before it became a reality in my hands. Inspired by the words of the prophet Habakkuk 2:2-3, I wrote the vision down and ran with it, as the Lord had commanded me, trusting that everything would be fulfilled in His perfect time.",
      "Today I have the privilege of offering culinary experiences for family, corporate and private events, bringing flavor, quality, excellence and dedication to every table.",
      "La Patrona Food Service is much more than a business; it is the testimony of a woman who found in the kitchen an opportunity to reinvent herself, grow and serve others, knowing that God can turn our most challenging seasons into opportunities full of purpose.",
      "What once began out of necessity, I now live with passion, faith and purpose."
    ],
    ".chef__verse p": "“Though it tarry, wait for it; because it will surely come, it will not tarry.”",
    ".chef__verse cite": "Habakkuk 2:3 (KJV)",

    "#testimonios .eyebrow": "Reviews",
    "#testimonios .h2": "What our <em>clients say</em>.",
    ".reviews__score": "<span class=\"reviews__pct\">100%</span> recommend us · Facebook reviews",
    ".review blockquote": [
      "“I received La Patrona Food Service’s catering today. I give them 10 stars: excellent service, punctuality, presentation and, above all, flavor. Thank you for such excellent service!”",
      "“Excellent service, very responsible and an impeccable presentation. 100% recommended!”",
      "“Excellent service, the food was very good with a delicious flavor, and the delivery was right on time. I recommend her with my eyes closed.”",
      "“Excellent service. Very good food. Highly recommended.”",
      "“Super excellent food and service.”",
      null
    ],
    ".review figcaption span": [
      "Facebook · 2022 · Translated",
      "Facebook · 2024 · Translated",
      "Facebook · 2023 · Translated",
      "Facebook · 2025 · Translated",
      "Business · 2025 · Translated",
      null
    ],
    ".reviews__more a": "See all reviews on Facebook <span aria-hidden=\"true\">→</span>",

    ".services__more a": "Plan your event in 30 seconds <span aria-hidden=\"true\">→</span>",
    "#explora .eyebrow": "Explore the table",
    "#explora .h2": "Tap every <em>detail</em>.",
    "#explora .section__sub": "Every La Patrona table has a story. Tap the golden dots.",
    "#video .eyebrow": "On video",
    "#video .h2": "See it in <em>action</em>.",
    "#video .video-sec__copy > p:not(.eyebrow)": "This is what a La Patrona table feels like: every detail designed so your guests keep talking about it.",
    "#video .link-arrow": "See more on Instagram <span aria-hidden=\"true\">→</span>",
    ".video-sec__play span": "Play with sound",
    "#planifica .eyebrow": "Plan your event",
    "#planifica .h2": "Design it in <em>30 seconds</em>.",
    "#planifica .section__sub": "Pick what you have in mind and we’ll prepare a custom proposal.",
    ".pstep__label": [
      "<span>1</span> What are you celebrating?",
      "<span>2</span> How many guests?",
      "<span>3</span> What would you like to include?"
    ],
    '.pchips[data-group="tipo"] button': ["Wedding", "Birthday", "Corporate", "Family", "Private", "Other"],
    '.pchips[data-group="servicios"] button': ["Catering", "Charcuterie Bar", "Coffee station", "Appetizers", "Welcome cocktail", "Platters"],
    ".planner__title": "Your event",
    ".planner__wa span": "Send via WhatsApp",
    ".planner__fill": "Fill out my quote",

    ".process .eyebrow": "How we work",
    ".process .h2": "Simple, from start <em>to finish</em>.",
    ".steps h3": ["Tell us about your event", "Receive your proposal", "We confirm the details", "Enjoy your event"],
    ".steps p": [
      "Date, venue, type of event and number of guests.",
      "We design a menu and setup tailored to what you’re looking for.",
      "We fine-tune everything with you so nothing is left to chance.",
      "We take care of everything. You just welcome your guests."
    ],

    "#cotizar .eyebrow": "Quote",
    "#cotizar .h2": "Let’s make your event <em>unforgettable</em>.",
    ".quote__intro > p:not(.eyebrow)": "Fill out the form and we’ll get back to you with a personalized proposal. If you prefer, call or message us directly.",
    ".contact-list a > span": [
      "<small>Phone</small>787-922-6021",
      "<small>WhatsApp</small>Message us",
      "<small>Email</small>patronafoodservice@gmail.com",
      "<small>Facebook</small>La Patrona Food Service",
      "<small>Instagram</small>@lapatronafoodservice"
    ],
    ".field > span": [
      "Full name *", "Phone *", "Email *", "Event type *", "Event date",
      "Number of guests", "Town / venue", "Tell us more about your event"
    ],
    ".field select option": ["Select…", "Family", "Corporate", "Private", "Wedding", "Birthday", "Other"],
    ".chips legend": "Services of interest",
    ".chips span": ["Catering", "Coffee station", "Charcuterie Bar", "Appetizers", "Welcome cocktail", "Platters"],
    ".form button[type=submit]": "Send request",
    ".form__note": "We’ll get back to you as soon as possible. Your information is only used to contact you about your event.",

    ".footer__tag": "Flavor and Faith in every dish",
    ".footer__copy": "© <span id=\"year\"></span> La Patrona Food Service · Chef Dayline Valle. All rights reserved.",
    ".mobilebar a": ["Call", "WhatsApp", "Quote"],
    ".wa-float span": "Let’s talk"
  };

  const WA_EN = "https://wa.me/17879226021?text=Hi%2C%20I%27m%20interested%20in%20a%20quote%20for%20an%20event%20with%20La%20Patrona%20Food%20Service.";

  const EN_ATTR = {
    ".nav__brand": { "aria-label": "La Patrona Food Service, home" },
    "#navToggle": { "aria-label": "Open menu" },
    "#menu": { "aria-label": "Main" },
    ".hero__photo img": { alt: "Chef Dayline Valle in a red chef coat, smiling with her arms crossed" },
    ".intro__img img": { alt: "Platter of grapes, strawberries and blueberries garnished with an orchid" },
    "#charcuterie img": { alt: "Round bread bowl filled with dip, garnished with an orchid next to the Charcuterie sign" },
    "#lightbox": { "aria-label": "Gallery" },
    ".lightbox__close": { "aria-label": "Close" },
    ".lightbox__prev": { "aria-label": "Previous" },
    ".lightbox__next": { "aria-label": "Next" },
    ".feature__video": { "aria-label": "Round bread bowl filled with dip, garnished with an orchid next to the Charcuterie sign" },
    "#pInvitados": { "aria-label": "Number of guests" },
    ".promo__close": { "aria-label": "Close notice" },
    ".explore__prev": { "aria-label": "Previous" },
    ".explore__next": { "aria-label": "Next" },
    "#explora .explore__stage img": { alt: "La Patrona charcuterie table with salami roses, grapes, cheeses, pistachios and orchids" },
    ".g img": {
      alt: [
        "Charcuterie table with salami roses, grapes, cheeses, pistachios and orchids",
        "Board of cheeses, fruit and cured meats next to dessert cups",
        "Meatballs in sauce served in a chafing dish with an orchid",
        "Basket of croissants on a wooden crate next to cinnamon rolls",
        "Charcuterie board with grapes, a salami rose, fruit and cheeses",
        "Round board of fanned cheeses with a pepperoni rose",
        "Glazed mini cinnamon rolls garnished with an orchid",
        "Platter of strawberries, blueberries, blackberries, grapes and orange next to brie",
        "Brie cheese fanned out with cherry tomatoes and honey",
        "Ham and cheese mini croissants topped with cherry tomatoes"
      ]
    },
    ".chef__photo img": { alt: "Portrait of Chef Dayline Valle" },
    ".stars": { "aria-label": "5 out of 5" },
    ".footer__links": { "aria-label": "Contact" },
    ".mobilebar": { "aria-label": "Quick contact" },
    ".lang": { "aria-label": "Language" },
    ".wa-float": { "aria-label": "Message us on WhatsApp", href: WA_EN },
    '.contact-list a[data-track="contacto_whatsapp"]': { href: WA_EN },
    'meta[name="description"]': { content: "Catering and culinary experiences by Chef Dayline Valle for family, corporate and private events in Puerto Rico. Charcuterie Mobile Bar, coffee station, appetizers and welcome cocktails." }
  };

  const TITLE_EN = "La Patrona Food Service · Chef Dayline Valle | Catering in Puerto Rico";
  const TITLE_ES = document.title;

  // Guarda el español original la primera vez
  const original = new Map();
  const remember = (el, key, value) => {
    if (!original.has(el)) original.set(el, {});
    const o = original.get(el);
    if (!(key in o)) o[key] = value;
  };

  function forEachTarget(map, fn) {
    Object.keys(map).forEach((sel) => {
      const els = document.querySelectorAll(sel);
      els.forEach((el, i) => fn(el, map[sel], i));
    });
  }
  const pick = (val, i) => (Array.isArray(val) ? val[i] : val);

  function apply(lang) {
    const en = lang === "en";

    forEachTarget(EN_TEXT, (el, val, i) => {
      const v = pick(val, i);
      if (v == null) return;
      remember(el, "html", el.innerHTML);
      el.innerHTML = en ? v : original.get(el).html;
    });

    forEachTarget(EN_ATTR, (el, attrs, i) => {
      Object.keys(attrs).forEach((a) => {
        const v = pick(attrs[a], i);
        if (v == null) return;
        remember(el, "@" + a, el.getAttribute(a));
        el.setAttribute(a, en ? v : original.get(el)["@" + a]);
      });
    });

    document.documentElement.lang = en ? "en" : "es";
    document.title = en ? TITLE_EN : TITLE_ES;

    const year = document.getElementById("year");
    if (year) year.textContent = new Date().getFullYear();

    const hidden = document.querySelector('input[name="Idioma del cliente"]');
    if (hidden) hidden.value = en ? "Inglés" : "Español";

    document.querySelectorAll(".lang button").forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang))
    );

    try { localStorage.setItem("lang", lang); } catch (e) {}
  }

  // Idioma inicial: ?lang=en en la URL > lo que eligió antes > español
  let initial = "es";
  const q = new URLSearchParams(location.search).get("lang");
  if (q === "en" || q === "es") initial = q;
  else {
    try { if (localStorage.getItem("lang") === "en") initial = "en"; } catch (e) {}
  }
  if (initial === "en") apply("en");

  document.querySelectorAll(".lang button").forEach((b) =>
    b.addEventListener("click", () => {
      apply(b.dataset.lang);
      if (typeof window.gtag === "function") gtag("event", "idioma_" + b.dataset.lang);
    })
  );
})();
