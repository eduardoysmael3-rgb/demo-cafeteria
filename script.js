/* =========================================================
   Bruma Café — Configuración editable
   Cambiá aquí el nombre, WhatsApp, dirección, horarios y carta.
   ========================================================= */
const CAFE_CONFIG = {
  brandName: "Bruma",
  fullName: "Bruma Café",
  tagline: "Café de especialidad",
  whatsappNumber: "5491100000000", // Reemplazar con tu número real (sin + ni espacios)
  phoneDisplay: "+54 9 11 0000-0000",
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

const CATEGORIES = ["Todos", "Café", "Fríos", "Pastelería", "Salados"];

const MENU_ITEMS = [
  // Café
  {
    id: "flat-white",
    name: "Flat White",
    category: "Café",
    price: 4400,
    description:
      "Doble espresso de origen y leche texturizada sedosa con arte latte clásico. Disponible con leche vegetal.",
    dietary: ["Sin Gluten"],
    favorite: true,
    image: "assets/fav-flatwhite.jpg",
    imageAlt: "Flat White en taza de cerámica crema artesanal con arte latte rosetta",
    badge: "Favorito",
  },
  {
    id: "espresso-doble",
    name: "Espresso Doble",
    category: "Café",
    price: 3400,
    description:
      "Extracción de 18 g de Colombia Huila con cuerpo cremoso y notas a cacao amargo y avellana.",
    dietary: ["Vegano", "Sin Gluten"],
  },
  {
    id: "filtrado-v60",
    name: "Filtrado V60",
    category: "Café",
    price: 4800,
    description:
      "Extracción manual al momento con perfil limpio, dulzor de miel y acidez cítrica brillante.",
    dietary: ["Vegano", "Sin Gluten"],
  },
  {
    id: "capuccino-casa",
    name: "Capuccino de la Casa",
    category: "Café",
    price: 4300,
    description:
      "Doble shot, espuma cremosa aterciopelada y toque opcional de cacao amargo orgánico.",
    dietary: ["Sin Gluten"],
  },
  {
    id: "latte-avena-cardamomo",
    name: "Latte de Avena y Cardamomo",
    category: "Café",
    price: 5100,
    description:
      "Espresso balanceado, bebida de avena barista y sirope casero de cardamomo recién molido.",
    dietary: ["Vegano", "Sin Gluten"],
  },

  // Fríos
  {
    id: "cold-brew-naranja",
    name: "Cold Brew Naranja & Tónica",
    category: "Fríos",
    price: 5400,
    description:
      "Macerado en frío durante 18 horas sobre agua tónica artesanal y rodaja de naranja deshidratada.",
    dietary: ["Vegano", "Sin Gluten"],
    favorite: true,
    image: "assets/fav-coldbrew.jpg",
    imageAlt: "Vaso acanalado de cold brew con tónica, hielo cristalino y rodaja de naranja",
    badge: "Frío de estación",
  },
  {
    id: "iced-latte-caramelo",
    name: "Iced Latte Caramelo Salado",
    category: "Fríos",
    price: 5300,
    description:
      "Doble espresso sobre hielo cristal, leche a elección y caramelo artesanal con sal marina.",
    dietary: ["Sin Gluten"],
  },
  {
    id: "espresso-tonic-romero",
    name: "Espresso Tonic de Romero",
    category: "Fríos",
    price: 5100,
    description:
      "Shot intenso de tueste medio, tónica botánica seca y rama fresca de romero de huerta.",
    dietary: ["Vegano", "Sin Gluten"],
  },
  {
    id: "matcha-latte-frio",
    name: "Matcha Latte Helado",
    category: "Fríos",
    price: 5600,
    description:
      "Matcha ceremonial japonés batido con chasen sobre hielo y bebida de almendras cremosa.",
    dietary: ["Vegano", "Sin Gluten"],
  },

  // Pastelería
  {
    id: "rollo-cardamomo",
    name: "Rollo de Cardamomo",
    category: "Pastelería",
    price: 4200,
    description:
      "Masa trenzada de fermentación lenta con manteca, cardamomo tostado y azúcar perlada.",
    dietary: [],
    favorite: true,
    image: "assets/fav-cardamomo.jpg",
    imageAlt: "Rollo trenzado de cardamomo brillante sobre plato de cerámica moteado",
    badge: "Horneado hoy",
  },
  {
    id: "croissant-manteca",
    name: "Croissant de Manteca",
    category: "Pastelería",
    price: 3800,
    description:
      "Laminado clásico de corteza hojaldrada y miga alveolar ligera, tibio desde las ocho.",
    dietary: [],
  },
  {
    id: "cookie-choco-avellana",
    name: "Cookie de Chocolate & Avellana",
    category: "Pastelería",
    price: 3900,
    description:
      "Elaborada con harina de almendras, chocolate 70% cacao, avellanas tostadas y escamas de sal.",
    dietary: ["Sin Gluten"],
  },
  {
    id: "budin-limon-amapola",
    name: "Budín de Limón y Amapola",
    category: "Pastelería",
    price: 4100,
    description:
      "Húmedo y aromático, preparado con aceite de oliva suave, ralladura cítrica y semillas de amapola.",
    dietary: ["Vegano"],
  },
  {
    id: "tarta-almendras-peras",
    name: "Tarta de Almendras y Peras",
    category: "Pastelería",
    price: 5200,
    description:
      "Base crocante de trigo sarraceno, crema vegetal de vainilla en rama y peras asadas a la canela.",
    dietary: ["Vegano", "Sin Gluten"],
  },

  // Salados
  {
    id: "tostada-palta",
    name: "Tostada de Masa Madre & Palta",
    category: "Salados",
    price: 7600,
    description:
      "Pan de campo tostado, palta pisada, cherrys asados al oliva, sésamo tostado y brotes frescos.",
    dietary: ["Vegano"],
    favorite: true,
    image: "assets/fav-tostada.jpg",
    imageAlt: "Tostada de masa madre con palta pisada, tomates cherry asados y sésamo",
    badge: "Brunch",
  },
  {
    id: "bowl-huevos-ricotta",
    name: "Huevos Revueltos & Ricotta",
    category: "Salados",
    price: 8400,
    description:
      "Huevos pastoriles cremosos, ricotta tibia, hierbas aromáticas y pan artesanal libre de gluten.",
    dietary: ["Sin Gluten"],
  },
  {
    id: "sandwich-hongos",
    name: "Sándwich de Hongos Asados",
    category: "Salados",
    price: 8200,
    description:
      "Portobellos glaseados al tomillo, hummus de zanahoria asada y rúcula en ciabatta tibia.",
    dietary: ["Vegano"],
  },
  {
    id: "arepa-maiz-cabra",
    name: "Arepa de Maíz & Queso de Cabra",
    category: "Salados",
    price: 7900,
    description:
      "Maíz blanco grillado al momento, palta fresca, queso de cabra tibio y pico de gallo suave.",
    dietary: ["Sin Gluten"],
  },
];

/* =========================================================
   Estado de la aplicación
   ========================================================= */
const state = {
  category: "Todos",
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
  favoritesGrid: document.getElementById("favorites-grid"),
  categoryFilters: document.getElementById("category-filters"),
  dietaryFilters: document.getElementById("dietary-filters"),
  menuGrid: document.getElementById("menu-grid"),
  menuEmpty: document.getElementById("menu-empty"),
  resultsCount: document.getElementById("menu-results-count"),
  clearFiltersBtn: document.getElementById("clear-filters-btn"),
  emptyResetBtn: document.getElementById("empty-reset-btn"),
  hoursList: document.getElementById("hours-list"),
  liveStatusPill: document.getElementById("live-status-pill"),
  liveStatusText: document.getElementById("live-status-text"),
  copyAddressBtn: document.getElementById("copy-address-btn"),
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
  cafeMap: document.getElementById("cafe-map"),
};

/* =========================================================
   Utilidades
   ========================================================= */
function formatPrice(amount) {
  return `${CAFE_CONFIG.currencySymbol}${amount.toLocaleString("es-AR")}`;
}

function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${CAFE_CONFIG.whatsappNumber}?text=${encoded}`;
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
      const isVegan = tag === "Vegano";
      const cls = isVegan ? "is-vegan" : "is-gf";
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
  document.querySelectorAll("[data-cafe-email]").forEach((node) => {
    node.textContent = CAFE_CONFIG.email;
    node.href = `mailto:${CAFE_CONFIG.email}`;
  });
  document.querySelectorAll("[data-cafe-instagram]").forEach((node) => {
    node.textContent = CAFE_CONFIG.instagramHandle;
    node.href = CAFE_CONFIG.instagramUrl;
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
}

/* =========================================================
   Horarios y estado en vivo ("Abierto ahora" / "Cerrado")
   ========================================================= */
function renderHoursAndStatus() {
  const now = new Date();
  const today = now.getDay();
  const currentMins = now.getHours() * 60 + now.getMinutes();

  let isOpenNow = false;
  let todaySlot = null;

  el.hoursList.innerHTML = CAFE_CONFIG.schedule
    .map((slot) => {
      const isToday = slot.days.includes(today);
      if (isToday) {
        todaySlot = slot;
        const openM = parseMinutes(slot.open);
        const closeM = parseMinutes(slot.close);
        isOpenNow = currentMins >= openM && currentMins < closeM;
      }
      return `
        <div class="hours-row ${isToday ? "is-today" : ""}">
          <span class="hours-day">
            ${isToday ? '<span class="today-dot" aria-hidden="true"></span>' : ""}
            <span>${escapeHtml(slot.label)}${isToday ? " (hoy)" : ""}</span>
          </span>
          <span class="hours-time">${escapeHtml(slot.display)}</span>
        </div>
      `;
    })
    .join("");

  if (todaySlot) {
    const statusMessage = isOpenNow
      ? `Abierto ahora · Cierra ${todaySlot.close}`
      : currentMins < parseMinutes(todaySlot.open)
        ? `Cerrado · Abre hoy ${todaySlot.open}`
        : `Cerrado por hoy · ${todaySlot.display}`;

    el.liveStatusText.textContent = statusMessage;
    el.liveStatusPill.classList.toggle("is-closed", !isOpenNow);
    el.heroOpenStatus.textContent = isOpenNow
      ? `Abierto ahora · hasta ${todaySlot.close}`
      : `Hoy · ${todaySlot.display}`;
    el.mobileStatusText.textContent = isOpenNow
      ? `Abierto ahora · Cierra ${todaySlot.close}`
      : `Horario de hoy: ${todaySlot.display}`;
  }
}

/* =========================================================
   Render: Favoritos de la casa
   ========================================================= */
function renderFavorites() {
  const favorites = MENU_ITEMS.filter((item) => item.favorite);
  el.favoritesGrid.innerHTML = favorites
    .map(
      (item) => `
        <article class="fav-card reveal is-visible">
          <div class="fav-media">
            <img
              src="${escapeHtml(item.image)}"
              alt="${escapeHtml(item.imageAlt || item.name)}"
              width="600"
              height="750"
              loading="lazy"
            />
            <span class="fav-badge">${escapeHtml(item.badge || item.category)}</span>
          </div>
          <div class="fav-body">
            <h3 class="fav-title">${escapeHtml(item.name)}</h3>
            <p class="fav-desc">${escapeHtml(item.description)}</p>
            ${
              item.dietary.length
                ? `<div class="fav-tags">${renderDietTags(item.dietary)}</div>`
                : ""
            }
            <div class="fav-foot">
              <span class="price">${formatPrice(item.price)}</span>
              ${renderActionControl(item.id)}
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

/* =========================================================
   Render: Filtros y Menú interactivo
   ========================================================= */
function renderCategoryTabs() {
  el.categoryFilters.innerHTML = CATEGORIES.map((cat) => {
    const count =
      cat === "Todos"
        ? MENU_ITEMS.length
        : MENU_ITEMS.filter((item) => item.category === cat).length;
    const isActive = state.category === cat;
    return `
      <button
        type="button"
        class="cat-tab ${isActive ? "is-active" : ""}"
        data-category="${escapeHtml(cat)}"
        aria-pressed="${isActive ? "true" : "false"}"
      >
        <span>${escapeHtml(cat)}</span>
        <span class="cat-count">${count}</span>
      </button>
    `;
  }).join("");
}

function getFilteredMenu() {
  return MENU_ITEMS.filter((item) => {
    const matchesCat = state.category === "Todos" || item.category === state.category;
    const matchesDiet = [...state.dietary].every((tag) => item.dietary.includes(tag));
    return matchesCat && matchesDiet;
  });
}

function renderMenu() {
  const filtered = getFilteredMenu();
  const hasActiveFilters = state.category !== "Todos" || state.dietary.size > 0;

  el.clearFiltersBtn.hidden = !hasActiveFilters;

  const dietLabel =
    state.dietary.size > 0 ? ` · ${[...state.dietary].join(" + ")}` : "";
  el.resultsCount.textContent =
    filtered.length === 1
      ? `Mostrando 1 producto${dietLabel}`
      : `Mostrando ${filtered.length} productos${dietLabel}`;

  if (filtered.length === 0) {
    el.menuGrid.innerHTML = "";
    el.menuEmpty.hidden = false;
    return;
  }

  el.menuEmpty.hidden = true;
  el.menuGrid.innerHTML = filtered
    .map((item, idx) => {
      const delay = Math.min(idx * 25, 220);
      return `
        <article class="menu-card" style="animation-delay: ${delay}ms">
          <div>
            <div class="menu-card-head">
              <h3 class="menu-card-title">${escapeHtml(item.name)}</h3>
              <span class="price">${formatPrice(item.price)}</span>
            </div>
            <p class="menu-card-desc">${escapeHtml(item.description)}</p>
          </div>
          <div class="menu-card-foot">
            <div class="menu-card-tags">
              ${
                state.category === "Todos"
                  ? `<span class="category-tag">${escapeHtml(item.category)}</span>`
                  : ""
              }
              ${renderDietTags(item.dietary)}
            </div>
            ${renderActionControl(item.id)}
          </div>
        </article>
      `;
    })
    .join("");
}

function resetFilters() {
  state.category = "Todos";
  state.dietary.clear();
  el.dietaryFilters.querySelectorAll(".diet-chip").forEach((chip) => {
    chip.classList.remove("is-active");
    chip.setAttribute("aria-pressed", "false");
  });
  renderCategoryTabs();
  renderMenu();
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

  // Badges en header y botón flotante
  [el.headerOrderBadge, el.whatsappBadge].forEach((badge) => {
    if (!badge) return;
    badge.textContent = String(count);
    badge.hidden = count === 0;
  });

  // Contenido del drawer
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

  // Sincronizar botones en Favoritos y Menú
  renderFavorites();
  renderMenu();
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
    const url = buildWhatsAppUrl(
      `¡Hola ${CAFE_CONFIG.fullName}! Quisiera hacer un pedido.`
    );
    window.open(url, "_blank", "noopener,noreferrer");
    return;
  }

  const name = el.customerName.value.trim();
  const notes = el.customerNotes.value.trim();

  const itemLines = lines
    .map(
      ({ item, qty, subtotal }) =>
        `• ${qty}x ${item.name} (${formatPrice(subtotal)})`
    )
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

  const url = buildWhatsAppUrl(parts.join("\n"));
  window.open(url, "_blank", "noopener,noreferrer");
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

/* =========================================================
   Mapa interactivo (Leaflet + CartoDB Voyager con fallback SVG)
   ========================================================= */
function initMap() {
  if (!el.cafeMap || typeof window.L === "undefined") return;

  try {
    const { lat, lng } = CAFE_CONFIG.coordinates;
    const map = window.L.map(el.cafeMap, {
      center: [lat, lng],
      zoom: 16,
      scrollWheelZoom: false,
      zoomControl: true,
    });

    const tiles = window.L.tileLayer(
      "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        maxZoom: 19,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
      }
    );

    let tilesLoaded = 0;
    tiles.on("tileload", () => {
      tilesLoaded += 1;
      if (tilesLoaded >= 1) {
        el.cafeMap.classList.add("is-ready");
      }
    });
    tiles.addTo(map);

    const icon = window.L.divIcon({
      className: "",
      html: `<div class="bruma-map-marker" aria-hidden="true">
        <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M7 14C7 17.866 10.134 21 14 21C17.866 21 21 17.866 21 14V11.5H7V14Z"/>
          <path d="M21 13H22.2C23.6 13 24.7 14 24.7 15.3C24.7 16.6 23.6 17.6 22.2 17.6H20.4"/>
          <path d="M11.5 8.2C11.5 7 12.4 6.2 12.4 5M16 8.2C16 7 16.9 6.2 16.9 5"/>
        </svg>
      </div>`,
      iconSize: [38, 38],
      iconAnchor: [19, 19],
      popupAnchor: [0, -18],
    });

    const marker = window.L.marker([lat, lng], { icon }).addTo(map);
    marker.bindPopup(
      `<strong>${escapeHtml(CAFE_CONFIG.fullName)}</strong>${escapeHtml(CAFE_CONFIG.address)}`
    );

    window.setTimeout(() => {
      map.invalidateSize();
    }, 300);
  } catch {
    // Mantiene el mapa vectorial editorial de respaldo
  }
}

function setupScrollEffects() {
  const navLinks = Array.from(document.querySelectorAll(".main-nav a"));
  const spySections = ["favoritos", "menu", "nosotros", "horarios"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  let ticking = false;
  const updateOnScroll = () => {
    const y = window.scrollY;
    el.header.classList.toggle("is-scrolled", y > 40);

    // Determinar sección activa con precisión
    const atBottom =
      window.innerHeight + y >= document.documentElement.scrollHeight - 40;
    let activeId = "";
    if (atBottom) {
      activeId = "ubicacion";
    } else {
      const markerY = 160;
      for (const sec of spySections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= markerY) {
          activeId = sec.id;
        }
      }
    }

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      const matches =
        href === `#${activeId}` ||
        (activeId === "horarios" && href === "#horarios");
      link.classList.toggle("is-active", matches);
    });
    ticking = false;
  };

  updateOnScroll();
  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateOnScroll);
    },
    { passive: true }
  );

  if ("IntersectionObserver" in window) {
    // Reveal suave de bloques editoriales
    const reveals = document.querySelectorAll(".reveal:not(.is-visible)");
    const revealObs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((node) => revealObs.observe(node));
  } else {
    document.querySelectorAll(".reveal").forEach((node) => {
      node.classList.add("is-visible");
    });
  }
}

/* =========================================================
   Eventos
   ========================================================= */
function bindEvents() {
  // Delegación global para botones agregar/sumar/restar/quitar
  document.addEventListener("click", (event) => {
    const actionBtn = event.target.closest("[data-action][data-id]");
    if (!actionBtn) return;
    mutateCart(actionBtn.dataset.id, actionBtn.dataset.action);
  });

  // Categorías
  el.categoryFilters.addEventListener("click", (event) => {
    const tab = event.target.closest("[data-category]");
    if (!tab) return;
    state.category = tab.dataset.category;
    renderCategoryTabs();
    renderMenu();
  });

  // Etiquetas dietéticas (toggle acumulable)
  el.dietaryFilters.addEventListener("click", (event) => {
    const chip = event.target.closest("[data-diet]");
    if (!chip) return;
    const tag = chip.dataset.diet;
    if (state.dietary.has(tag)) {
      state.dietary.delete(tag);
      chip.classList.remove("is-active");
      chip.setAttribute("aria-pressed", "false");
    } else {
      state.dietary.add(tag);
      chip.classList.add("is-active");
      chip.setAttribute("aria-pressed", "true");
    }
    renderMenu();
  });

  el.clearFiltersBtn.addEventListener("click", resetFilters);
  el.emptyResetBtn.addEventListener("click", resetFilters);

  // Copiar dirección
  el.copyAddressBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(CAFE_CONFIG.address);
      showToast("Dirección copiada al portapapeles");
    } catch {
      showToast(CAFE_CONFIG.address);
    }
  });

  // Drawer de pedido
  el.headerOrderBtn.addEventListener("click", openOrderDrawer);
  el.drawerClose.addEventListener("click", closeOrderDrawer);
  el.drawerBackdrop.addEventListener("click", closeOrderDrawer);
  el.drawerBrowseBtn.addEventListener("click", closeOrderDrawer);
  el.sendWhatsappOrder.addEventListener("click", sendOrderViaWhatsApp);

  // Modalidad de entrega dentro del drawer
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
      const url = buildWhatsAppUrl(
        `¡Hola ${CAFE_CONFIG.fullName}! Quisiera hacer un pedido.`
      );
      window.open(url, "_blank", "noopener,noreferrer");
    }
  });

  // Menú móvil
  el.menuToggle.addEventListener("click", openMobileNav);
  el.mobileNavClose.addEventListener("click", closeMobileNav);
  el.mobileNavBackdrop.addEventListener("click", closeMobileNav);
  el.mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileNav);
  });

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
renderHoursAndStatus();
renderFavorites();
renderCategoryTabs();
renderMenu();
bindEvents();
setupScrollEffects();
initMap();
