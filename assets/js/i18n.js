/* =========================================================
   Traducción ES / EN
   - El español está escrito directamente en index.html.
   - Aquí está el inglés: selector CSS → texto (o lista de textos,
     uno por cada elemento que coincide, en orden; null = no cambiar).
   ========================================================= */
(function () {
  const EN_TEXT = {
    ".skip": "Skip to content",
    "#menu a": ["Services", "Charcuterie Bar", "Gallery", "The chef", "Reviews", "Get a quote"],

    ".hero .kicker": "Catering &amp; Charcuterie Mobile Bar <span class=\"dot\">·</span> <span class=\"kicker__place\">Puerto Rico</span>",
    ".hero__title": "Your guests will be talking about <em>this table.</em>",
    ".hero__lead": "Chef Dayline Valle prepares and sets up the catering for your wedding, birthday or company event. You welcome your guests; we take care of the table.",
    ".hero__cta .btn--red span": "Get a quote on WhatsApp",
    ".hero__cta .btn--line span": "Plan your event",
    ".proof__t": [
      "<strong>100%</strong> recommend her on Facebook",
      "<strong>Since 2020</strong> serving events",
      "<strong>Trained chef</strong>, Escuela Hotelera graduate"
    ],
    ".stamp__mid": "Est.<br>2020",
    ".hero__sign": "<span>Chef &amp; founder</span>Dayline Valle",

    "#servicios .label": "<span class=\"label__n\">01</span>The menu",
    "#servicios .h2": "Everything your event <em>needs</em>.",
    "#servicios .head__sub": "Pick one or combine them. Tap <b>Add</b> and we’ll put together a proposal for your event and your budget.",
    ".mitem__t": [
      "Charcuterie Mobile Bar <span class=\"tag\">House signature</span>",
      "Event catering", "Appetizer station", "Custom platters", "Coffee station", "Welcome cocktail"
    ],
    ".mitem__d": [
      "A bar of cheeses, fruit, cured meats and accompaniments, set up at your event venue.",
      "Full-service catering for birthdays, weddings, baptisms, business meetings and more.",
      "Assorted bites for your guests to snack on while they talk.",
      "Platters put together for the occasion and your guest count.",
      "Coffee served from its own station for the whole event.",
      "A drink to greet your guests as soon as they arrive."
    ],
    ".menu__foot .btn span": "See my event",

    "#charcuterie .label": "<span class=\"label__n\">02</span>Signature service",
    ".feature__lead": "Fine cheeses, fresh fruit and honey, served on wood with flowers and greenery. We bring it and set it up at your event venue.",
    ".feature__facts dt": ["Perfect for", "Pairs with"],
    ".feature__facts dd": ["Weddings, grand openings and corporate events", "Coffee station and welcome cocktail"],
    "#charcuterie .btn span": "Book the Charcuterie Bar",

    "#explora .label": "<span class=\"label__n\">03</span>Explore the table",
    "#explora .h2": "See every <em>detail</em>.",
    "#explora .head__sub": "Tap the dots to see what goes into each part of one of our tables.",

    "#galeria .label": "<span class=\"label__n\">04</span>Gallery",
    "#galeria .h2": "Real tables, <em>from our events</em>.",
    "#galeria .head__sub": "Tap a photo to see it larger.",
    ".g figcaption": [
      "Charcuterie board", "Grazing board & desserts", "Meatballs in sauce", "Appetizer station",
      "Brie with honey", "Cheese board", "Mini cinnamon rolls", "Gourmet mini croissants", "Fruit & brie"
    ],
    ".gallery__more a": "More photos on Instagram <svg aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg>",

    "#testimonios .label": "<span class=\"label__n\">05</span>Reviews",
    "#testimonios .h2": "What our <em>clients say</em>.",
    ".reviews__pct-t": "recommend her on Facebook",
    ".review blockquote": [
      "“I received La Patrona Food Service’s catering. I give them 10 stars: excellent service, punctuality, presentation and, above all, flavor. Thank you for such excellent service!”",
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
    ".reviews__more a": "See all reviews on Facebook <svg aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg>",

    "#chef .label": "<span class=\"label__n\">06</span>The chef",
    "#chef .h2": "What began out of necessity is now <em>passion, faith and purpose</em>.",
    ".chef__photo figcaption": "Dayline Valle, chef and founder",
    ".chef__lead": "Dayline taught herself to cook by watching videos, during a season when she had to make it on her own. She then graduated in Culinary Arts and founded La Patrona Food Service in 2020.",
    ".chef__creds li": [
      "<strong>Culinary Arts Specialist</strong><span>Escuela Hotelera de San Juan, Mayagüez · 2018</span>",
      "<strong>Founder of La Patrona</strong><span>Since 2020</span>"
    ],
    ".chef__more-open": "Read her full story",
    ".chef__more-close": "Close",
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

    "#video .label": "<span class=\"label__n\">07</span>On video",
    "#video .h2": "Half a minute <em>at our tables</em>.",
    "#video .video-sec__copy > p:not(.label)": "A tour of our charcuterie, appetizer and fruit tables, made from photos of real events.",
    "#video .link": "See more on Instagram <svg aria-hidden=\"true\"><use href=\"#i-arrow\"/></svg>",
    ".video-sec__play span": "Play with sound",

    ".process .label": "<span class=\"label__n\">08</span>How it works",
    ".process .h2": "From idea to table, <em>in four steps</em>.",
    ".steps h3": ["Tell us about your event", "Receive your proposal", "We confirm the details", "Enjoy your event"],
    ".steps p": [
      "Date, venue, type of event and number of guests.",
      "We put together a menu and setup tailored to what you’re looking for.",
      "We fine-tune everything with you so nothing is left to chance.",
      "We take care of everything. You just welcome your guests."
    ],

    "#planifica .label": "<span class=\"label__n\">09</span>Plan your event",
    "#planifica .h2": "Design it in <em>30 seconds</em>.",
    "#planifica .head__sub": "Pick what you have in mind and send it on WhatsApp. We’ll reply with a custom proposal.",
    ".pstep__label": [
      "<span>1</span> What are you celebrating?",
      "<span>2</span> How many guests?",
      "<span>3</span> What would you like to include?"
    ],
    '.pchips[data-group="tipo"] button': ["Wedding", "Birthday", "Corporate", "Family", "Private", "Other"],
    '.pchips[data-group="servicios"] button': ["Catering", "Charcuterie Bar", "Coffee station", "Appetizers", "Welcome cocktail", "Platters"],
    ".planner__title": "Your event",
    ".planner__wa span": "Send on WhatsApp",
    ".planner__fill": "I’d rather fill out the form",

    "#cotizar .label": "<span class=\"label__n\">10</span>Quote",
    "#cotizar .h2": "Let’s make your event <em>unforgettable</em>.",
    ".quote__lead": "Fill out the form and we’ll get back to you with a personalized proposal. If you prefer, call or message us directly.",
    ".contact-list a > span": [
      "<small>Phone</small>787-922-6021",
      "<small>WhatsApp</small>Message us",
      "<small>Email</small>patronafoodservice@gmail.com",
      "<small>Instagram</small>@lapatronafoodservice",
      "<small>Facebook</small>La Patrona Food Service"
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

    ".footer__tag": "Flavor and Faith <em>in every dish.</em>",
    ".footer__h": ["Contact", "Follow us", "Service"],
    ".footer__p": "Catering and Charcuterie Mobile Bar for events in Puerto Rico.",
    ".footer__copy": "© <span id=\"year\"></span> La Patrona Food Service · Chef Dayline Valle",
    ".mobilebar a span": ["Call", "Quote on WhatsApp"],
    ".wa-float span": "Let’s talk"
  };

  const WA_EN = "https://wa.me/17879226021?text=Hi%2C%20I%27m%20interested%20in%20a%20quote%20for%20an%20event%20with%20La%20Patrona%20Food%20Service.";

  const EN_ATTR = {
    ".nav__brand": { "aria-label": "La Patrona Food Service, home" },
    "#navToggle": { "aria-label": "Open menu" },
    "#menu": { "aria-label": "Main" },
    ".hero__chef img": { alt: "Chef Dayline Valle in a red chef coat, smiling with her arms crossed" },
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
        "Charcuterie board with grapes, a salami rose, fruit and cheeses",
        "Board of cheeses, fruit and cured meats next to dessert cups",
        "Meatballs in sauce served in a chafing dish with an orchid",
        "Basket of croissants on a wooden crate next to cinnamon rolls",
        "Brie cheese fanned out with cherry tomatoes and honey",
        "Round board of fanned cheeses with a pepperoni rose",
        "Glazed mini cinnamon rolls garnished with an orchid",
        "Ham and cheese mini croissants topped with cherry tomatoes",
        "Platter of strawberries, blueberries, blackberries, grapes and orange next to brie"
      ]
    },
    ".chef__photo img": { alt: "Portrait of Chef Dayline Valle" },
    ".stars": { "aria-label": "5 out of 5" },
    ".mobilebar": { "aria-label": "Quick contact" },
    ".lang": { "aria-label": "Language" },
    ".wa-float": { "aria-label": "Message us on WhatsApp", href: WA_EN },
    '.contact-list a[data-track="contacto_whatsapp"]': { href: WA_EN },
    '.hero__cta a[data-track="hero_whatsapp"]': { href: WA_EN },
    '.mobilebar a.is-main': { href: WA_EN },
    ".hero__food img": { alt: "Charcuterie table with salami roses, grapes and orchids" },
    ".footer__links": { "aria-label": ["Contact", "Social"] },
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
