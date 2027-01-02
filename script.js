/* =========================================================
   Bruma Café — Configuración editable
   Cambiá aquí el nombre, WhatsApp, dirección, horarios y carta.
   ========================================================= */
const CAFE_CONFIG = {
  brandName: "Bruma",
  fullName: "Bruma Café",
  tagline: "Café de especialidad",
  whatsappNumber: "5493755414272", // Número real de WhatsApp (sin + ni espacios)
  phoneDisplay: "+54 9 3755 41-4272",
  email: "hola@brumacafe.com",
  instagramHandle: "@bruma.cafe",
  instagramUrl: "https://instagram.com",
  address: "Gurruchaga 1742, Palermo Viejo, CABA",
  coordinates: { lat: -34.5889, lng: -58.4265 },
  currencySymbol: "$",
  // Horarios en formato 24h por día (0 = domingo, 6 = sábado)
  schedule: [
    {
      label: "Lunes a Viernes",
      display: "08:00 – 20:00",
      days: [1, 2, 3, 4, 5],
      open: "08:00",
      close: "20:00",
    },
    {
      label: "Sábados",
      display: "09:00 – 21:00",
      days: [6],
      open: "09:00",
      close: "21:00",
    },
    {
      label: "Domingos y Feriados",
      display: "09:30 – 19:30",
      days: [0],
      open: "09:30",
      close: "19:30",
    },
  ],
};

/*
  Todos los productos y fotos originales se conservan intactos,
  reorganizados en las pestañas:
    - "cafe": cafés calientes y fríos
    - "otras-bebidas": tés, infusiones, limonadas y jugos (sin café)
    - "postres": pastelería, tortas y dulces
    - "salados": opciones saladas (desplegable discreto dentro de Postres)
*/
const MENU_ITEMS = [
  // ================= CAFÉ (calientes y fríos) =================
  {
    id: "flat-white",
    name: "Flat White",
    group: "cafe",
    sublabel: "Café caliente",
    price: 4400,
    description:
      "Doble espresso de origen y leche texturizada sedosa con arte latte clásico. Disponible con leche vegetal.",
    dietary: ["Sin Gluten"],
    featured: true,
    image: "assets/fav-flatwhite.jpg",
    imageAlt: "Flat White en taza de cerámica crema artesanal con arte latte rosetta",
    badge: "Favorito",
  },
  {
    id: "filtrado-v60",
    name: "Filtrado V60",
    group: "cafe",
    sublabel: "Método manual",
    price: 4800,
    description:
      "Extracción manual al momento con perfil limpio, dulzor de miel y acidez cítrica brillante.",
    dietary: ["Vegano", "Sin Gluten"],
    featured: true,
    image: "assets/about-roastery.jpg",
    imageAlt: "Barista preparando un café filtrado V60 con tetera cuello de cisne",
    badge: "Origen único",
  },
  {
    id: "cold-brew-naranja",
    name: "Cold Brew Naranja & Tónica",
    group: "cafe",
    sublabel: "Café frío",
    price: 5400,
    description:
      "Macerado en frío durante 18 horas sobre agua tónica artesanal y rodaja de naranja deshidratada.",
    dietary: ["Vegano", "Sin Gluten"],
    featured: true,
    image: "assets/fav-coldbrew.jpg",
    imageAlt: "Vaso acanalado de cold brew con tónica, hielo cristalino y rodaja de naranja",
    badge: "Café frío",
  },
  {
    id: "espresso-doble",
    name: "Espresso Doble",
    group: "cafe",
    sublabel: "Caliente",
    price: 3400,
    description:
      "Extracción de 18 g de Colombia Huila con cuerpo cremoso y notas a cacao amargo y avellana.",
    dietary: ["Vegano", "Sin Gluten"],
    image: "assets/espresso-doble.jpg",
    imageAlt: "Espresso doble recién servido en taza de cafetería con luz cálida",
  },
  {
    id: "capuccino-casa",
    name: "Capuccino de la Casa",
    group: "cafe",
    sublabel: "Caliente",
    price: 4300,
    description:
      "Doble shot, espuma cremosa aterciopelada y toque opcional de cacao amargo orgánico.",
    dietary: ["Sin Gluten"],
    image: "assets/capuccino-casa.jpg",
    imageAlt: "Capuccino cremoso con arte latte en taza de cerámica",
  },
  {
    id: "latte-avena-cardamomo",
    name: "Latte de Avena y Cardamomo",
    group: "cafe",
    sublabel: "Caliente",
    price: 5100,
    description:
      "Espresso balanceado, bebida de avena barista y sirope casero de cardamomo recién molido.",
    dietary: ["Vegano", "Sin Gluten"],
    image: "assets/latte-avena-cardamomo.jpg",
    imageAlt: "Latte caliente con arte latte sobre mesa de madera",
  },
  {
    id: "iced-latte-caramelo",
    name: "Iced Latte Caramelo Salado",
    group: "cafe",
    sublabel: "Café frío",
    price: 5300,
    description:
      "Doble espresso sobre hielo cristal, leche a elección y caramelo artesanal con sal marina.",
    dietary: ["Sin Gluten"],
    image: "assets/iced-latte-caramelo.jpg",
    imageAlt: "Vaso de iced latte de caramelo salado con hielo",
  },
  {
    id: "espresso-tonic-romero",
    name: "Espresso Tonic de Romero",
    group: "cafe",
    sublabel: "Café frío",
    price: 5100,
    description:
      "Shot intenso de tueste medio, tónica botánica seca y rama fresca de romero de huerta.",
    dietary: ["Vegano", "Sin Gluten"],
    image: "assets/espresso-tonic-romero.jpg",
    imageAlt: "Espresso tonic frío con hielo y toque cítrico",
  },

  // ================= OTRAS BEBIDAS (sin café) =================
  {
    id: "matcha-latte-frio",
    name: "Matcha Latte Helado",
    group: "otras-bebidas",
    sublabel: "Té frío",
    price: 5600,
    description:
      "Matcha ceremonial japonés batido con chasen sobre hielo y bebida de almendras cremosa.",
    dietary: ["Vegano", "Sin Gluten"],
    image: "https://images.pexels.com/photos/8004561/pexels-photo-8004561.jpeg?auto=compress&cs=tinysrgb&w=800",
    imageAlt: "Vaso de matcha latte helado con leche vegetal",
  },
  {
    id: "chai-latte-especiado",
    name: "Chai Latte Especiado",
    group: "otras-bebidas",
    sublabel: "Infusión tibia",
    price: 4900,
    description:
      "Té negro infusionado con canela, jengibre, cardamomo y clavo sobre leche cremosa a elección.",
    dietary: ["Sin Gluten"],
    image: "https://images.pexels.com/photos/11833310/pexels-photo-11833310.jpeg?auto=compress&cs=tinysrgb&w=800",
    imageAlt: "Chai latte especiado en taza de cerámica con rama de canela",
  },
  {
    id: "limonada-hibiscus",
    name: "Limonada de Hibiscus & Jengibre",
    group: "otras-bebidas",
    sublabel: "Fría",
    price: 4300,
    description:
      "Infusión fría de flores de hibiscus, jugo de limón recién exprimido, toque de jengibre y soda.",
    dietary: ["Vegano", "Sin Gluten"],
    image: "https://images.pexels.com/photos/17429050/pexels-photo-17429050.jpeg?auto=compress&cs=tinysrgb&w=800",
    imageAlt: "Vaso refrescante de limonada de hibiscus con hielo y lima",
  },
  {
    id: "jugo-naranja-curcuma",
    name: "Jugo Natural de Naranja & Cúrcuma",
    group: "otras-bebidas",
    sublabel: "Jugo prensado",
    price: 4500,
    description:
      "Naranjas dulces exprimidas al momento con zanahoria fresca, cúrcuma rallada y un dejo de miel o agave.",
    dietary: ["Vegano", "Sin Gluten"],
    image: "https://images.pexels.com/photos/14510445/pexels-photo-14510445.jpeg?auto=compress&cs=tinysrgb&w=800",
    imageAlt: "Vaso de jugo natural de naranja recién exprimido sobre mesa de madera",
  },

  // ================= POSTRES (pastelería, tortas y dulces) =================
  {
    id: "rollo-cardamomo",
    name: "Rollo de Cardamomo",
    group: "postres",
    sublabel: "Pastelería",
    price: 4200,
    description:
      "Masa trenzada de fermentación lenta con manteca, cardamomo tostado y azúcar perlada.",
    dietary: [],
    featured: true,
    image: "assets/fav-cardamomo.jpg",
    imageAlt: "Rollo trenzado de cardamomo brillante sobre plato de cerámica moteado",
    badge: "Horneado hoy",
  },
  {
    id: "croissant-manteca",
    name: "Croissant de Manteca",
    group: "postres",
    sublabel: "Laminado",
    price: 3800,
    description:
      "Laminado clásico de corteza hojaldrada y miga alveolar ligera, tibio desde las ocho.",
    dietary: [],
    image: "https://images.pexels.com/photos/3892469/pexels-photo-3892469.jpeg?auto=compress&cs=tinysrgb&w=800",
    imageAlt: "Croissant artesanal de manteca recién horneado",
  },
  {
    id: "cookie-choco-avellana",
    name: "Cookie de Chocolate & Avellana",
    group: "postres",
    sublabel: "Dulce",
    price: 3900,
    description:
      "Elaborada con harina de almendras, chocolate 70% cacao, avellanas tostadas y escamas de sal.",
    dietary: ["Sin Gluten"],
    image: "assets/cookie-choco-avellana.jpg",
    imageAlt: "Cookie artesanal con chips de chocolate en plato de cerámica",
  },
  {
    id: "budin-limon-amapola",
    name: "Budín de Limón y Amapola",
    group: "postres",
    sublabel: "Pastelería",
    price: 4100,
    description:
      "Húmedo y aromático, preparado con aceite de oliva suave, ralladura cítrica y semillas de amapola.",
    dietary: ["Vegano"],
    image: "assets/budin-limon-amapola.jpg",
    imageAlt: "Porción de budín de limón sobre tabla de madera",
  },
  {
    id: "tarta-almendras-peras",
    name: "Tarta de Almendras y Peras",
    group: "postres",
    sublabel: "Torta",
    price: 5200,
    description:
      "Base crocante de trigo sarraceno, crema vegetal de vainilla en rama y peras asadas a la canela.",
    dietary: ["Vegano", "Sin Gluten"],
    image: "https://images.pexels.com/photos/15560046/pexels-photo-15560046.jpeg?auto=compress&cs=tinysrgb&w=800",
    imageAlt: "Tarta casera de peras asadas y almendras",
  },

  // ================= SALADOS (conservados en desplegable discreto) =================
  {
    id: "tostada-palta",
    name: "Tostada de Masa Madre & Palta",
    group: "salados",
    sublabel: "Salado",
    price: 7600,
    description:
      "Pan de campo tostado, palta pisada, cherrys asados al oliva, sésamo tostado y brotes frescos.",
    dietary: ["Vegano"],
    featured: true,
    image: "assets/fav-tostada.jpg",
    imageAlt: "Tostada de masa madre con palta pisada, tomates cherry asados y sésamo",
    badge: "Brunch",
  },
  {
    id: "bowl-huevos-ricotta",
    name: "Huevos Revueltos & Ricotta",
    group: "salados",
    sublabel: "Salado",
    price: 8400,
    description:
      "Huevos pastoriles cremosos, ricotta tibia, hierbas aromáticas y pan artesanal libre de gluten.",
    dietary: ["Sin Gluten"],
    image: "assets/bowl-huevos-ricotta.jpg",
    imageAlt: "Desayuno con huevos revueltos cremosos y pan tostado",
  },
  {
    id: "sandwich-hongos",
    name: "Sándwich de Hongos Asados",
    group: "salados",
    sublabel: "Salado",
    price: 8200,
    description:
      "Portobellos glaseados al tomillo, hummus de zanahoria asada y rúcula en ciabatta tibia.",
    dietary: ["Vegano"],
    image: "assets/sandwich-hongos.jpg",
    imageAlt: "Tostón artesanal de hongos salteados en plato oscuro",
  },
  {
    id: "arepa-maiz-cabra",
    name: "Arepa de Maíz & Queso de Cabra",
    group: "salados",
    sublabel: "Salado",
    price: 7900,
    description:
      "Maíz blanco grillado al momento, palta fresca, queso de cabra tibio y pico de gallo suave.",
    dietary: ["Sin Gluten"],
    image: "assets/arepa-maiz-cabra.jpg",
    imageAlt: "Arepa artesanal servida con guarnición fresca",
  },
];

const TAB_IDS = ["cafe", "otras-bebidas", "postres", "reservar"];

/* =========================================================
   Estado de la aplicación
   ========================================================= */
const state = {
  activeTab: "cafe",
  dietary: new Set(),
  cart: new Map(), // id -> quantity
  deliveryMode: "Retiro en barra",
};

const el = {
  header: document.getElementById("site-header"),
  menuToggle: document.getElementById("menu-toggle"),
  mobileNav: document.getElementById("mobile-nav"),
  mobileNavClose: document.getElementById("mobile-nav-close"),
  mobileNavBackdrop: document.getElementById("mobile-nav-backdrop"),
  mobileStatusText: document.getElementById("mobile-status-text"),
  heroOpenStatus: document.getElementById("hero-open-status"),
  heroStatusDot: document.getElementById("hero-status-dot"),
  experience: document.getElementById("experiencia"),
  tabButtons: Array.from(document.querySelectorAll(".primary-tab")),
  tabPanels: {
    cafe: document.getElementById("panel-cafe"),
    "otras-bebidas": document.getElementById("panel-otras-bebidas"),
    postres: document.getElementById("panel-postres"),
    reservar: document.getElementById("panel-reservar"),
  },
  navTabLinks: Array.from(document.querySelectorAll(".nav-tab-link")),
  listCafe: document.getElementById("list-cafe"),
  emptyCafe: document.getElementById("empty-cafe"),
  listOtrasBebidas: document.getElementById("list-otras-bebidas"),
  emptyOtrasBebidas: document.getElementById("empty-otras-bebidas"),
  listPostres: document.getElementById("list-postres"),
  emptyPostres: document.getElementById("empty-postres"),
  listSalados: document.getElementById("list-salados"),
  menuFootnote: document.getElementById("menu-footnote"),
  // Reserva
  reservationForm: document.getElementById("reservation-form"),
  resName: document.getElementById("res-name"),
  resGuests: document.getElementById("res-guests"),
  resDate: document.getElementById("res-date"),
  resTime: document.getElementById("res-time"),
  resNotes: document.getElementById("res-notes"),
  reserveError: document.getElementById("reserve-error"),
  reserveConfirmation: document.getElementById("reserve-confirmation"),
  confirmCode: document.getElementById("confirm-code"),
  confirmSummary: document.getElementById("confirm-summary"),
  confirmWhatsappBtn: document.getElementById("confirm-whatsapp-btn"),
  reserveNewBtn: document.getElementById("reserve-new-btn"),
  // Pedido WhatsApp
  headerOrderBtn: document.getElementById("header-order-btn"),
  headerOrderBadge: document.getElementById("header-order-badge"),
  drawer: document.getElementById("order-drawer"),
  drawerBackdrop: document.getElementById("drawer-backdrop"),
  drawerClose: document.getElementById("drawer-close"),
  drawerEmpty: document.getElementById("drawer-empty"),
  drawerBrowseBtn: document.getElementById("drawer-browse-btn"),
  cartList: document.getElementById("cart-list"),
  drawerOptions: document.getElementById("drawer-options"),
  drawerTotalRow: document.getElementById("drawer-total-row"),
  drawerTotal: document.getElementById("drawer-total"),
  customerName: document.getElementById("customer-name"),
  customerNotes: document.getElementById("customer-notes"),
  sendWhatsappOrder: document.getElementById("send-whatsapp-order"),
  sendWhatsappLabel: document.getElementById("send-whatsapp-label"),
  whatsappFloat: document.getElementById("whatsapp-float"),
  whatsappBadge: document.getElementById("whatsapp-badge"),
  toast: document.getElementById("toast"),
  currentYear: document.getElementById("current-year"),
  directionsLink: document.getElementById("directions-link"),
};

/* =========================================================
   Utilidades
   ========================================================= */
function formatPrice(amount) {
  return `${CAFE_CONFIG.currencySymbol}${amount.toLocaleString("es-AR")}`;
}

function buildWhatsAppUrl(message) {
  return `https://wa.me/${CAFE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function parseMinutes(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function toLocalISODate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

let toastTimer = null;
function hideToast() {
  if (!el.toast) return;
  window.clearTimeout(toastTimer);
  el.toast.classList.remove("is-visible");
  el.toast.hidden = true;
}

function showToast(message) {
  if (!el.toast) return;
  el.toast.textContent = message;
  el.toast.hidden = false;
  requestAnimationFrame(() => {
    el.toast.classList.add("is-visible");
  });
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    el.toast.classList.remove("is-visible");
    window.setTimeout(() => {
      el.toast.hidden = true;
    }, 260);
  }, 2400);
}

function renderDietTags(dietary = []) {
  return dietary
    .map((tag) => {
      const cls = tag === "Vegano" ? "is-vegan" : "is-gf";
      return `<span class="diet-tag ${cls}">${escapeHtml(tag)}</span>`;
    })
    .join("");
}

function renderActionControl(itemId) {
  const qty = state.cart.get(itemId) || 0;
  if (qty > 0) {
    return `
      <div class="qty-stepper" data-item-id="${escapeHtml(itemId)}">
        <button type="button" data-action="dec" data-id="${escapeHtml(itemId)}" aria-label="Quitar una unidad">−</button>
        <span>${qty}</span>
        <button type="button" data-action="inc" data-id="${escapeHtml(itemId)}" aria-label="Sumar una unidad">+</button>
      </div>
    `;
  }
  return `
    <button type="button" class="add-btn" data-action="add" data-id="${escapeHtml(itemId)}">
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true">
        <path d="M10 4v12M4 10h12" />
      </svg>
      <span>Agregar</span>
    </button>
  `;
}

function getScheduleForDay(dayIndex) {
  return (
    CAFE_CONFIG.schedule.find((slot) => slot.days.includes(dayIndex)) ||
    CAFE_CONFIG.schedule[0]
  );
}

/* =========================================================
   Hidratar datos de marca desde CAFE_CONFIG
   ========================================================= */
function hydrateBrand() {
  document.title = `${CAFE_CONFIG.fullName} — ${CAFE_CONFIG.tagline}`;

  document.querySelectorAll("[data-brand-name]").forEach((node) => {
    node.textContent = CAFE_CONFIG.brandName;
  });
  document.querySelectorAll("[data-brand-fullname]").forEach((node) => {
    node.textContent = CAFE_CONFIG.fullName;
  });
  document.querySelectorAll("[data-brand-tagline]").forEach((node) => {
    node.textContent = CAFE_CONFIG.tagline;
  });
  document.querySelectorAll("[data-cafe-address]").forEach((node) => {
    node.textContent = CAFE_CONFIG.address;
  });
  document.querySelectorAll("[data-cafe-phone-display]").forEach((node) => {
    node.textContent = CAFE_CONFIG.phoneDisplay;
  });

  const genericWaUrl = buildWhatsAppUrl(
    `¡Hola ${CAFE_CONFIG.fullName}! Quisiera hacer un pedido o consulta.`
  );
  document.querySelectorAll("[data-whatsapp-direct]").forEach((node) => {
    node.href = genericWaUrl;
  });

  if (el.directionsLink) {
    const { lat, lng } = CAFE_CONFIG.coordinates;
    el.directionsLink.href = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
  }

  if (el.currentYear) {
    el.currentYear.textContent = String(new Date().getFullYear());
  }

  // Contadores en las pestañas
  const countCafe = MENU_ITEMS.filter((i) => i.group === "cafe").length;
  const countBebidas = MENU_ITEMS.filter((i) => i.group === "otras-bebidas").length;
  const countPostres = MENU_ITEMS.filter((i) => i.group === "postres").length;
  const c1 = document.getElementById("count-cafe");
  const c2 = document.getElementById("count-otras-bebidas");
  const c3 = document.getElementById("count-postres");
  if (c1) c1.textContent = String(countCafe);
  if (c2) c2.textContent = String(countBebidas);
  if (c3) c3.textContent = String(countPostres);
}

/* =========================================================
   Estado en vivo ("Abierto ahora" / horario de hoy)
   ========================================================= */
function renderStatus() {
  const now = new Date();
  const slot = getScheduleForDay(now.getDay());
  const currentMins = now.getHours() * 60 + now.getMinutes();
  const isOpen =
    currentMins >= parseMinutes(slot.open) &&
    currentMins < parseMinutes(slot.close);

  if (el.heroOpenStatus) {
    el.heroOpenStatus.textContent = isOpen
      ? `Abierto ahora · hasta ${slot.close}`
      : `Hoy · ${slot.display}`;
  }
  if (el.heroStatusDot) {
    el.heroStatusDot.classList.toggle("is-closed", !isOpen);
  }
  if (el.mobileStatusText) {
    el.mobileStatusText.textContent = isOpen
      ? `Abierto ahora · Cierra ${slot.close}`
      : `Horario de hoy: ${slot.display}`;
  }
}

/* =========================================================
   Renderizado de productos por pestaña
   ========================================================= */
function matchesDiet(item) {
  return [...state.dietary].every((tag) => item.dietary.includes(tag));
}

function renderProductCard(item) {
  return `
    <article class="product-card">
      <div class="product-media">
        <img
          src="${escapeHtml(item.image)}"
          alt="${escapeHtml(item.imageAlt || item.name)}"
          width="800"
          height="600"
          decoding="async"
        />
        ${item.badge ? `<span class="fav-badge">${escapeHtml(item.badge)}</span>` : ""}
      </div>
      <div class="product-body">
        <div class="menu-card-head">
          <h3 class="menu-card-title">${escapeHtml(item.name)}</h3>
          <span class="price">${formatPrice(item.price)}</span>
        </div>
        <p class="menu-card-desc">${escapeHtml(item.description)}</p>
        <div class="menu-card-foot">
          <div class="menu-card-tags">
            ${item.sublabel ? `<span class="category-tag">${escapeHtml(item.sublabel)}</span>` : ""}
            ${renderDietTags(item.dietary)}
          </div>
          ${renderActionControl(item.id)}
        </div>
      </div>
    </article>
  `;
}

function renderAllGroups() {
  // Café (todos con fotografía uniforme)
  const cafeItems = MENU_ITEMS.filter((i) => i.group === "cafe" && matchesDiet(i));
  el.listCafe.innerHTML = cafeItems.map(renderProductCard).join("");
  el.listCafe.hidden = cafeItems.length === 0;
  el.emptyCafe.hidden = cafeItems.length > 0;

  // Otras Bebidas (todos con fotografía uniforme)
  const bebidasItems = MENU_ITEMS.filter(
    (i) => i.group === "otras-bebidas" && matchesDiet(i)
  );
  el.listOtrasBebidas.innerHTML = bebidasItems.map(renderProductCard).join("");
  el.listOtrasBebidas.hidden = bebidasItems.length === 0;
  el.emptyOtrasBebidas.hidden = bebidasItems.length > 0;

  // Postres (todos con fotografía uniforme)
  const postresItems = MENU_ITEMS.filter(
    (i) => i.group === "postres" && matchesDiet(i)
  );
  el.listPostres.innerHTML = postresItems.map(renderProductCard).join("");
  el.listPostres.hidden = postresItems.length === 0;
  el.emptyPostres.hidden = postresItems.length > 0;

  // Salados (conservados con fotografía uniforme dentro del desplegable)
  const saladosItems = MENU_ITEMS.filter((i) => i.group === "salados");
  el.listSalados.innerHTML = saladosItems.map(renderProductCard).join("");
}

function syncDietaryChipsUI() {
  document.querySelectorAll(".diet-chip[data-diet]").forEach((chip) => {
    const active = state.dietary.has(chip.dataset.diet);
    chip.classList.toggle("is-active", active);
    chip.setAttribute("aria-pressed", String(active));
  });
}

/* =========================================================
   Cambio suave entre las 4 pestañas principales
   ========================================================= */
function activateTab(tabId, options = {}) {
  if (!TAB_IDS.includes(tabId)) return;
  const { scrollToTabs = false, focusTab = false } = options;

  state.activeTab = tabId;

  // Actualizar botones del tablist
  el.tabButtons.forEach((btn) => {
    const isActive = btn.dataset.tab === tabId;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
    btn.tabIndex = isActive ? 0 : -1;
    if (isActive) {
      // Asegurar que la pestaña activa sea visible si hay scroll horizontal en móvil
      btn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      if (focusTab) btn.focus();
    }
  });

  // Actualizar enlaces activos en navegación superior
  el.navTabLinks.forEach((link) => {
    link.classList.toggle("is-active", link.dataset.gotoTab === tabId);
  });

  // Mostrar solo el panel seleccionado con transición fade-in limpia
  Object.entries(el.tabPanels).forEach(([id, panel]) => {
    if (!panel) return;
    const isTarget = id === tabId;
    if (isTarget) {
      panel.hidden = false;
      panel.classList.remove("is-active");
      void panel.offsetWidth; // Reinicia animación fade-in
      panel.classList.add("is-active");
    } else {
      panel.hidden = true;
      panel.classList.remove("is-active");
    }
  });

  // Ocultar nota del menú en la pestaña Reservar Mesa
  if (el.menuFootnote) {
    el.menuFootnote.hidden = tabId === "reservar";
  }

  if (scrollToTabs && el.experience) {
    const headerOffset = el.header ? el.header.offsetHeight : 68;
    const targetTop =
      el.experience.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
  }
}

/* =========================================================
   Formulario de reserva de mesa
   ========================================================= */
function populateTimeSlots(dateStr) {
  if (!el.resTime) return;
  const previous = el.resTime.value;
  let dayIndex = new Date().getDay();
  if (dateStr) {
    const [y, m, d] = dateStr.split("-").map(Number);
    dayIndex = new Date(y, m - 1, d).getDay();
  }
  const slot = getScheduleForDay(dayIndex);
  const start = parseMinutes(slot.open) + 30;
  const end = parseMinutes(slot.close) - 30;

  const options = [];
  for (let mins = start; mins <= end; mins += 30) {
    const h = String(Math.floor(mins / 60)).padStart(2, "0");
    const m = String(mins % 60).padStart(2, "0");
    options.push(`${h}:${m}`);
  }

  el.resTime.innerHTML = options
    .map((time) => `<option value="${time}">${time} hs</option>`)
    .join("");

  if (options.includes(previous)) {
    el.resTime.value = previous;
  } else if (options.includes("11:00")) {
    el.resTime.value = "11:00";
  } else if (options.length > 0) {
    el.resTime.value = options[0];
  }
}

function initReservationForm() {
  if (!el.resDate) return;
  const today = new Date();
  const minDate = toLocalISODate(today);
  el.resDate.min = minDate;
  el.resDate.value = minDate;
  populateTimeSlots(minDate);

  el.resDate.addEventListener("change", () => {
    populateTimeSlots(el.resDate.value);
  });

  el.reservationForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = el.resName.value.trim();
    const guests = el.resGuests.value;
    const dateVal = el.resDate.value;
    const timeVal = el.resTime.value;
    const notes = el.resNotes ? el.resNotes.value.trim() : "";

    if (!name || name.length < 2) {
      el.reserveError.textContent = "Ingresá tu nombre para registrar la reserva.";
      el.reserveError.hidden = false;
      el.resName.focus();
      return;
    }
    if (!guests) {
      el.reserveError.textContent = "Seleccioná la cantidad de personas.";
      el.reserveError.hidden = false;
      el.resGuests.focus();
      return;
    }
    if (!dateVal) {
      el.reserveError.textContent = "Seleccioná una fecha válida.";
      el.reserveError.hidden = false;
      el.resDate.focus();
      return;
    }
    if (!timeVal) {
      el.reserveError.textContent = "Elegí un horario disponible.";
      el.reserveError.hidden = false;
      el.resTime.focus();
      return;
    }

    el.reserveError.hidden = true;

    const [y, m, d] = dateVal.split("-").map(Number);
    const formattedDate = new Date(y, m - 1, d).toLocaleDateString("es-AR", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    const guestsLabel = guests === "1" ? "1 persona" : `${guests} personas`;
    const codeNum = Math.floor(100 + Math.random() * 900);
    const code = `BRM-${codeNum}`;

    el.confirmCode.textContent = `Código #${code}`;
    const notePreview = notes ? ` Comentarios: "${notes}".` : "";
    el.confirmSummary.textContent = `${name}, preparamos tu reserva para ${guestsLabel} el ${formattedDate} a las ${timeVal} hs en ${CAFE_CONFIG.fullName}.${notePreview} Estamos abriendo WhatsApp para enviarla.`;

    const waLines = [
      `Hola! Quiero confirmar una reserva de mesa en ${CAFE_CONFIG.fullName}.`,
      `- Nombre: ${name}`,
      `- Personas: ${guests}`,
      `- Fecha: ${formattedDate}`,
      `- Hora: ${timeVal} hs`,
    ];
    if (notes) {
      waLines.push(`- Comentarios: ${notes}`);
    }
    const waUrl = buildWhatsAppUrl(waLines.join("\n"));
    el.confirmWhatsappBtn.href = waUrl;

    el.reservationForm.hidden = true;
    el.reserveConfirmation.hidden = false;
    showToast("Abriendo WhatsApp para confirmar tu reserva…");

    // Abrir WhatsApp automáticamente desde el gesto de envío
    window.open(waUrl, "_blank", "noopener,noreferrer");
  });

  el.reserveNewBtn.addEventListener("click", () => {
    el.reserveConfirmation.hidden = true;
    el.reservationForm.hidden = false;
    el.resName.value = "";
    if (el.resNotes) el.resNotes.value = "";
    el.resName.focus();
  });
}

/* =========================================================
   Carrito y Pedido por WhatsApp
   ========================================================= */
function getCartSummary() {
  let count = 0;
  let total = 0;
  const lines = [];

  for (const [id, qty] of state.cart.entries()) {
    const item = MENU_ITEMS.find((entry) => entry.id === id);
    if (!item || qty <= 0) continue;
    count += qty;
    total += item.price * qty;
    lines.push({ item, qty, subtotal: item.price * qty });
  }

  return { count, total, lines };
}

function updateCartUI() {
  const { count, total, lines } = getCartSummary();

  [el.headerOrderBadge, el.whatsappBadge].forEach((badge) => {
    if (!badge) return;
    badge.textContent = String(count);
    badge.hidden = count === 0;
  });

  const hasItems = lines.length > 0;
  el.drawerEmpty.hidden = hasItems;
  el.cartList.hidden = !hasItems;
  el.drawerOptions.hidden = !hasItems;
  el.drawerTotalRow.hidden = !hasItems;

  if (hasItems) {
    el.cartList.innerHTML = lines
      .map(
        ({ item, qty, subtotal }) => `
          <li class="cart-item">
            <div class="cart-item-info">
              <p class="cart-item-name">${escapeHtml(item.name)}</p>
              <span class="cart-item-price">${formatPrice(subtotal)}</span>
              <div>
                <button type="button" class="cart-remove" data-action="remove" data-id="${escapeHtml(item.id)}">
                  Quitar
                </button>
              </div>
            </div>
            <div class="cart-item-actions">
              <div class="qty-stepper">
                <button type="button" data-action="dec" data-id="${escapeHtml(item.id)}" aria-label="Restar una unidad de ${escapeHtml(item.name)}">−</button>
                <span>${qty}</span>
                <button type="button" data-action="inc" data-id="${escapeHtml(item.id)}" aria-label="Sumar una unidad de ${escapeHtml(item.name)}">+</button>
              </div>
            </div>
          </li>
        `
      )
      .join("");
    el.drawerTotal.textContent = formatPrice(total);
    el.sendWhatsappLabel.textContent = `Enviar pedido (${formatPrice(total)})`;
  } else {
    el.cartList.innerHTML = "";
    el.sendWhatsappLabel.textContent = "Consultar por WhatsApp";
  }

  renderAllGroups();
}

function mutateCart(itemId, action) {
  const item = MENU_ITEMS.find((entry) => entry.id === itemId);
  if (!item) return;

  const current = state.cart.get(itemId) || 0;
  if (action === "add" || action === "inc") {
    state.cart.set(itemId, current + 1);
    if (action === "add") {
      showToast(`Agregaste ${item.name} al pedido`);
    }
  } else if (action === "dec") {
    if (current <= 1) {
      state.cart.delete(itemId);
    } else {
      state.cart.set(itemId, current - 1);
    }
  } else if (action === "remove") {
    state.cart.delete(itemId);
  }

  updateCartUI();
}

function openOrderDrawer() {
  hideToast();
  el.drawerBackdrop.hidden = false;
  requestAnimationFrame(() => {
    el.drawerBackdrop.classList.add("is-open");
    el.drawer.classList.add("is-open");
  });
  el.drawer.setAttribute("aria-hidden", "false");
  el.headerOrderBtn.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
}

function closeOrderDrawer() {
  el.drawerBackdrop.classList.remove("is-open");
  el.drawer.classList.remove("is-open");
  el.drawer.setAttribute("aria-hidden", "true");
  el.headerOrderBtn.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
  window.setTimeout(() => {
    el.drawerBackdrop.hidden = true;
  }, 300);
}

function sendOrderViaWhatsApp() {
  const { total, lines } = getCartSummary();

  if (lines.length === 0) {
    window.open(
      buildWhatsAppUrl(`¡Hola ${CAFE_CONFIG.fullName}! Quisiera hacer un pedido.`),
      "_blank",
      "noopener,noreferrer"
    );
    return;
  }

  const name = el.customerName.value.trim();
  const notes = el.customerNotes.value.trim();

  const itemLines = lines
    .map(({ item, qty, subtotal }) => `• ${qty}x ${item.name} (${formatPrice(subtotal)})`)
    .join("\n");

  const parts = [
    `¡Hola ${CAFE_CONFIG.fullName}! Quisiera hacer el siguiente pedido:`,
    "",
    itemLines,
    "",
    `Total estimado: ${formatPrice(total)}`,
    `Modalidad: ${state.deliveryMode}`,
  ];
  if (name) parts.push(`Nombre: ${name}`);
  if (notes) parts.push(`Notas: ${notes}`);

  window.open(buildWhatsAppUrl(parts.join("\n")), "_blank", "noopener,noreferrer");
}

/* =========================================================
   Navegación móvil & scroll header
   ========================================================= */
function openMobileNav() {
  hideToast();
  el.mobileNavBackdrop.hidden = false;
  requestAnimationFrame(() => {
    el.mobileNavBackdrop.classList.add("is-open");
    el.mobileNav.classList.add("is-open");
  });
  el.mobileNav.setAttribute("aria-hidden", "false");
  el.menuToggle.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
}

function closeMobileNav() {
  el.mobileNavBackdrop.classList.remove("is-open");
  el.mobileNav.classList.remove("is-open");
  el.mobileNav.setAttribute("aria-hidden", "true");
  el.menuToggle.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
  window.setTimeout(() => {
    el.mobileNavBackdrop.hidden = true;
  }, 300);
}

function setupScrollEffects() {
  const updateHeader = () => {
    el.header.classList.toggle("is-scrolled", window.scrollY > 36);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

/* =========================================================
   Eventos
   ========================================================= */
function bindEvents() {
  // Delegación global: agregar/sumar/restar/quitar productos
  document.addEventListener("click", (event) => {
    const actionBtn = event.target.closest("[data-action][data-id]");
    if (actionBtn) {
      mutateCart(actionBtn.dataset.id, actionBtn.dataset.action);
      return;
    }

    const gotoBtn = event.target.closest("[data-goto-tab]");
    if (gotoBtn) {
      const targetTab = gotoBtn.dataset.gotoTab;
      if (el.mobileNav.classList.contains("is-open")) closeMobileNav();
      if (el.drawer.classList.contains("is-open")) closeOrderDrawer();
      activateTab(targetTab, { scrollToTabs: true });
      return;
    }

    const clearDietBtn = event.target.closest("[data-clear-diet]");
    if (clearDietBtn) {
      state.dietary.clear();
      syncDietaryChipsUI();
      renderAllGroups();
    }
  });

  // Clic y teclado en la barra de 4 pestañas
  el.tabButtons.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      activateTab(btn.dataset.tab);
    });
    btn.addEventListener("keydown", (event) => {
      let nextIdx = -1;
      if (event.key === "ArrowRight") nextIdx = (idx + 1) % el.tabButtons.length;
      else if (event.key === "ArrowLeft")
        nextIdx = (idx - 1 + el.tabButtons.length) % el.tabButtons.length;
      else if (event.key === "Home") nextIdx = 0;
      else if (event.key === "End") nextIdx = el.tabButtons.length - 1;
      if (nextIdx >= 0) {
        event.preventDefault();
        activateTab(el.tabButtons[nextIdx].dataset.tab, { focusTab: true });
      }
    });
  });

  // Etiquetas dietéticas sincronizadas en las 3 pestañas de carta
  document.querySelectorAll(".diet-chip[data-diet]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const tag = chip.dataset.diet;
      if (state.dietary.has(tag)) state.dietary.delete(tag);
      else state.dietary.add(tag);
      syncDietaryChipsUI();
      renderAllGroups();
    });
  });

  // Drawer de pedido
  el.headerOrderBtn.addEventListener("click", openOrderDrawer);
  el.drawerClose.addEventListener("click", closeOrderDrawer);
  el.drawerBackdrop.addEventListener("click", closeOrderDrawer);
  el.sendWhatsappOrder.addEventListener("click", sendOrderViaWhatsApp);

  document.querySelectorAll("[data-delivery]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.deliveryMode = btn.dataset.delivery;
      document.querySelectorAll("[data-delivery]").forEach((other) => {
        const active = other === btn;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-pressed", String(active));
      });
    });
  });

  // Botón flotante de WhatsApp
  el.whatsappFloat.addEventListener("click", () => {
    const { count } = getCartSummary();
    if (count > 0) {
      openOrderDrawer();
    } else {
      window.open(
        buildWhatsAppUrl(`¡Hola ${CAFE_CONFIG.fullName}! Quisiera hacer un pedido.`),
        "_blank",
        "noopener,noreferrer"
      );
    }
  });

  // Menú móvil
  el.menuToggle.addEventListener("click", openMobileNav);
  el.mobileNavClose.addEventListener("click", closeMobileNav);
  el.mobileNavBackdrop.addEventListener("click", closeMobileNav);

  // Cerrar con Escape
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (el.drawer.classList.contains("is-open")) closeOrderDrawer();
    if (el.mobileNav.classList.contains("is-open")) closeMobileNav();
  });
}

/* =========================================================
   Inicialización
   ========================================================= */
hydrateBrand();
renderStatus();
renderAllGroups();
initReservationForm();
bindEvents();
setupScrollEffects();
activateTab("cafe");
