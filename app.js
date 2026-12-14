const STORAGE_KEY = "mophuting_orders_v5";
const MENU_STORAGE_KEY = "mophuting_menu_v3";
const SETTINGS_STORAGE_KEY = "mophuting_settings_v1";
const ACTIVE_ORDER_KEY = "mophuting_active_order_v1";

const INITIAL_SECTION_LIMIT = 4;
const QUICK_ADDON_IDS = ["e1", "e2", "e5", "e6", "e10"];

const FALLBACK_IMG_DATA =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3E%3Crect width='120' height='120' fill='%23F6F5F2'/%3E%3Ccircle cx='60' cy='60' r='22' fill='%23E5E0D8'/%3E%3C/svg%3E";

const ORDER_STAGES = [
  {
    key: "received",
    label: "Received",
    headline: "Order received",
    desc: "The kitchen has your order."
  },
  {
    key: "preparing",
    label: "Preparing",
    headline: "Preparing your order",
    desc: "Your food is being made fresh."
  },
  {
    key: "out",
    label: "On the way",
    collectLabel: "Ready for pickup",
    headline: "Out for delivery",
    collectHeadline: "Ready for pickup",
    desc: "Your driver is heading to your address.",
    collectDesc: "Your order is packed at the counter."
  },
  {
    key: "delivered",
    label: "Delivered",
    collectLabel: "Picked up",
    headline: "Delivered",
    collectHeadline: "Picked up",
    desc: "Enjoy your meal.",
    collectDesc: "Enjoy your meal."
  }
];

function buildSeedOrders() {
  const nowMs = Date.now();
  return [
    {
      id: 1037,
      name: "Zanele D.",
      phone: "073 604 1182",
      address: "",
      zoneId: "platinum-core",
      zoneLabel: "Pickup",
      distanceKm: 0,
      notes: "Extra spice on chips",
      payment: "Cash",
      fulfillment: "collect",
      items: [
        { id: "k2", name: "Kota 2", qty: 2, price: 23 },
        { id: "r2", name: "Assorted Can 300ml", qty: 2, price: 12 }
      ],
      deliveryFee: 0,
      total: 70,
      stageIndex: 3,
      createdAt: "08:45",
      stageTimes: ["08:45", "08:49", "09:01", "09:06"],
      deliveredAtMs: nowMs - 180 * 60 * 1000,
      finalized: true,
      issue: null
    },
    {
      id: 1038,
      name: "Sibusiso M.",
      phone: "082 915 4401",
      address: "19 Payneville Ext 1",
      zoneId: "payneville",
      zoneLabel: "Payneville",
      distanceKm: 1.8,
      notes: "",
      payment: "Card Machine",
      fulfillment: "delivery",
      items: [
        { id: "d4", name: "Dagwood 4", qty: 1, price: 90 },
        { id: "r1", name: "Assorted Can 500ml", qty: 2, price: 15 }
      ],
      deliveryFee: 0,
      total: 120,
      stageIndex: 3,
      createdAt: "11:18",
      stageTimes: ["11:18", "11:24", "11:39", "11:52"],
      deliveredAtMs: nowMs - 95 * 60 * 1000,
      finalized: true,
      issue: null
    },
    {
      id: 1039,
      name: "Tshepo K.",
      phone: "076 512 3904",
      address: "",
      zoneId: "platinum-core",
      zoneLabel: "Pickup",
      distanceKm: 0,
      notes: "",
      payment: "Cash",
      fulfillment: "collect",
      items: [
        { id: "k6", name: "Kota 6", qty: 2, price: 48 },
        { id: "r1", name: "Assorted Can 500ml", qty: 2, price: 15 }
      ],
      deliveryFee: 0,
      total: 126,
      stageIndex: 3,
      createdAt: "12:05",
      stageTimes: ["12:05", "12:10", "12:24", "12:29"],
      deliveredAtMs: nowMs - 45 * 60 * 1000,
      finalized: true,
      issue: null
    },
    {
      id: 1040,
      name: "Mpho N.",
      phone: "083 219 7741",
      address: "112 Platinum Ext 2",
      zoneId: "platinum-core",
      zoneLabel: "Platinum & Silver Ave",
      distanceKm: 0.9,
      notes: "Brown gate next to salon",
      payment: "Card Machine",
      fulfillment: "delivery",
      items: [
        { id: "k8", name: "Kota 8", qty: 1, price: 40 },
        { id: "e10", name: "Small Chips", qty: 1, price: 20 }
      ],
      deliveryFee: 12,
      total: 72,
      stageIndex: 3,
      createdAt: "12:22",
      stageTimes: ["12:22", "12:28", "12:41", "12:51"],
      deliveredAtMs: nowMs - 6 * 60 * 1000,
      finalized: false,
      issue: null
    },
    {
      id: 1041,
      name: "Lerato M.",
      phone: "072 441 8820",
      address: "42 Platinum Rd, near tuckshop",
      zoneId: "platinum-core",
      zoneLabel: "Platinum & Silver Ave",
      distanceKm: 0.9,
      notes: "No atchar on Kota 6",
      payment: "Cash",
      fulfillment: "delivery",
      items: [
        { id: "k6", name: "Kota 6", qty: 1, price: 48 },
        { id: "d2", name: "Dagwood 2", qty: 1, price: 50 }
      ],
      deliveryFee: 0,
      total: 98,
      stageIndex: 1,
      createdAt: "13:04",
      stageTimes: ["13:04", "13:09"],
      deliveredAtMs: null,
      finalized: false,
      issue: null
    },
    {
      id: 1042,
      name: "Kabelo S.",
      phone: "081 309 1142",
      address: "18 Silver Ave, Platinum",
      zoneId: "platinum-core",
      zoneLabel: "Platinum & Silver Ave",
      distanceKm: 0.9,
      notes: "",
      payment: "Card Machine",
      fulfillment: "delivery",
      items: [
        { id: "h7", name: "Pap, Steak, 2 Salads and Gravy", qty: 1, price: 80 },
        { id: "r1", name: "Assorted Can 500ml", qty: 1, price: 15 }
      ],
      deliveryFee: 0,
      total: 95,
      stageIndex: 2,
      createdAt: "13:12",
      stageTimes: ["13:12", "13:16", "13:28"],
      deliveredAtMs: null,
      finalized: false,
      issue: null
    },
    {
      id: 1043,
      name: "Boitumelo R.",
      phone: "079 884 2015",
      address: "84 Bakerton Main Rd",
      zoneId: "bakerton",
      zoneLabel: "Bakerton",
      distanceKm: 2.4,
      notes: "Call when outside",
      payment: "Cash",
      fulfillment: "delivery",
      items: [
        { id: "h8", name: "Pap, Quarter Leg, 2 Salads and Gravy", qty: 1, price: 75 },
        { id: "e6", name: "Russian", qty: 1, price: 18 }
      ],
      deliveryFee: 0,
      total: 93,
      stageIndex: 2,
      createdAt: "13:18",
      stageTimes: ["13:18", "13:22", "13:34"],
      deliveredAtMs: null,
      finalized: false,
      issue: null
    },
    {
      id: 1044,
      name: "Thabiso P.",
      phone: "071 338 9201",
      address: "",
      zoneId: "platinum-core",
      zoneLabel: "Pickup",
      distanceKm: 0,
      notes: "Mabele instead of pap if available",
      payment: "Cash",
      fulfillment: "collect",
      items: [
        { id: "h9", name: "Ledambi Dumpling, 2 Salads and Stew", qty: 1, price: 80 },
        { id: "r3", name: "Bottled Still Water 500ml", qty: 1, price: 10 }
      ],
      deliveryFee: 0,
      total: 90,
      stageIndex: 0,
      createdAt: "13:39",
      stageTimes: ["13:39"],
      deliveredAtMs: null,
      finalized: false,
      issue: null
    }
  ];
}

function getDefaultSettings() {
  return {
    storeMode: "auto",
    freeDeliveryThreshold: STORE_CONFIG.freeDeliveryThreshold,
    deliveryFee: STORE_CONFIG.deliveryFee,
    extendedDeliveryFee: STORE_CONFIG.extendedDeliveryFee,
    extendedFreeThreshold: STORE_CONFIG.extendedFreeThreshold
  };
}

function loadSettings() {
  try {
    const saved = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && typeof parsed === "object") {
        return { ...getDefaultSettings(), ...parsed };
      }
    }
  } catch (e) {
    // Fallback to defaults
  }
  return getDefaultSettings();
}

function saveSettings() {
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(state.settings));
  } catch (e) {
    // Ignore storage errors
  }
}

function cloneDefaultCategories() {
  return JSON.parse(JSON.stringify(MENU_CATEGORIES));
}

function loadMenuCategories() {
  try {
    const saved = localStorage.getItem(MENU_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {
    // Fallback to default menu
  }
  return cloneDefaultCategories();
}

function saveMenuCategories() {
  try {
    localStorage.setItem(MENU_STORAGE_KEY, JSON.stringify(state.categories));
  } catch (e) {
    // Ignore storage errors
  }
}

function loadOrders() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    // Fallback to seed data
  }
  return buildSeedOrders();
}

function loadActiveOrderId(orders) {
  try {
    const saved = localStorage.getItem(ACTIVE_ORDER_KEY);
    if (saved) {
      const id = Number(saved);
      if (orders.some((o) => o.id === id)) return id;
    }
  } catch (e) {
    // Ignore storage errors
  }
  return null;
}

function saveActiveOrderId() {
  try {
    if (state.activeOrderId) {
      localStorage.setItem(ACTIVE_ORDER_KEY, String(state.activeOrderId));
    } else {
      localStorage.removeItem(ACTIVE_ORDER_KEY);
    }
  } catch (e) {
    // Ignore storage errors
  }
}

const initialOrders = loadOrders();

const state = {
  role: "customer",
  cart: {},
  itemNotes: [],
  expandedCategories: {},
  detailItem: null,
  detailQty: 1,
  detailAddons: {},
  fulfillment: "delivery",
  selectedZoneId: STORE_CONFIG.deliveryZones[0].id,
  searchQuery: "",
  kitchenFilter: "active",
  managerTab: "analytics",
  managerOrderFilter: "all",
  cmsCategory: "all",
  cmsSearch: "",
  issueFormOpen: false,
  settings: loadSettings(),
  categories: loadMenuCategories(),
  orders: initialOrders,
  activeOrderId: loadActiveOrderId(initialOrders)
};

const allItemsMap = {};
const itemCategoryMap = {};

function rebuildItemsMap() {
  for (const key of Object.keys(allItemsMap)) delete allItemsMap[key];
  for (const key of Object.keys(itemCategoryMap)) delete itemCategoryMap[key];
  state.categories.forEach((cat) => {
    cat.items.forEach((item) => {
      allItemsMap[item.id] = item;
      itemCategoryMap[item.id] = cat.id;
    });
  });
}

rebuildItemsMap();

let toastTimer = null;
function showToast(message) {
  const el = document.getElementById("appToast");
  if (!el) return;
  el.textContent = message;
  el.classList.remove("hidden");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.add("hidden");
  }, 2600);
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function nowTimeString() {
  return new Date().toTimeString().slice(0, 5);
}

function saveOrders() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.orders));
  } catch (e) {
    // Ignore storage quota errors
  }
}

function formatRand(amount) {
  return `R${amount}`;
}

function getZoneById(zoneId) {
  return (
    STORE_CONFIG.deliveryZones.find((z) => z.id === zoneId) ||
    STORE_CONFIG.deliveryZones[0]
  );
}

function detectZoneFromAddress(addressText) {
  const lower = String(addressText || "").toLowerCase();
  if (!lower.trim()) return null;
  for (const zone of STORE_CONFIG.deliveryZones) {
    if (zone.keywords && zone.keywords.some((kw) => lower.includes(kw))) {
      return zone;
    }
  }
  return null;
}

function getActiveOrder() {
  return state.orders.find((o) => o.id === state.activeOrderId) || null;
}

function getStageLabel(order, stageIndex) {
  const stage = ORDER_STAGES[stageIndex] || ORDER_STAGES[0];
  if (order.fulfillment === "collect" && stage.collectLabel) {
    return stage.collectLabel;
  }
  return stage.label;
}

function getStageHeadline(order, stageIndex) {
  const stage = ORDER_STAGES[stageIndex] || ORDER_STAGES[0];
  if (order.fulfillment === "collect" && stage.collectHeadline) {
    return stage.collectHeadline;
  }
  return stage.headline || stage.label;
}

function getStageDesc(order, stageIndex) {
  const stage = ORDER_STAGES[stageIndex] || ORDER_STAGES[0];
  if (order.fulfillment === "collect" && stage.collectDesc) {
    return stage.collectDesc;
  }
  return stage.desc;
}

function checkAutoFinalizations() {
  let changed = false;
  const windowMs = STORE_CONFIG.autoFinalizeMinutes * 60 * 1000;
  state.orders.forEach((order) => {
    const hasOpenIssue = order.issue && !order.issue.resolved;
    if (
      order.stageIndex === 3 &&
      !order.finalized &&
      !hasOpenIssue &&
      order.deliveredAtMs &&
      Date.now() - order.deliveredAtMs >= windowMs
    ) {
      order.finalized = true;
      changed = true;
    }
  });
  if (changed) {
    saveOrders();
  }
  return changed;
}

function isStoreCurrentlyOpen() {
  if (state.settings.storeMode === "open") return true;
  if (state.settings.storeMode === "closed") return false;
  const now = new Date();
  const dayConfig = STORE_CONFIG.hours[now.getDay()];
  const [openH, openM] = dayConfig.open.split(":").map(Number);
  const [closeH, closeM] = dayConfig.close.split(":").map(Number);
  const currentMins = now.getHours() * 60 + now.getMinutes();
  return currentMins >= openH * 60 + openM && currentMins < closeH * 60 + closeM;
}

function updateOfflineBanner() {
  const offline = typeof navigator !== "undefined" && navigator.onLine === false;
  document.getElementById("offlineBanner").classList.toggle("hidden", !offline);
}

function updateRoleAlertDot() {
  const openIssues = state.orders.some((o) => o.issue && !o.issue.resolved);
  document.getElementById("roleManagerBadge").classList.toggle("hidden", !openIssues);
}

function updateStoreStatus() {
  const now = new Date();
  const dayConfig = STORE_CONFIG.hours[now.getDay()];
  const isOpen = isStoreCurrentlyOpen();

  const statusEl = document.getElementById("storeStatus");
  if (state.settings.storeMode === "closed") {
    statusEl.textContent = "Paused";
  } else {
    statusEl.textContent = isOpen ? "Open" : "Closed";
  }
  statusEl.className = `store-status-text ${isOpen ? "" : "closed"}`.trim();

  const todayHours = document.getElementById("todayHours");
  todayHours.textContent = isOpen
    ? `Closes ${dayConfig.close}`
    : `${dayConfig.open} – ${dayConfig.close}`;

  const ruleBanner = document.getElementById("deliveryRuleBanner");
  ruleBanner.textContent = `${formatRand(state.settings.deliveryFee)} delivery · Free over ${formatRand(state.settings.freeDeliveryThreshold)}`;
}

function getFeaturedItems() {
  const list = [];
  state.categories.forEach((cat) => {
    cat.items.forEach((item) => {
      if (item.featured) list.push({ cat, item });
    });
  });
  return list.slice(0, 4);
}

function renderCategories() {
  const tabsEl = document.getElementById("categoryTabs");
  const hasPopular = getFeaturedItems().length > 0;
  const tabs = [
    ...(hasPopular ? [{ id: "popular", title: "Popular" }] : []),
    ...state.categories.map((c) => ({ id: c.id, title: c.title }))
  ];

  tabsEl.innerHTML = tabs
    .map(
      (tab, idx) =>
        `<a href="#${tab.id}" class="cat-tab ${idx === 0 ? "active" : ""}" data-cat="${tab.id}">${escapeHtml(tab.title)}</a>`
    )
    .join("");

  tabsEl.querySelectorAll(".cat-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      if (state.searchQuery) {
        state.searchQuery = "";
        document.getElementById("menuSearch").value = "";
        renderMenu();
      }
      tabsEl.querySelectorAll(".cat-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
    });
  });
}

function renderMenuItemCard(item, cat) {
  const qty = state.cart[item.id] || 0;
  const imgSrc = escapeHtml(item.img || (cat && cat.defaultImg) || FALLBACK_IMG_DATA);

  let mediaOverlay = "";
  if (!item.soldOut) {
    if (qty === 0) {
      mediaOverlay = `<button class="quick-add-btn" type="button" data-action="inc" data-id="${item.id}" aria-label="Add ${escapeHtml(item.name)}">+</button>`;
    } else {
      mediaOverlay = `
        <div class="card-qty-pill tabular">
          <button class="qty-btn" type="button" data-action="dec" data-id="${item.id}" aria-label="Decrease">−</button>
          <span class="qty-count">${qty}</span>
          <button class="qty-btn" type="button" data-action="inc" data-id="${item.id}" aria-label="Increase">+</button>
        </div>
      `;
    }
  }

  return `
    <article class="menu-card ${item.soldOut ? "sold-out" : ""}" data-open-item="${item.id}">
      <div class="item-info">
        <h3 class="item-name">${escapeHtml(item.name)}</h3>
        <p class="item-desc">${escapeHtml(item.desc)}</p>
        <div class="item-price-row tabular">
          <span class="item-price">${formatRand(item.price)}</span>
          ${item.soldOut ? `<span class="sold-out-label">Sold out</span>` : ""}
        </div>
      </div>
      <div class="item-media">
        <img class="item-thumb" src="${imgSrc}" alt="${escapeHtml(item.name)}" width="108" height="108" loading="lazy" decoding="async" data-fallback-img="1" />
        ${mediaOverlay}
      </div>
    </article>
  `;
}

function renderMenu() {
  const container = document.getElementById("menuContainer");
  const q = state.searchQuery.trim().toLowerCase();

  let popularHtml = "";
  if (!q) {
    const featured = getFeaturedItems();
    if (featured.length > 0) {
      popularHtml = `
        <section id="popular" class="menu-section">
          <div class="section-header">
            <h2 class="section-title">Popular</h2>
          </div>
          <div class="menu-list">
            ${featured.map(({ item, cat }) => renderMenuItemCard(item, cat)).join("")}
          </div>
        </section>
      `;
    }
  }

  const sectionsHtml = state.categories
    .map((cat) => {
      const filtered = cat.items.filter(
        (item) =>
          !q ||
          item.name.toLowerCase().includes(q) ||
          item.desc.toLowerCase().includes(q)
      );
      if (filtered.length === 0) return "";

      const isExpanded = Boolean(q || state.expandedCategories[cat.id]);
      const visibleItems = isExpanded
        ? filtered
        : filtered.slice(0, INITIAL_SECTION_LIMIT);
      const hiddenCount = filtered.length - visibleItems.length;

      const moreBtnHtml =
        hiddenCount > 0
          ? `<div class="section-more-wrap">
               <button class="btn-show-more" type="button" data-expand-cat="${cat.id}">
                 Show ${hiddenCount} more
               </button>
             </div>`
          : !q && state.expandedCategories[cat.id] && filtered.length > INITIAL_SECTION_LIMIT
          ? `<div class="section-more-wrap">
               <button class="btn-show-more" type="button" data-collapse-cat="${cat.id}">
                 Show less
               </button>
             </div>`
          : "";

      return `
        <section id="${cat.id}" class="menu-section">
          <div class="section-header">
            <h2 class="section-title">${escapeHtml(cat.title)}</h2>
            <p class="section-subtitle">${escapeHtml(cat.subtitle)}</p>
          </div>
          <div class="menu-list">
            ${visibleItems.map((item) => renderMenuItemCard(item, cat)).join("")}
          </div>
          ${moreBtnHtml}
        </section>
      `;
    })
    .join("");

  container.innerHTML =
    popularHtml + sectionsHtml ||
    `<div class="empty-state">No items match "${escapeHtml(state.searchQuery)}".</div>`;
}

function calculateDeliveryPricing(subtotal, fulfillment, zoneId) {
  if (fulfillment === "collect" || subtotal === 0) {
    return { deliveryFee: 0, outOfRange: false, freeThreshold: 0, zone: getZoneById(zoneId) };
  }
  const zone = getZoneById(zoneId);
  if (zone.tier === "out") {
    return { deliveryFee: 0, outOfRange: true, freeThreshold: 0, zone };
  }
  if (zone.tier === "extended") {
    const threshold = state.settings.extendedFreeThreshold;
    const fee = subtotal >= threshold ? 0 : state.settings.extendedDeliveryFee;
    return { deliveryFee: fee, outOfRange: false, freeThreshold: threshold, zone };
  }
  const threshold = state.settings.freeDeliveryThreshold;
  const fee = subtotal >= threshold ? 0 : state.settings.deliveryFee;
  return { deliveryFee: fee, outOfRange: false, freeThreshold: threshold, zone };
}

function getCartTotals() {
  let count = 0;
  let subtotal = 0;
  for (const [id, qty] of Object.entries(state.cart)) {
    const item = allItemsMap[id];
    if (qty > 0 && item && !item.soldOut) {
      count += qty;
      subtotal += item.price * qty;
    }
  }
  const { deliveryFee, outOfRange, freeThreshold, zone } = calculateDeliveryPricing(
    subtotal,
    state.fulfillment,
    state.selectedZoneId
  );

  return {
    count,
    subtotal,
    deliveryFee,
    outOfRange,
    freeThreshold,
    zone,
    total: subtotal + deliveryFee
  };
}

function updateCartBar() {
  const { count, subtotal } = getCartTotals();
  const bar = document.getElementById("cartBar");

  if (count === 0) {
    bar.classList.add("hidden");
    return;
  }

  bar.classList.remove("hidden");
  document.getElementById("cartBarSummary").textContent = `${count} ${count === 1 ? "item" : "items"} · ${formatRand(subtotal)}`;

  const remaining = state.settings.freeDeliveryThreshold - subtotal;
  document.getElementById("cartBarHint").textContent =
    remaining > 0
      ? `Add ${formatRand(remaining)} more for free delivery`
      : "Free delivery unlocked";
}

function updateActiveOrderBanner() {
  const banner = document.getElementById("activeOrderBanner");
  const order = getActiveOrder();
  if (!order) {
    banner.classList.add("hidden");
    return;
  }
  const label = getStageLabel(order, order.stageIndex);
  document.getElementById("activeOrderText").textContent = `Order #${order.id} · ${label}`;

  const subEl = document.getElementById("activeOrderSub");
  if (order.issue && !order.issue.resolved) {
    subEl.textContent = "We're reviewing your message";
  } else if (order.stageIndex === 3) {
    subEl.textContent = "Completed";
  } else if (order.fulfillment === "collect") {
    subEl.textContent = "Pickup at 7527 Silver Avenue";
  } else {
    const zone = getZoneById(order.zoneId);
    subEl.textContent = `Estimated arrival ${zone.etaMins}`;
  }

  banner.classList.remove("hidden");
}

/* ================= ITEM DETAIL SHEET (PROGRESSIVE DISCLOSURE) ================= */
function openItemDetailModal(itemId) {
  const item = allItemsMap[itemId];
  if (!item || item.soldOut) return;

  state.detailItem = item;
  state.detailQty = 1;
  state.detailAddons = {};

  const catId = itemCategoryMap[itemId];
  const cat = state.categories.find((c) => c.id === catId);

  document.getElementById("checkoutView").classList.add("hidden");
  document.getElementById("trackerView").classList.add("hidden");
  document.getElementById("lookupView").classList.add("hidden");
  document.getElementById("itemDetailView").classList.remove("hidden");

  document.getElementById("modalTitle").textContent = item.name;
  const imgEl = document.getElementById("detailImg");
  imgEl.src = item.img || (cat && cat.defaultImg) || FALLBACK_IMG_DATA;
  imgEl.alt = item.name;
  document.getElementById("detailDesc").textContent = item.desc;
  document.getElementById("detailNoteInput").value = "";

  const showAddons = catId === "kotas" || catId === "dagwoods" || catId === "hot-food";
  const addonsSection = document.getElementById("detailAddonsSection");
  if (showAddons) {
    const addonItems = QUICK_ADDON_IDS.map((id) => allItemsMap[id]).filter(
      (a) => a && !a.soldOut
    );
    if (addonItems.length > 0) {
      addonsSection.classList.remove("hidden");
      document.getElementById("detailAddonsList").innerHTML = addonItems
        .map(
          (a) => `
            <label class="addon-option tabular">
              <span class="addon-option-left">
                <input type="checkbox" data-detail-addon="${a.id}" />
                <span>${escapeHtml(a.name)}</span>
              </span>
              <span>+${formatRand(a.price)}</span>
            </label>
          `
        )
        .join("");
    } else {
      addonsSection.classList.add("hidden");
    }
  } else {
    addonsSection.classList.add("hidden");
  }

  updateItemDetailFooter();
  document.getElementById("checkoutModal").classList.remove("hidden");
}

function updateItemDetailFooter() {
  if (!state.detailItem) return;
  let addonsTotal = 0;
  for (const [addonId, checked] of Object.entries(state.detailAddons)) {
    if (checked && allItemsMap[addonId]) {
      addonsTotal += allItemsMap[addonId].price;
    }
  }
  const lineTotal = (state.detailItem.price + addonsTotal) * state.detailQty;
  document.getElementById("detailQtyText").textContent = String(state.detailQty);
  document.getElementById("confirmDetailAddBtn").textContent =
    `Add ${state.detailQty} to order · ${formatRand(lineTotal)}`;
}

/* ================= CHECKOUT & TRACKER ================= */
function populateZoneSelect() {
  const sel = document.getElementById("deliveryZoneSelect");
  sel.innerHTML = STORE_CONFIG.deliveryZones
    .map(
      (z) =>
        `<option value="${z.id}" ${z.id === state.selectedZoneId ? "selected" : ""}>${escapeHtml(z.label)}</option>`
    )
    .join("");
}

function renderDistanceCalcBox(subtotal) {
  const box = document.getElementById("distanceCalcBox");
  const addr = document.getElementById("customerAddress").value.trim();
  const { deliveryFee, outOfRange, freeThreshold, zone } = calculateDeliveryPricing(
    subtotal,
    "delivery",
    state.selectedZoneId
  );

  box.classList.toggle("out-of-range", outOfRange);

  if (outOfRange) {
    box.innerHTML = `
      <span>Outside our 5 km delivery area</span>
      <button class="btn-secondary btn-sm" type="button" data-switch-collect="1">Switch to pickup</button>
    `;
    return;
  }

  const queryDest = encodeURIComponent(
    addr ? `${addr}, Springs, Gauteng` : `${zone.label}, Springs, Gauteng`
  );
  const origin = encodeURIComponent(STORE_CONFIG.address);
  const mapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${queryDest}`;

  const feeText =
    deliveryFee === 0
      ? "Free delivery"
      : `${formatRand(deliveryFee)} delivery (free over ${formatRand(freeThreshold)})`;

  box.innerHTML = `
    <span>${zone.distanceKm} km · ${escapeHtml(zone.etaMins)} · ${feeText}</span>
    <a class="map-verify-link" href="${mapsUrl}" target="_blank" rel="noopener">Map</a>
  `;
}

function renderCheckoutModal() {
  const { count, subtotal, deliveryFee, outOfRange, total } = getCartTotals();
  const listEl = document.getElementById("cartItemsList");

  if (count === 0) {
    closeModal();
    return;
  }

  populateZoneSelect();

  listEl.innerHTML = Object.entries(state.cart)
    .filter(([id, qty]) => qty > 0 && allItemsMap[id] && !allItemsMap[id].soldOut)
    .map(([id, qty]) => {
      const item = allItemsMap[id];
      const imgSrc = escapeHtml(item.img || FALLBACK_IMG_DATA);
      return `
        <div class="cart-row">
          <div class="cart-row-left">
            <img class="mini-thumb" src="${imgSrc}" alt="${escapeHtml(item.name)}" width="48" height="48" loading="lazy" decoding="async" data-fallback-img="1" />
            <div>
              <strong>${escapeHtml(item.name)}</strong>
              <div style="font-size: 0.82rem; color: var(--text-secondary);" class="tabular">${formatRand(item.price)}</div>
            </div>
          </div>
          <div class="qty-control">
            <button class="qty-btn" type="button" data-action="dec" data-id="${id}">−</button>
            <span class="qty-count tabular">${qty}</span>
            <button class="qty-btn" type="button" data-action="inc" data-id="${id}">+</button>
          </div>
        </div>
      `;
    })
    .join("");

  document.getElementById("subtotalText").textContent = formatRand(subtotal);
  document.getElementById("deliveryLabel").textContent =
    state.fulfillment === "collect" ? "Pickup" : "Delivery";
  document.getElementById("deliveryText").textContent =
    state.fulfillment === "collect"
      ? "Free"
      : outOfRange
      ? "Pickup only"
      : deliveryFee === 0
      ? "Free"
      : formatRand(deliveryFee);
  document.getElementById("grandTotalText").textContent = formatRand(total);

  const addressField = document.getElementById("addressField");
  const addressInput = document.getElementById("customerAddress");
  if (state.fulfillment === "collect") {
    addressField.style.display = "none";
    addressInput.required = false;
  } else {
    addressField.style.display = "block";
    addressInput.required = true;
    renderDistanceCalcBox(subtotal);
  }

  const notesInput = document.getElementById("orderNotes");
  if (state.itemNotes.length > 0 && !notesInput.value.trim()) {
    notesInput.value = state.itemNotes.join("; ");
  }

  const placeBtn = document.getElementById("placeOrderBtn");
  const storeOpen = isStoreCurrentlyOpen();
  if (!storeOpen) {
    placeBtn.disabled = true;
    placeBtn.textContent = "Currently closed";
  } else if (state.fulfillment === "delivery" && outOfRange) {
    placeBtn.disabled = true;
    placeBtn.textContent = "Switch to pickup to order";
  } else {
    placeBtn.disabled = false;
    placeBtn.textContent = `Place order · ${formatRand(total)}`;
  }
}

function buildWhatsAppUrl(order) {
  const lines = [
    `Hi Mma Mophuting's Kitchen, Order #${order.id}:`,
    ...order.items.map((i) => `- ${i.qty}x ${i.name} (R${i.price * i.qty})`),
    order.notes ? `Note: ${order.notes}` : null,
    `Total: R${order.total} (${order.payment})`,
    `Type: ${
      order.fulfillment === "delivery"
        ? `Delivery to ${order.address}`
        : "Pickup at 7527 Silver Ave"
    }`,
    `Name: ${order.name} (${order.phone})`
  ].filter(Boolean);
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}

function renderOrderTracker() {
  const order = getActiveOrder();
  if (!order) return;

  document.getElementById("modalTitle").textContent = `Order #${order.id}`;
  document.getElementById("trackerHeadline").textContent = getStageHeadline(order, order.stageIndex);
  document.getElementById("trackerSubtext").textContent = getStageDesc(order, order.stageIndex);

  const times = order.stageTimes || [];
  document.getElementById("orderStepper").innerHTML = ORDER_STAGES.map((_, idx) => {
    const cls =
      order.finalized || idx < order.stageIndex
        ? "done"
        : idx === order.stageIndex
        ? "active"
        : "";
    const lbl = getStageLabel(order, idx);
    const timeLabel = times[idx] ? `<span class="step-time tabular">${escapeHtml(times[idx])}</span>` : "";
    return `
      <div class="step ${cls}">
        <div class="step-bar"></div>
        <span class="step-label">${escapeHtml(lbl)}</span>
        ${timeLabel}
      </div>
    `;
  }).join("");

  const finBox = document.getElementById("finalizationBox");
  if (order.stageIndex === 3) {
    finBox.classList.remove("hidden");
    if (order.issue && !order.issue.resolved) {
      finBox.innerHTML = `
        <div><strong style="color: var(--status-closed);">We've received your report</strong></div>
        <div class="muted-note">"${escapeHtml(order.issue.detail)}" — the store manager is looking into it.</div>
      `;
    } else if (order.finalized) {
      finBox.innerHTML = `
        <div class="muted-note">Order completed. Thank you for ordering from Mma Mophuting's Kitchen.</div>
      `;
    } else {
      finBox.innerHTML = `
        <div class="finalization-actions">
          <button class="btn-secondary btn-sm" type="button" data-confirm-ok="${order.id}">Everything looks good</button>
          <button class="btn-secondary btn-sm" type="button" data-toggle-issue="1">Need help with this order?</button>
        </div>
        ${
          state.issueFormOpen
            ? `
          <div class="issue-inline-form">
            <select id="issueTypeSelect" aria-label="Issue type">
              <option value="Missing item">Missing an item</option>
              <option value="Wrong item">Received wrong item</option>
              <option value="Not received">Order didn't arrive</option>
            </select>
            <input id="issueDetailInput" type="text" placeholder="Tell us what happened" />
            <button class="btn-primary btn-sm" type="button" data-submit-issue="${order.id}">Send message</button>
          </div>
        `
            : ""
        }
      `;
    }
  } else {
    finBox.classList.add("hidden");
    finBox.innerHTML = "";
  }

  document.getElementById("trackerMeta").innerHTML = `
    <div><strong>${escapeHtml(order.name)}</strong> · ${escapeHtml(order.phone)}</div>
    <div>${
      order.fulfillment === "delivery"
        ? escapeHtml(order.address)
        : "Pickup · 7527 Silver Avenue"
    }</div>
    <div>${order.items.map((i) => `${i.qty}× ${escapeHtml(i.name)}`).join(", ")}</div>
    ${order.notes ? `<div>Note: ${escapeHtml(order.notes)}</div>` : ""}
    <div class="tabular"><strong>${formatRand(order.total)}</strong> · ${escapeHtml(order.payment)}</div>
  `;

  document.getElementById("whatsappOrderLink").href = buildWhatsAppUrl(order);

  const simBtn = document.getElementById("simulateStepBtn");
  if (order.stageIndex < ORDER_STAGES.length - 1) {
    simBtn.style.display = "inline-flex";
    simBtn.textContent = "Advance status";
  } else if (order.stageIndex === 3 && !order.finalized && !(order.issue && !order.issue.resolved)) {
    simBtn.style.display = "inline-flex";
    simBtn.textContent = "Complete order";
  } else {
    simBtn.style.display = "none";
  }
}

/* ================= STAFF & MANAGER VIEWS ================= */
function renderKitchenQuickStock() {
  const listEl = document.getElementById("kitchenQuickStockList");
  const allItems = [];
  state.categories.forEach((cat) => {
    cat.items.forEach((item) => allItems.push({ cat, item }));
  });

  listEl.innerHTML = allItems
    .map(
      ({ item }) => `
        <button class="quick-stock-chip ${item.soldOut ? "is-out" : ""}" type="button" data-toggle-stock="${item.id}">
          <span>${escapeHtml(item.name)}</span>
          <strong>${item.soldOut ? "Sold out" : "Available"}</strong>
        </button>
      `
    )
    .join("");
}

function renderKitchenView() {
  const prepTickets = state.orders.filter((o) => o.stageIndex < 2);
  const pickupTickets = state.orders.filter(
    (o) => o.fulfillment === "collect" && o.stageIndex === 2
  );
  const totalOpen = prepTickets.length + pickupTickets.length;

  document.getElementById("kitchenCountBadge").textContent =
    `${totalOpen} active ${totalOpen === 1 ? "order" : "orders"}`;

  document.querySelectorAll("#kitchenFilterBar [data-kfilter]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.kfilter === state.kitchenFilter);
  });

  const isStockTab = state.kitchenFilter === "stock";
  document.getElementById("kitchenOrdersPane").classList.toggle("hidden", isStockTab);
  document.getElementById("kitchenStockPane").classList.toggle("hidden", !isStockTab);

  if (isStockTab) {
    renderKitchenQuickStock();
    return;
  }

  const batchStrip = document.getElementById("kitchenBatchStrip");
  if (state.kitchenFilter === "active" && prepTickets.length > 0) {
    const batchCounts = {};
    prepTickets.forEach((o) => {
      o.items.forEach((i) => {
        batchCounts[i.name] = (batchCounts[i.name] || 0) + i.qty;
      });
    });
    const entries = Object.entries(batchCounts).sort((a, b) => b[1] - a[1]);
    batchStrip.classList.remove("hidden");
    batchStrip.innerHTML =
      `<span class="batch-strip-label">To prepare:</span>` +
      entries
        .map(
          ([name, qty]) =>
            `<span class="batch-chip tabular"><strong>${qty}×</strong> ${escapeHtml(name)}</span>`
        )
        .join("<span class=\"meta-dot\">·</span>");
  } else {
    batchStrip.classList.add("hidden");
    batchStrip.innerHTML = "";
  }

  const shown = state.kitchenFilter === "pickup" ? pickupTickets : prepTickets;
  const board = document.getElementById("kitchenBoard");

  if (shown.length === 0) {
    board.innerHTML = `<div class="empty-state">${
      state.kitchenFilter === "pickup"
        ? "No orders waiting for pickup."
        : "No active kitchen tickets right now."
    }</div>`;
    return;
  }

  board.innerHTML = shown
    .map((order) => {
      let nextLabel = "Start preparing";
      let pillClass = "neutral";
      if (order.stageIndex === 1) {
        pillClass = "preparing";
        nextLabel = order.fulfillment === "delivery" ? "Ready for driver" : "Ready for pickup";
      } else if (order.stageIndex === 2) {
        pillClass = "open";
        nextLabel = "Mark picked up";
      }

      const cleanPhone = String(order.phone || "").replace(/[^\d+]/g, "");

      return `
        <article class="ticket-card">
          <div class="ticket-top">
            <div>
              <div class="ticket-id tabular">#${order.id} · ${escapeHtml(order.name)}</div>
              <div class="ticket-sub tabular">${escapeHtml(order.createdAt)} · ${
                order.fulfillment === "delivery" ? "Delivery" : "Pickup"
              }</div>
            </div>
            <span class="status-pill ${pillClass}">
              ${escapeHtml(getStageLabel(order, order.stageIndex))}
            </span>
          </div>
          <ul class="ticket-items">
            ${order.items.map((i) => `<li><strong>${i.qty}×</strong> ${escapeHtml(i.name)}</li>`).join("")}
          </ul>
          ${
            order.notes
              ? `<div class="ticket-note">${escapeHtml(order.notes)}</div>`
              : ""
          }
          <div class="ticket-actions">
            ${
              order.fulfillment === "collect" && order.stageIndex === 2
                ? `<a class="btn-secondary" href="tel:${cleanPhone}">Call</a>`
                : ""
            }
            <button class="btn-primary full-tap" type="button" data-advance="${order.id}">${nextLabel}</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderDriverView() {
  const board = document.getElementById("driverBoard");
  const queue = state.orders
    .filter((o) => o.fulfillment === "delivery" && o.stageIndex === 2)
    .slice()
    .sort((a, b) => (a.distanceKm || 0.9) - (b.distanceKm || 0.9));

  const cashToCollect = queue
    .filter((o) => o.payment === "Cash")
    .reduce((sum, o) => sum + o.total, 0);
  const needsCard = queue.some((o) => o.payment !== "Cash");

  const summaryParts = [`${queue.length} ${queue.length === 1 ? "stop" : "stops"} ready`];
  if (cashToCollect > 0) summaryParts.push(`${formatRand(cashToCollect)} cash`);
  if (needsCard) summaryParts.push("Bring card machine");

  document.getElementById("driverCountBadge").textContent = summaryParts.join(" · ");

  if (queue.length === 0) {
    board.innerHTML = `<div class="empty-state">No deliveries waiting right now.</div>`;
  } else {
    const origin = encodeURIComponent(STORE_CONFIG.address);
    board.innerHTML = queue
      .map((order) => {
        const cleanPhone = String(order.phone || "").replace(/[^\d+]/g, "");
        const waPhone = cleanPhone.startsWith("0") ? `27${cleanPhone.slice(1)}` : cleanPhone;
        const waMsg = encodeURIComponent(
          `Hi ${order.name}, your order #${order.id} from Mma Mophuting's Kitchen is arriving shortly.`
        );
        const dest = encodeURIComponent(`${order.address}, Springs, Gauteng`);
        const dirUrl = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${dest}`;
        const itemSummary = order.items.map((i) => `${i.qty}× ${escapeHtml(i.name)}`).join(", ");

        return `
          <article class="ticket-card">
            <div class="ticket-top">
              <div>
                <div class="ticket-id">${escapeHtml(order.name)}</div>
                <div class="ticket-sub">${escapeHtml(order.address)} · ${order.distanceKm || 0.9} km</div>
              </div>
              <span class="ticket-sub tabular">#${order.id}</span>
            </div>
            <div class="ticket-meta">
              <span>${itemSummary}</span>
              ${order.notes ? `<span>Note: ${escapeHtml(order.notes)}</span>` : ""}
            </div>
            <div class="collect-callout tabular">
              <span>${order.payment === "Cash" ? "Collect cash" : "Card machine"}</span>
              <strong>${formatRand(order.total)}</strong>
            </div>
            <div class="ticket-actions">
              <a class="btn-secondary btn-sm" href="${dirUrl}" target="_blank" rel="noopener">Directions</a>
              <a class="btn-secondary btn-sm" href="tel:${cleanPhone}">Call</a>
              <a class="btn-secondary btn-sm" href="https://wa.me/${waPhone}?text=${waMsg}" target="_blank" rel="noopener">WhatsApp</a>
              <button class="btn-primary full-tap" type="button" data-advance="${order.id}">Complete delivery</button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  const deliveredOrders = state.orders
    .filter((o) => o.fulfillment === "delivery" && o.stageIndex === 3)
    .slice()
    .reverse();

  const recentEl = document.getElementById("driverRecentList");
  if (deliveredOrders.length === 0) {
    recentEl.innerHTML = `<div class="muted-note">No deliveries completed yet today.</div>`;
  } else {
    recentEl.innerHTML = deliveredOrders
      .map((o) => {
        const hasIssue = Boolean(o.issue && !o.issue.resolved);
        return `
          <div class="recent-row tabular">
            <span><strong>#${o.id}</strong> · ${escapeHtml(o.name)} (${escapeHtml(o.address)})</span>
            <span>${formatRand(o.total)} · ${hasIssue ? "Issue reported" : "Delivered"}</span>
          </div>
        `;
      })
      .join("");
  }
}

function resolveCategoryForOrderItem(itemId, itemName) {
  if (itemCategoryMap[itemId]) return itemCategoryMap[itemId];
  const prefix = String(itemId || "").charAt(0);
  if (prefix === "k") return "kotas";
  if (prefix === "d") return "dagwoods";
  if (prefix === "h") return "hot-food";
  if (prefix === "e") return "extras";
  if (prefix === "r") return "refreshments";
  const lower = String(itemName || "").toLowerCase();
  if (lower.includes("kota")) return "kotas";
  if (lower.includes("dagwood")) return "dagwoods";
  return "hot-food";
}

function renderManagerAnalyticsPane() {
  const totalRevenue = state.orders.reduce((sum, o) => sum + o.total, 0);
  const cashRevenue = state.orders
    .filter((o) => o.payment === "Cash")
    .reduce((sum, o) => sum + o.total, 0);
  const cardRevenue = totalRevenue - cashRevenue;
  const totalOrders = state.orders.length;
  const deliveryCount = state.orders.filter((o) => o.fulfillment === "delivery").length;
  const collectCount = totalOrders - deliveryCount;
  const avgOrder = totalOrders ? Math.round(totalRevenue / totalOrders) : 0;
  const openIssuesCount = state.orders.filter((o) => o.issue && !o.issue.resolved).length;

  const cashupLines = [
    `Mma Mophuting's Kitchen — Daily Summary`,
    `Sales: ${formatRand(totalRevenue)} (${totalOrders} orders)`,
    `Cash: ${formatRand(cashRevenue)} | Card: ${formatRand(cardRevenue)}`,
    `Delivery: ${deliveryCount} | Pickup: ${collectCount}`
  ];
  document.getElementById("whatsappCashupLink").href =
    `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(cashupLines.join("\n"))}`;

  document.getElementById("managerKpis").innerHTML = `
    <div>
      <div class="kpi-label">Today's sales</div>
      <div class="kpi-value tabular">${formatRand(totalRevenue)}</div>
      <div class="kpi-sub tabular">Avg ${formatRand(avgOrder)} per order</div>
    </div>
    <div>
      <div class="kpi-label">Orders</div>
      <div class="kpi-value tabular">${totalOrders}</div>
      <div class="kpi-sub tabular">${deliveryCount} delivery · ${collectCount} pickup</div>
    </div>
    <div>
      <div class="kpi-label">Cash</div>
      <div class="kpi-value tabular">${formatRand(cashRevenue)}</div>
      <div class="kpi-sub">Cash on delivery &amp; counter</div>
    </div>
    <div>
      <div class="kpi-label">Card machine</div>
      <div class="kpi-value tabular">${formatRand(cardRevenue)}</div>
      <div class="kpi-sub" style="${openIssuesCount > 0 ? "color: var(--status-closed); font-weight: 600;" : ""}">
        ${openIssuesCount > 0 ? `${openIssuesCount} order issue to review` : "Speedpoint payments"}
      </div>
    </div>
  `;

  const catStats = {};
  state.categories.forEach((cat) => {
    catStats[cat.id] = { label: cat.shortTitle || cat.title, units: 0, revenue: 0 };
  });

  const itemStats = {};
  state.orders.forEach((o) => {
    o.items.forEach((i) => {
      const catId = resolveCategoryForOrderItem(i.id, i.name);
      if (!catStats[catId]) {
        catStats[catId] = { label: catId, units: 0, revenue: 0 };
      }
      const lineRev = i.price * i.qty;
      catStats[catId].units += i.qty;
      catStats[catId].revenue += lineRev;

      if (!itemStats[i.name]) itemStats[i.name] = { qty: 0, revenue: 0 };
      itemStats[i.name].qty += i.qty;
      itemStats[i.name].revenue += lineRev;
    });
  });

  const catList = Object.values(catStats);
  const maxCatRev = Math.max(1, ...catList.map((c) => c.revenue));

  document.getElementById("managerCategoryTrends").innerHTML = catList
    .map((c) => {
      const widthPct = Math.round((c.revenue / maxCatRev) * 100);
      return `
        <div class="bar-row tabular">
          <div class="bar-row-head">
            <span>${escapeHtml(c.label)}</span>
            <strong>${formatRand(c.revenue)}</strong>
          </div>
          <div class="bar-track">
            <div class="bar-fill" style="width: ${widthPct}%;"></div>
          </div>
        </div>
      `;
    })
    .join("");

  const buckets = [
    { label: "Morning (06:00–10:00)", minH: 6, maxH: 10, count: 0, rev: 0 },
    { label: "Lunch (10:00–14:00)", minH: 10, maxH: 14, count: 0, rev: 0 },
    { label: "Afternoon (14:00–17:00)", minH: 14, maxH: 17, count: 0, rev: 0 },
    { label: "Evening (17:00–22:00)", minH: 17, maxH: 24, count: 0, rev: 0 }
  ];

  state.orders.forEach((o) => {
    const hour = Number(String(o.createdAt || "12:00").split(":")[0]);
    const bucket = buckets.find((b) => hour >= b.minH && hour < b.maxH) || buckets[1];
    bucket.count += 1;
    bucket.rev += o.total;
  });

  const maxBucketCount = Math.max(1, ...buckets.map((b) => b.count));
  document.getElementById("managerPeakHours").innerHTML = buckets
    .map((b) => {
      const widthPct = Math.round((b.count / maxBucketCount) * 100);
      return `
        <div class="bar-row tabular">
          <div class="bar-row-head">
            <span>${escapeHtml(b.label)}</span>
            <strong>${b.count} ${b.count === 1 ? "order" : "orders"}</strong>
          </div>
          <div class="bar-track">
            <div class="bar-fill secondary" style="width: ${widthPct}%;"></div>
          </div>
        </div>
      `;
    })
    .join("");

  const sortedItems = Object.entries(itemStats)
    .sort((a, b) => b[1].qty - a[1].qty || b[1].revenue - a[1].revenue)
    .slice(0, 5);

  document.getElementById("managerTopItems").innerHTML = sortedItems.length
    ? sortedItems
        .map(
          ([name, info]) => `
            <div class="top-item-row tabular">
              <span>${escapeHtml(name)}</span>
              <strong>${info.qty} sold · ${formatRand(info.revenue)}</strong>
            </div>
          `
        )
        .join("")
    : `<div class="muted-note">No sales yet.</div>`;

  const zoneCounts = {};
  state.orders.forEach((o) => {
    const zLabel = o.fulfillment === "collect" ? "Pickup" : o.zoneLabel || "Platinum & Silver Ave";
    if (!zoneCounts[zLabel]) zoneCounts[zLabel] = { count: 0, revenue: 0 };
    zoneCounts[zLabel].count += 1;
    zoneCounts[zLabel].revenue += o.total;
  });
  const sortedZones = Object.entries(zoneCounts).sort(
    (a, b) => b[1].count - a[1].count || b[1].revenue - a[1].revenue
  );
  document.getElementById("managerZoneBreakdown").innerHTML = sortedZones
    .map(
      ([zName, zInfo]) => `
        <div class="top-item-row tabular">
          <span>${escapeHtml(zName)}</span>
          <strong>${zInfo.count} · ${formatRand(zInfo.revenue)}</strong>
        </div>
      `
    )
    .join("");

  document.querySelectorAll("#managerOrderFilters [data-mfilter]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.mfilter === state.managerOrderFilter);
  });

  const filteredOrders = state.orders
    .slice()
    .reverse()
    .filter((o) => {
      const hasIssue = Boolean(o.issue && !o.issue.resolved);
      if (state.managerOrderFilter === "active") return o.stageIndex < 3;
      if (state.managerOrderFilter === "issues") return hasIssue;
      if (state.managerOrderFilter === "completed") return o.stageIndex === 3 && !hasIssue;
      return true;
    });

  const logBody = document.getElementById("managerOrderLog");
  if (filteredOrders.length === 0) {
    logBody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-secondary); padding: 24px;">No matching orders.</td></tr>`;
    return;
  }

  logBody.innerHTML = filteredOrders
    .map((o) => {
      const hasOpenIssue = Boolean(o.issue && !o.issue.resolved);
      let statusHtml = "";
      let actionHtml = "";

      if (hasOpenIssue) {
        statusHtml = `<span class="status-pill closed">${escapeHtml(o.issue.type)}</span>`;
        actionHtml = `<button class="btn-primary btn-sm" type="button" data-resolve-issue="${o.id}">Resolve</button>`;
      } else if (o.stageIndex === 3) {
        statusHtml = `<span class="status-pill open">${escapeHtml(getStageLabel(o, 3))}</span>`;
      } else {
        statusHtml = `<span class="status-pill preparing">${escapeHtml(getStageLabel(o, o.stageIndex))}</span>`;
        actionHtml = `<button class="btn-secondary btn-sm" type="button" data-advance="${o.id}">Next step</button>`;
      }

      const typeLabel =
        o.fulfillment === "delivery" ? escapeHtml(o.zoneLabel || "Delivery") : "Pickup";

      return `
        <tr>
          <td><strong>#${o.id}</strong><div class="muted-note">${escapeHtml(o.createdAt)}</div></td>
          <td>
            ${escapeHtml(o.name)}
            ${hasOpenIssue ? `<span class="issue-note-cell">"${escapeHtml(o.issue.detail)}"</span>` : ""}
          </td>
          <td>${typeLabel}</td>
          <td>${escapeHtml(o.payment)}</td>
          <td><strong>${formatRand(o.total)}</strong></td>
          <td>${statusHtml}</td>
          <td style="text-align: right;">${actionHtml}</td>
        </tr>
      `;
    })
    .join("");
}

function renderManagerCmsPane() {
  const newCatSelect = document.getElementById("newItemCategory");
  if (!newCatSelect.options.length) {
    newCatSelect.innerHTML = state.categories
      .map((c) => `<option value="${c.id}">${escapeHtml(c.title)}</option>`)
      .join("");
  }

  const filterSelect = document.getElementById("cmsCategoryFilter");
  filterSelect.innerHTML = [
    `<option value="all" ${state.cmsCategory === "all" ? "selected" : ""}>All categories</option>`,
    ...state.categories.map(
      (c) =>
        `<option value="${c.id}" ${state.cmsCategory === c.id ? "selected" : ""}>${escapeHtml(c.title)}</option>`
    )
  ].join("");

  const q = state.cmsSearch.trim().toLowerCase();
  const rows = [];
  state.categories.forEach((cat) => {
    if (state.cmsCategory !== "all" && cat.id !== state.cmsCategory) return;
    cat.items.forEach((item) => {
      if (
        q &&
        !item.name.toLowerCase().includes(q) &&
        !item.desc.toLowerCase().includes(q)
      ) {
        return;
      }
      rows.push({ cat, item });
    });
  });

  const listEl = document.getElementById("cmsItemsList");
  if (rows.length === 0) {
    listEl.innerHTML = `<div class="empty-state">No menu items match.</div>`;
    return;
  }

  listEl.innerHTML = rows
    .map(
      ({ cat, item }) => `
        <div class="cms-item-row tabular">
          <div class="cms-item-left">
            <img class="mini-thumb" src="${escapeHtml(item.img || cat.defaultImg || FALLBACK_IMG_DATA)}" alt="${escapeHtml(item.name)}" width="48" height="48" loading="lazy" decoding="async" data-fallback-img="1" />
            <div>
              <strong>${escapeHtml(item.name)}</strong>
              <div class="muted-note">${escapeHtml(item.desc)}</div>
            </div>
          </div>
          <div class="cms-item-controls">
            <label class="cms-price-wrap" aria-label="Price for ${escapeHtml(item.name)}">
              <span>R</span>
              <input class="cms-price-input tabular" type="number" min="1" step="1" value="${item.price}" data-price-input="${item.id}" />
            </label>
            <button class="btn-secondary btn-sm" type="button" data-save-price="${item.id}">Save</button>
            <button class="btn-secondary btn-sm" type="button" data-toggle-stock="${item.id}" style="${item.soldOut ? "color: var(--status-closed);" : ""}">
              ${item.soldOut ? "Sold out" : "Available"}
            </button>
          </div>
        </div>
      `
    )
    .join("");
}

function renderManagerSettingsPane() {
  document.querySelectorAll("#storeOverrideGroup [data-storemode]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.storemode === state.settings.storeMode);
  });

  const activeEl = document.activeElement;
  const form = document.getElementById("deliveryRulesForm");
  if (!form.contains(activeEl)) {
    document.getElementById("ruleFreeThreshold").value = state.settings.freeDeliveryThreshold;
    document.getElementById("ruleLocalFee").value = state.settings.deliveryFee;
    document.getElementById("ruleExtendedFee").value = state.settings.extendedDeliveryFee;
    document.getElementById("ruleExtendedThreshold").value = state.settings.extendedFreeThreshold;
  }
}

function renderManagerView() {
  document.querySelectorAll("#view-manager [data-mtab]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.mtab === state.managerTab);
  });
  document.querySelectorAll("#view-manager .manager-pane").forEach((pane) => {
    pane.classList.toggle("hidden", pane.id !== `managerPane-${state.managerTab}`);
  });

  renderManagerAnalyticsPane();
  renderManagerCmsPane();
  renderManagerSettingsPane();
}

function renderAllViews() {
  checkAutoFinalizations();
  updateOfflineBanner();
  updateStoreStatus();
  updateRoleAlertDot();
  renderMenu();
  updateCartBar();
  updateActiveOrderBanner();
  renderKitchenView();
  renderDriverView();
  renderManagerView();

  if (!document.getElementById("checkoutModal").classList.contains("hidden")) {
    if (!document.getElementById("trackerView").classList.contains("hidden")) {
      renderOrderTracker();
    } else if (!document.getElementById("lookupView").classList.contains("hidden")) {
      renderLookupModal();
    } else if (!document.getElementById("checkoutView").classList.contains("hidden")) {
      renderCheckoutModal();
    }
  }
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function switchRole(role) {
  state.role = role;
  closeModal();
  document.querySelectorAll(".role-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.role === role);
  });
  document.querySelectorAll(".role-view").forEach((view) => {
    view.classList.toggle("hidden", view.id !== `view-${role}`);
  });
  renderAllViews();
}

function changeQuantity(id, delta) {
  const item = allItemsMap[id];
  if (!item || (item.soldOut && delta > 0)) return;
  const next = (state.cart[id] || 0) + delta;
  if (next <= 0) {
    delete state.cart[id];
  } else {
    state.cart[id] = next;
  }
  renderAllViews();
}

function toggleItemStock(itemId) {
  const item = allItemsMap[itemId];
  if (!item) return;
  item.soldOut = !item.soldOut;
  if (item.soldOut && state.cart[itemId]) {
    delete state.cart[itemId];
  }
  saveMenuCategories();
  renderAllViews();
  showToast(`${item.name} marked ${item.soldOut ? "sold out" : "available"}`);
}

function advanceOrderStage(orderId) {
  const order = state.orders.find((o) => o.id === Number(orderId));
  if (!order) return;
  if (order.stageIndex < ORDER_STAGES.length - 1) {
    order.stageIndex += 1;
    if (!Array.isArray(order.stageTimes)) {
      order.stageTimes = [order.createdAt || nowTimeString()];
    }
    order.stageTimes[order.stageIndex] = nowTimeString();

    if (order.stageIndex === 3) {
      order.deliveredAtMs = Date.now();
      order.finalized = false;
    }
    saveOrders();
    renderAllViews();
    showToast(`Order #${order.id} · ${getStageLabel(order, order.stageIndex)}`);
  } else if (order.stageIndex === 3 && !order.finalized) {
    order.finalized = true;
    saveOrders();
    renderAllViews();
    showToast(`Order #${order.id} completed`);
  }
}

function finalizeOrderNow(orderId) {
  const order = state.orders.find((o) => o.id === Number(orderId));
  if (!order) return;
  const hadIssue = Boolean(order.issue && !order.issue.resolved);
  order.stageIndex = 3;
  order.finalized = true;
  if (order.issue) {
    order.issue.resolved = true;
  }
  saveOrders();
  renderAllViews();
  showToast(hadIssue ? `Order #${order.id} resolved` : `Order #${order.id} confirmed`);
}

function renderLookupModal() {
  const listEl = document.getElementById("lookupQuickList");
  const recent = state.orders.slice().reverse().slice(0, 6);
  listEl.innerHTML = recent
    .map((o) => {
      let badgeText = getStageLabel(o, o.stageIndex);
      let badgeCls = "neutral";
      if (o.issue && !o.issue.resolved) {
        badgeText = "Issue reported";
        badgeCls = "closed";
      } else if (o.stageIndex === 3) {
        badgeCls = "open";
      } else {
        badgeCls = "preparing";
      }
      return `
        <button class="lookup-row tabular" type="button" data-select-order="${o.id}">
          <div>
            <strong>Order #${o.id}</strong> · ${escapeHtml(o.name)}
            <div class="muted-note">${o.fulfillment === "delivery" ? escapeHtml(o.address) : "Pickup"} · ${formatRand(o.total)}</div>
          </div>
          <span class="status-pill ${badgeCls}">${escapeHtml(badgeText)}</span>
        </button>
      `;
    })
    .join("");
}

function openLookupModal() {
  document.getElementById("itemDetailView").classList.add("hidden");
  document.getElementById("checkoutView").classList.add("hidden");
  document.getElementById("trackerView").classList.add("hidden");
  document.getElementById("lookupView").classList.remove("hidden");
  document.getElementById("lookupErrorText").classList.add("hidden");
  document.getElementById("lookupQueryInput").value = "";
  document.getElementById("modalTitle").textContent = "Orders";
  renderLookupModal();
  document.getElementById("checkoutModal").classList.remove("hidden");
}

function openCheckoutModal() {
  document.getElementById("itemDetailView").classList.add("hidden");
  document.getElementById("trackerView").classList.add("hidden");
  document.getElementById("lookupView").classList.add("hidden");
  document.getElementById("checkoutView").classList.remove("hidden");
  document.getElementById("modalTitle").textContent = "Your order";
  renderCheckoutModal();
  document.getElementById("checkoutModal").classList.remove("hidden");
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function openTrackerModal() {
  if (!getActiveOrder()) return;
  state.issueFormOpen = false;
  document.getElementById("itemDetailView").classList.add("hidden");
  document.getElementById("checkoutView").classList.add("hidden");
  document.getElementById("lookupView").classList.add("hidden");
  document.getElementById("trackerView").classList.remove("hidden");
  renderOrderTracker();
  document.getElementById("checkoutModal").classList.remove("hidden");
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function closeModal() {
  document.getElementById("checkoutModal").classList.add("hidden");
}

/* ================= EVENT LISTENERS ================= */
document.addEventListener(
  "error",
  (e) => {
    const t = e.target;
    if (t && t.tagName === "IMG" && t.dataset && t.dataset.fallbackImg && t.src !== FALLBACK_IMG_DATA) {
      t.src = FALLBACK_IMG_DATA;
    }
  },
  true
);

document.addEventListener("click", (e) => {
  const roleBtn = e.target.closest("[data-role]");
  if (roleBtn) {
    switchRole(roleBtn.dataset.role);
    return;
  }

  const qtyBtn = e.target.closest("[data-action]");
  if (qtyBtn) {
    e.stopPropagation();
    changeQuantity(qtyBtn.dataset.id, qtyBtn.dataset.action === "inc" ? 1 : -1);
    return;
  }

  const cardEl = e.target.closest("[data-open-item]");
  if (cardEl && !e.target.closest("button")) {
    openItemDetailModal(cardEl.dataset.openItem);
    return;
  }

  const expandBtn = e.target.closest("[data-expand-cat]");
  if (expandBtn) {
    state.expandedCategories[expandBtn.dataset.expandCat] = true;
    renderMenu();
    return;
  }

  const collapseBtn = e.target.closest("[data-collapse-cat]");
  if (collapseBtn) {
    delete state.expandedCategories[collapseBtn.dataset.collapseCat];
    renderMenu();
    return;
  }

  const advBtn = e.target.closest("[data-advance]");
  if (advBtn) {
    advanceOrderStage(advBtn.dataset.advance);
    return;
  }

  const stockBtn = e.target.closest("[data-toggle-stock]");
  if (stockBtn) {
    toggleItemStock(stockBtn.dataset.toggleStock);
    return;
  }

  const savePriceBtn = e.target.closest("[data-save-price]");
  if (savePriceBtn) {
    const itemId = savePriceBtn.dataset.savePrice;
    const input = document.querySelector(`[data-price-input="${itemId}"]`);
    const item = allItemsMap[itemId];
    const nextPrice = Number(input && input.value);
    if (item && Number.isFinite(nextPrice) && nextPrice >= 1) {
      item.price = Math.round(nextPrice);
      saveMenuCategories();
      renderAllViews();
      showToast(`Updated ${item.name} to ${formatRand(item.price)}`);
    }
    return;
  }

  const kFilterBtn = e.target.closest("[data-kfilter]");
  if (kFilterBtn) {
    state.kitchenFilter = kFilterBtn.dataset.kfilter;
    renderKitchenView();
    return;
  }

  const mTabBtn = e.target.closest("[data-mtab]");
  if (mTabBtn) {
    state.managerTab = mTabBtn.dataset.mtab;
    renderManagerView();
    if (window.lucide) window.lucide.createIcons();
    return;
  }

  const mFilterBtn = e.target.closest("[data-mfilter]");
  if (mFilterBtn) {
    state.managerOrderFilter = mFilterBtn.dataset.mfilter;
    renderManagerAnalyticsPane();
    return;
  }

  const storeModeBtn = e.target.closest("[data-storemode]");
  if (storeModeBtn) {
    state.settings.storeMode = storeModeBtn.dataset.storemode;
    saveSettings();
    renderAllViews();
    return;
  }

  const switchCollectBtn = e.target.closest("[data-switch-collect]");
  if (switchCollectBtn) {
    state.fulfillment = "collect";
    document.getElementById("modeCollect").classList.add("active");
    document.getElementById("modeDelivery").classList.remove("active");
    renderCheckoutModal();
    return;
  }

  const confirmOkBtn = e.target.closest("[data-confirm-ok]");
  if (confirmOkBtn) {
    finalizeOrderNow(confirmOkBtn.dataset.confirmOk);
    return;
  }

  const toggleIssueBtn = e.target.closest("[data-toggle-issue]");
  if (toggleIssueBtn) {
    state.issueFormOpen = !state.issueFormOpen;
    renderOrderTracker();
    return;
  }

  const submitIssueBtn = e.target.closest("[data-submit-issue]");
  if (submitIssueBtn) {
    const order = state.orders.find((o) => o.id === Number(submitIssueBtn.dataset.submitIssue));
    if (order) {
      const typeEl = document.getElementById("issueTypeSelect");
      const detailEl = document.getElementById("issueDetailInput");
      order.issue = {
        type: typeEl ? typeEl.value : "Order issue",
        detail: (detailEl && detailEl.value.trim()) || "Customer requested help",
        reportedAt: nowTimeString(),
        resolved: false
      };
      state.issueFormOpen = false;
      saveOrders();
      renderAllViews();
      showToast("Message sent to store");
    }
    return;
  }

  const resolveBtn = e.target.closest("[data-resolve-issue]");
  if (resolveBtn) {
    finalizeOrderNow(resolveBtn.dataset.resolveIssue);
    return;
  }

  const selectOrderBtn = e.target.closest("[data-select-order]");
  if (selectOrderBtn) {
    const id = Number(selectOrderBtn.dataset.selectOrder);
    if (state.orders.some((o) => o.id === id)) {
      state.activeOrderId = id;
      saveActiveOrderId();
      updateActiveOrderBanner();
      openTrackerModal();
    }
    return;
  }
});

document.addEventListener("change", (e) => {
  const addonCheckbox = e.target.closest("[data-detail-addon]");
  if (addonCheckbox) {
    state.detailAddons[addonCheckbox.dataset.detailAddon] = addonCheckbox.checked;
    updateItemDetailFooter();
  }
});

document.getElementById("detailQtyDec").addEventListener("click", () => {
  if (state.detailQty > 1) {
    state.detailQty -= 1;
    updateItemDetailFooter();
  }
});

document.getElementById("detailQtyInc").addEventListener("click", () => {
  state.detailQty += 1;
  updateItemDetailFooter();
});

document.getElementById("confirmDetailAddBtn").addEventListener("click", () => {
  if (!state.detailItem) return;
  const mainId = state.detailItem.id;
  state.cart[mainId] = (state.cart[mainId] || 0) + state.detailQty;

  for (const [addonId, checked] of Object.entries(state.detailAddons)) {
    if (checked && allItemsMap[addonId] && !allItemsMap[addonId].soldOut) {
      state.cart[addonId] = (state.cart[addonId] || 0) + state.detailQty;
    }
  }

  const note = document.getElementById("detailNoteInput").value.trim();
  if (note) {
    state.itemNotes.push(`${state.detailItem.name}: ${note}`);
  }

  closeModal();
  renderAllViews();
  showToast(`Added ${state.detailItem.name}`);
});

document.getElementById("toggleAddItemBtn").addEventListener("click", () => {
  document.getElementById("cmsAddDrawer").classList.toggle("hidden");
});

document.getElementById("cancelAddItemBtn").addEventListener("click", () => {
  document.getElementById("cmsAddDrawer").classList.add("hidden");
});

window.addEventListener("online", updateOfflineBanner);
window.addEventListener("offline", updateOfflineBanner);

document.getElementById("menuSearch").addEventListener("input", (e) => {
  state.searchQuery = e.target.value;
  renderMenu();
});

document.getElementById("cmsCategoryFilter").addEventListener("change", (e) => {
  state.cmsCategory = e.target.value;
  renderManagerCmsPane();
});

document.getElementById("cmsSearch").addEventListener("input", (e) => {
  state.cmsSearch = e.target.value;
  renderManagerCmsPane();
});

document.getElementById("addMenuItemForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const catId = document.getElementById("newItemCategory").value;
  const name = document.getElementById("newItemName").value.trim();
  const desc = document.getElementById("newItemDesc").value.trim();
  const customImg = document.getElementById("newItemImg").value.trim();
  const price = Math.round(Number(document.getElementById("newItemPrice").value));

  const cat = state.categories.find((c) => c.id === catId);
  if (!cat || !name || !desc || !Number.isFinite(price) || price < 1) return;

  const nextNum = String(cat.items.length + 1).padStart(2, "0");
  const newId = `${catId.charAt(0)}${Date.now().toString().slice(-5)}`;
  cat.items.push({
    id: newId,
    num: nextNum,
    name,
    desc,
    price,
    img: customImg || cat.defaultImg || "images/kota-beef.jpg",
    soldOut: false
  });

  rebuildItemsMap();
  saveMenuCategories();
  document.getElementById("addMenuItemForm").reset();
  document.getElementById("cmsAddDrawer").classList.add("hidden");
  renderAllViews();
  showToast(`Added ${name}`);
});

document.getElementById("deliveryRulesForm").addEventListener("submit", (e) => {
  e.preventDefault();
  state.settings.freeDeliveryThreshold = Math.max(0, Math.round(Number(document.getElementById("ruleFreeThreshold").value) || 0));
  state.settings.deliveryFee = Math.max(0, Math.round(Number(document.getElementById("ruleLocalFee").value) || 0));
  state.settings.extendedDeliveryFee = Math.max(0, Math.round(Number(document.getElementById("ruleExtendedFee").value) || 0));
  state.settings.extendedFreeThreshold = Math.max(0, Math.round(Number(document.getElementById("ruleExtendedThreshold").value) || 0));

  saveSettings();
  renderAllViews();

  const feedback = document.getElementById("rulesSavedFeedback");
  feedback.classList.remove("hidden");
  setTimeout(() => {
    feedback.classList.add("hidden");
  }, 2200);
});

document.getElementById("deliveryZoneSelect").addEventListener("change", (e) => {
  state.selectedZoneId = e.target.value;
  renderCheckoutModal();
});

document.getElementById("customerAddress").addEventListener("input", (e) => {
  const matched = detectZoneFromAddress(e.target.value);
  if (matched && matched.id !== state.selectedZoneId) {
    state.selectedZoneId = matched.id;
  }
  const { subtotal, deliveryFee, outOfRange, total } = getCartTotals();
  if (state.fulfillment === "delivery") {
    document.getElementById("deliveryZoneSelect").value = state.selectedZoneId;
    renderDistanceCalcBox(subtotal);
    document.getElementById("deliveryText").textContent = outOfRange
      ? "Pickup only"
      : deliveryFee === 0
      ? "Free"
      : formatRand(deliveryFee);
    document.getElementById("grandTotalText").textContent = formatRand(total);

    const placeBtn = document.getElementById("placeOrderBtn");
    if (!isStoreCurrentlyOpen()) {
      placeBtn.disabled = true;
      placeBtn.textContent = "Currently closed";
    } else if (outOfRange) {
      placeBtn.disabled = true;
      placeBtn.textContent = "Switch to pickup to order";
    } else {
      placeBtn.disabled = false;
      placeBtn.textContent = `Place order · ${formatRand(total)}`;
    }
  }
});

document.getElementById("openCheckoutBtn").addEventListener("click", openCheckoutModal);
document.getElementById("reopenTrackerBtn").addEventListener("click", openTrackerModal);
document.getElementById("openLookupModalBtn").addEventListener("click", openLookupModal);
document.getElementById("closeModalBtn").addEventListener("click", closeModal);

document.getElementById("lookupOrderForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const raw = document.getElementById("lookupQueryInput").value.trim();
  const cleanDigits = raw.replace(/[^\d]/g, "");
  const matched = state.orders
    .slice()
    .reverse()
    .find((o) => {
      if (!raw) return false;
      if (String(o.id) === raw.replace(/^#/, "")) return true;
      const phoneDigits = String(o.phone || "").replace(/[^\d]/g, "");
      return cleanDigits.length >= 4 && phoneDigits.includes(cleanDigits);
    });

  if (!matched) {
    document.getElementById("lookupErrorText").classList.remove("hidden");
    return;
  }
  document.getElementById("lookupErrorText").classList.add("hidden");
  state.activeOrderId = matched.id;
  saveActiveOrderId();
  updateActiveOrderBanner();
  openTrackerModal();
});

document.getElementById("downloadCsvBtn").addEventListener("click", () => {
  const header = ["Order", "Time", "Customer", "Phone", "Type", "Area", "Payment", "Total", "Status"];
  const rows = state.orders.map((o) => {
    const status =
      o.issue && !o.issue.resolved
        ? o.issue.type
        : getStageLabel(o, o.stageIndex);
    return [
      o.id,
      o.createdAt,
      o.name,
      o.phone,
      o.fulfillment === "delivery" ? "Delivery" : "Pickup",
      o.zoneLabel || "",
      o.payment,
      o.total,
      status
    ]
      .map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`)
      .join(",");
  });
  const csv = [header.join(","), ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `mma-mophuting-orders-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast("CSV downloaded");
});

document.getElementById("checkoutModal").addEventListener("click", (e) => {
  if (e.target.id === "checkoutModal") closeModal();
});

document.getElementById("modeDelivery").addEventListener("click", () => {
  state.fulfillment = "delivery";
  document.getElementById("modeDelivery").classList.add("active");
  document.getElementById("modeCollect").classList.remove("active");
  renderCheckoutModal();
});

document.getElementById("modeCollect").addEventListener("click", () => {
  state.fulfillment = "collect";
  document.getElementById("modeCollect").classList.add("active");
  document.getElementById("modeDelivery").classList.remove("active");
  renderCheckoutModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !document.getElementById("checkoutModal").classList.contains("hidden")) {
    closeModal();
  }
});

document.getElementById("orderForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!isStoreCurrentlyOpen()) return;

  const { deliveryFee, outOfRange, zone, total } = getCartTotals();
  if (state.fulfillment === "delivery" && outOfRange) return;

  const timeStr = nowTimeString();

  const items = Object.entries(state.cart)
    .filter(([id, qty]) => qty > 0 && allItemsMap[id] && !allItemsMap[id].soldOut)
    .map(([id, qty]) => ({
      id,
      name: allItemsMap[id].name,
      qty,
      price: allItemsMap[id].price
    }));

  if (items.length === 0) return;

  const newOrder = {
    id: Math.floor(1050 + Math.random() * 8900),
    name: document.getElementById("customerName").value.trim(),
    phone: document.getElementById("customerPhone").value.trim(),
    address:
      state.fulfillment === "delivery"
        ? document.getElementById("customerAddress").value.trim()
        : "",
    zoneId: zone.id,
    zoneLabel: state.fulfillment === "delivery" ? zone.label : "Pickup",
    distanceKm: state.fulfillment === "delivery" ? zone.distanceKm : 0,
    notes: document.getElementById("orderNotes").value.trim(),
    payment: document.getElementById("paymentMethod").value,
    fulfillment: state.fulfillment,
    items,
    deliveryFee,
    total,
    stageIndex: 0,
    createdAt: timeStr,
    stageTimes: [timeStr],
    deliveredAtMs: null,
    finalized: false,
    issue: null
  };

  state.orders.push(newOrder);
  state.activeOrderId = newOrder.id;
  state.cart = {};
  state.itemNotes = [];
  saveOrders();
  saveActiveOrderId();
  document.getElementById("orderForm").reset();

  openTrackerModal();
  renderAllViews();
  showToast(`Order #${newOrder.id} placed`);
});

document.getElementById("simulateStepBtn").addEventListener("click", () => {
  if (state.activeOrderId) {
    advanceOrderStage(state.activeOrderId);
  }
});

document.getElementById("newOrderBtn").addEventListener("click", () => {
  closeModal();
});

document.getElementById("resetDemoBtn").addEventListener("click", () => {
  state.orders = buildSeedOrders();
  state.categories = cloneDefaultCategories();
  state.settings = getDefaultSettings();
  state.activeOrderId = null;
  state.cart = {};
  state.itemNotes = [];
  state.expandedCategories = {};
  rebuildItemsMap();
  saveOrders();
  saveActiveOrderId();
  saveMenuCategories();
  saveSettings();
  renderCategories();
  renderAllViews();
  showToast("Demo reset");
});

setInterval(() => {
  if (checkAutoFinalizations()) {
    renderAllViews();
  }
}, 30000);

// Init
updateStoreStatus();
renderCategories();
renderAllViews();
