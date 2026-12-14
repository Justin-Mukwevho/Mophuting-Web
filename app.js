const STORAGE_KEY = "mophuting_orders_v4";
const MENU_STORAGE_KEY = "mophuting_menu_v2";
const FALLBACK_IMG_DATA =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3E%3Crect width='120' height='120' fill='%23FAF6F0'/%3E%3Cpath d='M36 66h48l-5 18H41z' fill='%23D84315' opacity='0.85'/%3E%3Cpath d='M34 58c4-12 48-12 52 0z' fill='%23FFB300'/%3E%3C/svg%3E";
const SETTINGS_STORAGE_KEY = "mophuting_settings_v1";
const ACTIVE_ORDER_KEY = "mophuting_active_order_v1";

const ORDER_STAGES = [
  { key: "received", label: "Received", desc: "Order logged and waiting for the kitchen." },
  { key: "preparing", label: "Preparing", desc: "Kitchen is making your food fresh." },
  { key: "out", label: "On the Way", collectLabel: "Ready to Collect", desc: "Driver is on the way to your address.", collectDesc: "Your order is packed and ready at the counter." },
  { key: "delivered", label: "Delivered", collectLabel: "Collected", desc: "Delivered. Auto-finalizes after 15 minutes if no issue is reported.", collectDesc: "Collected at the counter. Enjoy your meal." }
];

function buildSeedOrders() {
  const nowMs = Date.now();
  return [
    {
      id: 1037,
      name: "zanele D.".replace(/^z/, "Z"),
      phone: "073 604 1182",
      address: "",
      zoneId: "platinum-core",
      zoneLabel: "Call & Collect",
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
      zoneLabel: "Call & Collect",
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
      zoneLabel: "Platinum / Silver Ave (Local)",
      distanceKm: 0.9,
      notes: "Gate is brown next to salon",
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
      address: "42 Platinum Rd (near tuckshop)",
      zoneId: "platinum-core",
      zoneLabel: "Platinum / Silver Ave (Local)",
      distanceKm: 0.9,
      notes: "No atchar on Kota 6 please",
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
      zoneLabel: "Platinum / Silver Ave (Local)",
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
      zoneLabel: "Call & Collect",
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
    storeMode: "auto", // "auto" | "open" | "closed"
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
    // Ignore storage read errors
  }
  return getDefaultSettings();
}

function saveSettings() {
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(state.settings));
  } catch (e) {
    // Ignore storage write errors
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
    // Ignore storage quota errors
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
    // Fallback to seed data if storage is unavailable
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
    // Ignore storage read errors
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
    // Ignore storage write errors
  }
}

const initialOrders = loadOrders();

const state = {
  role: "customer",
  cart: {},
  fulfillment: "delivery",
  selectedZoneId: STORE_CONFIG.deliveryZones[0].id,
  searchQuery: "",
  kitchenFilter: "all",
  managerTab: "analytics",
  managerOrderFilter: "all",
  cmsCategory: "all",
  cmsSearch: "",
  simulatedOffline: false,
  offlineQueuedCount: 0,
  issueFormOpen: false,
  settings: loadSettings(),
  categories: loadMenuCategories(),
  orders: initialOrders,
  activeOrderId: loadActiveOrderId(initialOrders)
};

let toastTimer = null;
function showToast(message) {
  const el = document.getElementById("appToast");
  if (!el) return;
  el.textContent = message;
  el.classList.remove("hidden");
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.add("hidden");
  }, 2800);
}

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

function isOfflineMode() {
  const browserOffline = typeof navigator !== "undefined" && navigator.onLine === false;
  return state.simulatedOffline || browserOffline;
}

function recordMutation() {
  if (isOfflineMode()) {
    state.offlineQueuedCount += 1;
  }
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

function getStageDesc(order, stageIndex) {
  const stage = ORDER_STAGES[stageIndex] || ORDER_STAGES[0];
  if (order.fulfillment === "collect" && stage.collectDesc) {
    return stage.collectDesc;
  }
  return stage.desc;
}

function getRemainingFinalizeMins(order) {
  if (order.stageIndex < 3 || order.finalized) return 0;
  if (!order.deliveredAtMs) return STORE_CONFIG.autoFinalizeMinutes;
  const elapsedMins = (Date.now() - order.deliveredAtMs) / 60000;
  return Math.max(0, Math.ceil(STORE_CONFIG.autoFinalizeMinutes - elapsedMins));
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

function updateNetworkStatusBar() {
  const btn = document.getElementById("toggleOfflineBtn");
  const textEl = document.getElementById("networkStatusText");
  const iconWrap = document.getElementById("networkIconWrap");
  const offline = isOfflineMode();

  btn.classList.toggle("offline", offline);
  btn.classList.toggle("online", !offline);
  iconWrap.innerHTML = `<i data-lucide="${offline ? "wifi-off" : "wifi"}" class="icon"></i>`;

  if (offline) {
    const q = state.offlineQueuedCount;
    textEl.textContent = q > 0 ? `Offline Mode · ${q} Queued Locally` : "Offline Mode · Local Queue Active";
  } else {
    textEl.textContent = "Low-Data Sync Ready";
  }
}

function updateRoleBadges() {
  const kitchenCount = state.orders.filter(
    (o) => o.stageIndex < 2 || (o.fulfillment === "collect" && o.stageIndex === 2)
  ).length;
  const driverCount = state.orders.filter(
    (o) => o.fulfillment === "delivery" && o.stageIndex === 2
  ).length;
  const openIssues = state.orders.filter((o) => o.issue && !o.issue.resolved).length;

  document.getElementById("roleKitchenCount").textContent = String(kitchenCount);
  document.getElementById("roleDriverCount").textContent = String(driverCount);

  const mgrBadge = document.getElementById("roleManagerBadge");
  if (openIssues > 0) {
    mgrBadge.textContent = String(openIssues);
    mgrBadge.classList.remove("hidden");
  } else {
    mgrBadge.classList.add("hidden");
  }
}

function updateStoreStatus() {
  const now = new Date();
  const dayConfig = STORE_CONFIG.hours[now.getDay()];
  const isOpen = isStoreCurrentlyOpen();

  const pill = document.getElementById("storeStatus");
  if (state.settings.storeMode === "closed") {
    pill.textContent = "Orders Paused";
  } else {
    pill.textContent = isOpen ? "Open Now" : "Closed";
  }
  pill.className = `status-pill ${isOpen ? "open" : "closed"}`;

  const todayHours = document.getElementById("todayHours");
  todayHours.innerHTML = `<i data-lucide="clock" class="icon"></i> Today (${dayConfig.label}): ${dayConfig.open} – ${dayConfig.close}`;

  const ruleBanner = document.getElementById("deliveryRuleBanner");
  ruleBanner.innerHTML = `Free delivery on <strong>${formatRand(state.settings.freeDeliveryThreshold)}+</strong> · ${formatRand(state.settings.deliveryFee)} under ${formatRand(state.settings.freeDeliveryThreshold)} around Platinum`;
}

function renderCategories() {
  const tabsEl = document.getElementById("categoryTabs");
  tabsEl.innerHTML = state.categories
    .map(
      (cat, idx) =>
        `<a href="#${cat.id}" class="cat-tab ${idx === 0 ? "active" : ""}" data-cat="${cat.id}">${escapeHtml(cat.title)}</a>`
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

function renderMenu() {
  const container = document.getElementById("menuContainer");
  const q = state.searchQuery.trim().toLowerCase();

  const sectionsHtml = state.categories
    .map((cat) => {
      const filtered = cat.items.filter(
        (item) =>
          !q ||
          item.name.toLowerCase().includes(q) ||
          item.desc.toLowerCase().includes(q)
      );
      if (filtered.length === 0) return "";

      const itemsHtml = filtered
        .map((item) => {
          const qty = state.cart[item.id] || 0;
          let actionHtml = "";
          if (item.soldOut) {
            actionHtml = `<button class="btn-soldout" type="button" disabled>Sold Out</button>`;
          } else if (qty === 0) {
            actionHtml = `<button class="btn-add" type="button" data-action="inc" data-id="${item.id}">+ Add</button>`;
          } else {
            actionHtml = `<div class="qty-control">
                 <button class="qty-btn" type="button" data-action="dec" data-id="${item.id}" aria-label="Decrease">−</button>
                 <span class="qty-count tabular">${qty}</span>
                 <button class="qty-btn" type="button" data-action="inc" data-id="${item.id}" aria-label="Increase">+</button>
               </div>`;
          }

          const imgSrc = escapeHtml(item.img || cat.defaultImg || FALLBACK_IMG_DATA);

          return `
          <article class="menu-card ${item.soldOut ? "sold-out" : ""}">
            <img class="item-thumb" src="${imgSrc}" alt="${escapeHtml(item.name)}" width="74" height="74" loading="lazy" decoding="async" data-fallback-img="1" />
            <div class="item-info">
              <div class="item-top">
                <span class="item-num tabular">${escapeHtml(item.num)}</span>
                <h3 class="item-name">${escapeHtml(item.name)}</h3>
              </div>
              <p class="item-desc">${escapeHtml(item.desc)}</p>
            </div>
            <div class="item-action">
              <span class="item-price tabular">${formatRand(item.price)}</span>
              ${actionHtml}
            </div>
          </article>
        `;
        })
        .join("");

      return `
      <section id="${cat.id}" class="menu-section">
        <div class="section-header">
          <h2 class="section-title">${escapeHtml(cat.title)}</h2>
          <p class="section-subtitle">${escapeHtml(cat.subtitle)}</p>
        </div>
        <div class="menu-list">${itemsHtml}</div>
      </section>
    `;
    })
    .join("");

  container.innerHTML =
    sectionsHtml || `<div class="empty-state">No menu items match "${escapeHtml(state.searchQuery)}".</div>`;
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
      ? `Add ${formatRand(remaining)} more for free Platinum delivery`
      : "Free local delivery unlocked around Platinum";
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
    subEl.textContent = "Issue logged — Manager reviewing your ticket";
  } else if (order.stageIndex === 3 && !order.finalized) {
    const mins = getRemainingFinalizeMins(order);
    subEl.textContent = `15m confirmation window active (${mins}m left to report any issue)`;
  } else if (order.finalized) {
    subEl.textContent = "Order finalized · Thank you for supporting Mma Mophuting's Kitchen";
  } else {
    subEl.textContent = "Tap Track Order to view live kitchen & delivery progress";
  }

  banner.classList.remove("hidden");
}

function populateZoneSelect() {
  const sel = document.getElementById("deliveryZoneSelect");
  sel.innerHTML = STORE_CONFIG.deliveryZones
    .map(
      (z) =>
        `<option value="${z.id}" ${z.id === state.selectedZoneId ? "selected" : ""}>${escapeHtml(z.label)} (~${z.distanceKm} km)</option>`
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

  const queryDest = encodeURIComponent(
    addr ? `${addr}, Springs, Gauteng` : `${zone.label}, Springs, Gauteng`
  );
  const origin = encodeURIComponent(STORE_CONFIG.address);
  const mapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${queryDest}`;

  box.classList.toggle("out-of-range", outOfRange);

  if (outOfRange) {
    box.innerHTML = `
      <div class="distance-box-top">
        <strong style="color: var(--status-closed);">Outside 5 km Delivery Radius (~${zone.distanceKm} km)</strong>
        <button class="btn-secondary btn-sm" type="button" data-switch-collect="1">Switch to Call &amp; Collect</button>
      </div>
      <div class="muted-note">To keep food hot and low-cost without live courier surcharges, orders beyond 5 km are Call &amp; Collect at 7527 Silver Ave.</div>
    `;
    return;
  }

  const feeRuleText =
    deliveryFee === 0
      ? `Free delivery applied (${formatRand(freeThreshold)}+ order)`
      : `${formatRand(deliveryFee)} distance fee (Free on ${formatRand(freeThreshold)}+)`;

  box.innerHTML = `
    <div class="distance-box-top">
      <strong>${zone.distanceKm} km from 7527 Silver Ave · Est. ${escapeHtml(zone.etaMins)}</strong>
      <a class="map-verify-link" href="${mapsUrl}" target="_blank" rel="noopener">
        Verify Pin <i data-lucide="external-link" class="icon"></i>
      </a>
    </div>
    <div class="muted-note">${escapeHtml(zone.label)} · ${feeRuleText}</div>
  `;
}

function renderCheckoutModal() {
  const { count, subtotal, deliveryFee, outOfRange, zone, total } = getCartTotals();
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
            <img class="mini-thumb" src="${imgSrc}" alt="${escapeHtml(item.name)}" width="44" height="44" loading="lazy" decoding="async" data-fallback-img="1" />
            <div>
              <strong>${escapeHtml(item.name)}</strong>
              <div style="font-size: 0.8rem; color: var(--text-muted);" class="tabular">${formatRand(item.price)} each</div>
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
    state.fulfillment === "collect"
      ? "Call & Collect (7527 Silver Ave)"
      : `Delivery (${zone.distanceKm} km)`;
  document.getElementById("deliveryText").textContent =
    state.fulfillment === "collect"
      ? "Free"
      : outOfRange
      ? "Collect Only"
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

  const placeBtn = document.getElementById("placeOrderBtn");
  const storeOpen = isStoreCurrentlyOpen();
  if (!storeOpen) {
    placeBtn.disabled = true;
    placeBtn.textContent = "Store Currently Closed";
  } else if (state.fulfillment === "delivery" && outOfRange) {
    placeBtn.disabled = true;
    placeBtn.textContent = "Outside Delivery Radius — Choose Collect";
  } else {
    placeBtn.disabled = false;
    placeBtn.textContent = `Place Order · ${formatRand(total)}`;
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
        ? `Delivery (${order.distanceKm || 0.9} km) to ${order.address}`
        : "Call & Collect at 7527 Silver Ave"
    }`,
    `Name: ${order.name} (${order.phone})`
  ].filter(Boolean);
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}

function renderOrderTracker() {
  const order = getActiveOrder();
  if (!order) return;

  const stageLabel = getStageLabel(order, order.stageIndex);
  const stageDesc = getStageDesc(order, order.stageIndex);

  document.getElementById("modalTitle").textContent = `Order #${order.id}`;
  document.getElementById("trackerHeadline").textContent = order.finalized
    ? `${stageLabel} · Finalized`
    : stageLabel;
  document.getElementById("trackerSubtext").textContent = order.finalized
    ? "Order complete and finalized. Thank you!"
    : stageDesc;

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
        <div><strong style="color: var(--status-closed);">Issue Logged (${escapeHtml(order.issue.type)})</strong></div>
        <div class="muted-note">Reported at ${escapeHtml(order.issue.reportedAt)}: "${escapeHtml(order.issue.detail)}". Auto-finalization paused while the manager assists you.</div>
      `;
    } else if (order.finalized) {
      finBox.innerHTML = `
        <div><strong style="color: var(--status-open);">Order Finalized</strong></div>
        <div class="muted-note">${order.issue && order.issue.resolved ? "Manager resolved your reported issue and finalized the order." : "Confirmed with no open issues."}</div>
      `;
    } else {
      const minsLeft = getRemainingFinalizeMins(order);
      finBox.innerHTML = `
        <div><strong>15-Minute Frictionless Confirmation (${minsLeft}m remaining)</strong></div>
        <div class="muted-note">No PIN needed. If everything is right, your order finalizes automatically in ${minsLeft} min—or tap below.</div>
        <div class="finalization-actions">
          <button class="btn-primary btn-sm" type="button" data-confirm-ok="${order.id}">Confirm All Good</button>
          <button class="btn-secondary btn-sm" type="button" data-toggle-issue="1">Report an Issue</button>
        </div>
        ${
          state.issueFormOpen
            ? `
          <div class="issue-inline-form">
            <select id="issueTypeSelect" aria-label="Issue type">
              <option value="Missing Item">Missing item in bag</option>
              <option value="Wrong Item">Wrong item prepared</option>
              <option value="Not Received">Marked delivered but not received</option>
            </select>
            <input id="issueDetailInput" type="text" placeholder="Short note (e.g. Missing 500ml Coke can)" />
            <button class="btn-primary btn-sm" type="button" data-submit-issue="${order.id}">Send Issue to Manager</button>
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
    <div><strong>Customer:</strong> ${escapeHtml(order.name)} (${escapeHtml(order.phone)})</div>
    <div><strong>Type:</strong> ${
      order.fulfillment === "delivery"
        ? `Delivery (${order.distanceKm || 0.9} km) — ${escapeHtml(order.address)}`
        : "Call & Collect at 7527 Silver Ave"
    }</div>
    ${order.notes ? `<div><strong>Kitchen Note:</strong> ${escapeHtml(order.notes)}</div>` : ""}
    <div><strong>Items:</strong> ${order.items.map((i) => `${i.qty}× ${escapeHtml(i.name)}`).join(", ")}</div>
    <div><strong>Payment:</strong> ${escapeHtml(order.payment)} · <strong class="tabular">${formatRand(order.total)}</strong></div>
  `;

  document.getElementById("whatsappOrderLink").href = buildWhatsAppUrl(order);

  const simBtn = document.getElementById("simulateStepBtn");
  if (order.stageIndex < ORDER_STAGES.length - 1) {
    simBtn.style.display = "inline-flex";
    simBtn.textContent = "Simulate Next Stage";
  } else if (order.stageIndex === 3 && !order.finalized && !(order.issue && !order.issue.resolved)) {
    simBtn.style.display = "inline-flex";
    simBtn.textContent = "Simulate 15m Auto-Finalize";
  } else {
    simBtn.style.display = "none";
  }
}

/* ================= OPERATIONS VIEWS ================= */
function renderKitchenQuickStock() {
  const soldOutItems = Object.values(allItemsMap).filter((i) => i.soldOut);
  document.getElementById("soldOutCountBadge").textContent = String(soldOutItems.length);

  const quickIds = ["k6", "k8", "k15", "d2", "d5", "h1", "h3", "h7", "h8", "h9", "e5", "e6", "r1", "r3"];
  const shownIds = new Set([...soldOutItems.map((i) => i.id), ...quickIds]);

  const listEl = document.getElementById("kitchenQuickStockList");
  listEl.innerHTML = [...shownIds]
    .map((id) => allItemsMap[id])
    .filter(Boolean)
    .map(
      (item) => `
        <button class="quick-stock-chip ${item.soldOut ? "is-out" : ""}" type="button" data-toggle-stock="${item.id}">
          <span>${escapeHtml(item.name)}</span>
          <strong>${item.soldOut ? "Sold Out" : "In Stock"}</strong>
        </button>
      `
    )
    .join("");
}

function renderKitchenView() {
  renderKitchenQuickStock();

  const board = document.getElementById("kitchenBoard");
  const prepTickets = state.orders.filter((o) => o.stageIndex < 2);
  const allKitchenActive = state.orders.filter(
    (o) => o.stageIndex < 2 || (o.fulfillment === "collect" && o.stageIndex === 2)
  );
  document.getElementById("kitchenCountBadge").textContent = `${allKitchenActive.length} Active`;

  // Aggregated Grill & Fryer Prep Batch Strip across Received + Preparing tickets
  const batchStrip = document.getElementById("kitchenBatchStrip");
  const batchCounts = {};
  prepTickets.forEach((o) => {
    o.items.forEach((i) => {
      batchCounts[i.name] = (batchCounts[i.name] || 0) + i.qty;
    });
  });
  const batchEntries = Object.entries(batchCounts).sort((a, b) => b[1] - a[1]);
  if (batchEntries.length === 0) {
    batchStrip.classList.add("hidden");
    batchStrip.innerHTML = "";
  } else {
    batchStrip.classList.remove("hidden");
    batchStrip.innerHTML =
      `<span class="batch-strip-label">Active Prep Batch:</span>` +
      batchEntries
        .map(
          ([name, qty]) =>
            `<span class="batch-chip tabular"><strong>${qty}×</strong> ${escapeHtml(name)}</span>`
        )
        .join("");
  }

  document.querySelectorAll("#kitchenFilterBar [data-kfilter]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.kfilter === state.kitchenFilter);
  });

  const filtered = allKitchenActive.filter((o) => {
    if (state.kitchenFilter === "pending") return o.stageIndex === 0;
    if (state.kitchenFilter === "preparing") return o.stageIndex === 1;
    if (state.kitchenFilter === "pickup") return o.fulfillment === "collect" && o.stageIndex === 2;
    return true;
  });

  if (filtered.length === 0) {
    board.innerHTML = `<div class="empty-state">No tickets in this kitchen queue right now. Place an order in Customer view to test.</div>`;
    return;
  }

  board.innerHTML = filtered
    .map((order) => {
      let nextLabel = "Start Preparing";
      let pillClass = "open";
      if (order.stageIndex === 1) {
        pillClass = "preparing";
        nextLabel = order.fulfillment === "delivery" ? "Ready for Driver" : "Ready for Pickup";
      } else if (order.stageIndex === 2 && order.fulfillment === "collect") {
        pillClass = "neutral";
        nextLabel = "Handed to Customer";
      }

      const cleanPhone = String(order.phone || "").replace(/[^\d+]/g, "");

      return `
        <article class="ticket-card">
          <div class="ticket-top">
            <div>
              <div class="ticket-id tabular">Order #${order.id} · ${escapeHtml(order.createdAt)}</div>
              <div class="ticket-sub">${
                order.fulfillment === "delivery"
                  ? `Delivery · ${escapeHtml(order.zoneLabel || "Platinum")}`
                  : "Call & Collect · Counter Pickup"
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
              ? `<div class="ticket-note"><strong>Kitchen Note:</strong> ${escapeHtml(order.notes)}</div>`
              : ""
          }
          <div class="ticket-meta">
            <span><strong>Customer:</strong> ${escapeHtml(order.name)} (${escapeHtml(order.phone)})</span>
            <span><strong>Payment:</strong> ${escapeHtml(order.payment)} · <strong class="tabular">${formatRand(order.total)}</strong></span>
          </div>
          <div class="ticket-actions">
            ${
              order.fulfillment === "collect" && order.stageIndex === 2
                ? `<a class="btn-secondary" href="tel:${cleanPhone}">Call Customer</a>`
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

  const upcomingInKitchen = state.orders.filter(
    (o) => o.fulfillment === "delivery" && o.stageIndex < 2
  ).length;
  const cashToCollect = queue
    .filter((o) => o.payment === "Cash")
    .reduce((sum, o) => sum + o.total, 0);
  const cardStops = queue.filter((o) => o.payment !== "Cash").length;

  document.getElementById("driverCountBadge").textContent = `${queue.length} Pending`;

  document.getElementById("driverSummaryStrip").innerHTML = `
    <div class="kpi-card">
      <div class="kpi-label">Ready Stops</div>
      <div class="kpi-value tabular">${queue.length}</div>
      <div class="kpi-sub">Sorted closest first</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">In Kitchen</div>
      <div class="kpi-value tabular">${upcomingInKitchen}</div>
      <div class="kpi-sub">Upcoming deliveries</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Cash to Collect</div>
      <div class="kpi-value tabular">${formatRand(cashToCollect)}</div>
      <div class="kpi-sub">Active route float</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Card Machine</div>
      <div class="kpi-value tabular">${cardStops > 0 ? `${cardStops} Stop${cardStops > 1 ? "s" : ""}` : "None"}</div>
      <div class="kpi-sub">${cardStops > 0 ? "Bring speedpoint" : "Cash only run"}</div>
    </div>
  `;

  if (queue.length === 0) {
    board.innerHTML = `<div class="empty-state">No orders waiting for delivery right now.</div>`;
  } else {
    const origin = encodeURIComponent(STORE_CONFIG.address);
    board.innerHTML = queue
      .map((order, idx) => {
        const cleanPhone = String(order.phone || "").replace(/[^\d+]/g, "");
        const waPhone = cleanPhone.startsWith("0") ? `27${cleanPhone.slice(1)}` : cleanPhone;
        const waMsg = encodeURIComponent(
          `Hi ${order.name}, Mma Mophuting's Kitchen driver is on the way with Order #${order.id} (${formatRand(order.total)} - ${order.payment}).`
        );
        const dest = encodeURIComponent(`${order.address}, Springs, Gauteng`);
        const dirUrl = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${dest}`;
        const itemSummary = order.items.map((i) => `${i.qty}× ${escapeHtml(i.name)}`).join(", ");

        return `
          <article class="ticket-card">
            <div class="ticket-top">
              <div>
                <div class="ticket-id tabular">Stop ${idx + 1} · Order #${order.id}</div>
                <div class="ticket-sub tabular">${order.distanceKm || 0.9} km · ${escapeHtml(order.zoneLabel || "Platinum")}</div>
              </div>
              <span class="status-pill preparing">On the Way</span>
            </div>
            <div class="ticket-meta">
              <span><strong>Customer:</strong> ${escapeHtml(order.name)}</span>
              <span><strong>Address:</strong> ${escapeHtml(order.address)}</span>
              <span><strong>Bag Check:</strong> ${itemSummary}</span>
              ${order.notes ? `<span><strong>Note:</strong> ${escapeHtml(order.notes)}</span>` : ""}
            </div>
            <div class="collect-callout tabular">
              <span>Collect on Arrival</span>
              <strong>${formatRand(order.total)} · ${order.payment === "Cash" ? "Cash" : "Bring Card Machine"}</strong>
            </div>
            <div class="ticket-actions">
              <a class="btn-secondary btn-sm" href="${dirUrl}" target="_blank" rel="noopener">
                <i data-lucide="navigation" class="icon"></i> Directions
              </a>
              <a class="btn-secondary btn-sm" href="tel:${cleanPhone}">Call</a>
              <a class="btn-secondary btn-sm" href="https://wa.me/${waPhone}?text=${waMsg}" target="_blank" rel="noopener">WhatsApp</a>
              <button class="btn-primary full-tap" type="button" data-advance="${order.id}">Mark Delivered</button>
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
    recentEl.innerHTML = `<div class="muted-note">No completed deliveries logged yet today.</div>`;
  } else {
    recentEl.innerHTML = deliveredOrders
      .map((o) => {
        let pill = `<span class="status-pill open">Finalized</span>`;
        if (o.issue && !o.issue.resolved) {
          pill = `<span class="status-pill closed">Issue Reported</span>`;
        } else if (!o.finalized) {
          pill = `<span class="status-pill neutral tabular">15m Window (${getRemainingFinalizeMins(o)}m left)</span>`;
        }
        return `
          <div class="recent-row tabular">
            <div>
              <strong>#${o.id}</strong> · ${escapeHtml(o.name)} — ${escapeHtml(o.address)}
            </div>
            <div style="display: flex; align-items: center; gap: 8px;">
              <strong>${formatRand(o.total)}</strong>
              ${pill}
            </div>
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
  const activeCount = state.orders.filter((o) => o.stageIndex < 3).length;
  const openIssuesCount = state.orders.filter((o) => o.issue && !o.issue.resolved).length;
  const windowCount = state.orders.filter(
    (o) => o.stageIndex === 3 && !o.finalized && !(o.issue && !o.issue.resolved)
  ).length;

  document.getElementById("managerCashupSummary").textContent =
    `Cash Bag: ${formatRand(cashRevenue)} · Card Machine: ${formatRand(cardRevenue)} · Total: ${formatRand(totalRevenue)} (${totalOrders} orders)`;

  const cashupLines = [
    `*Mma Mophuting's Kitchen — Daily Cash-Up*`,
    `Total Revenue: ${formatRand(totalRevenue)} (${totalOrders} orders)`,
    `- Cash Collected: ${formatRand(cashRevenue)}`,
    `- Card Machine: ${formatRand(cardRevenue)}`,
    `- Delivery: ${deliveryCount} | Call & Collect: ${collectCount}`,
    `- Open Issues: ${openIssuesCount}`
  ];
  document.getElementById("whatsappCashupLink").href =
    `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(cashupLines.join("\n"))}`;

  document.getElementById("managerKpis").innerHTML = `
    <div class="kpi-card">
      <div class="kpi-label">Today's Revenue</div>
      <div class="kpi-value tabular">${formatRand(totalRevenue)}</div>
      <div class="kpi-sub tabular">${deliveryCount} Delivery · ${collectCount} Collect</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Total Orders</div>
      <div class="kpi-value tabular">${totalOrders}</div>
      <div class="kpi-sub tabular">${windowCount} in 15m auto-finalize window</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Avg Order Value</div>
      <div class="kpi-value tabular">${formatRand(avgOrder)}</div>
      <div class="kpi-sub">Free delivery threshold ${formatRand(state.settings.freeDeliveryThreshold)}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Active &amp; Alerts</div>
      <div class="kpi-value tabular">${activeCount}</div>
      <div class="kpi-sub" style="${openIssuesCount > 0 ? "color: var(--status-closed); font-weight: 700;" : ""}">
        ${openIssuesCount > 0 ? `${openIssuesCount} customer issue${openIssuesCount > 1 ? "s" : ""} to review` : "0 open customer issues"}
      </div>
    </div>
  `;

  // Category Sales Mix (Kota vs Dagwood vs Hot Food vs Extras/Drinks)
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
  const totalItemRev = catList.reduce((s, c) => s + c.revenue, 0) || 1;
  const maxCatRev = Math.max(1, ...catList.map((c) => c.revenue));

  document.getElementById("managerCategoryTrends").innerHTML = catList
    .map((c) => {
      const widthPct = Math.round((c.revenue / maxCatRev) * 100);
      const sharePct = Math.round((c.revenue / totalItemRev) * 100);
      return `
        <div class="bar-row tabular">
          <div class="bar-row-head">
            <strong>${escapeHtml(c.label)}</strong>
            <span>${formatRand(c.revenue)} · ${c.units} sold (${sharePct}%)</span>
          </div>
          <div class="bar-track">
            <div class="bar-fill" style="width: ${widthPct}%;"></div>
          </div>
        </div>
      `;
    })
    .join("");

  // Peak Hours Volume
  const buckets = [
    { label: "Morning (06:00–10:00)", minH: 6, maxH: 10, count: 0, rev: 0 },
    { label: "Midday Peak (10:00–14:00)", minH: 10, maxH: 14, count: 0, rev: 0 },
    { label: "Afternoon (14:00–17:00)", minH: 14, maxH: 17, count: 0, rev: 0 },
    { label: "Evening (17:00–22:00)", minH: 17, maxH: 24, count: 0, rev: 0 }
  ];

  state.orders.forEach((o) => {
    const hour = Number(String(o.createdAt || "12:00").split(":")[0]);
    const bucket =
      buckets.find((b) => hour >= b.minH && hour < b.maxH) || buckets[1];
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
            <strong>${escapeHtml(b.label)}</strong>
            <span>${b.count} order${b.count === 1 ? "" : "s"} · ${formatRand(b.rev)}</span>
          </div>
          <div class="bar-track">
            <div class="bar-fill secondary" style="width: ${widthPct}%;"></div>
          </div>
        </div>
      `;
    })
    .join("");

  // Top Selling Items
  const sortedItems = Object.entries(itemStats)
    .sort((a, b) => b[1].qty - a[1].qty || b[1].revenue - a[1].revenue)
    .slice(0, 6);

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
    : `<div style="color: var(--text-muted); font-size: 0.9rem;">No sales recorded yet.</div>`;

  // Orders by Springs Zone Breakdown
  const zoneCounts = {};
  state.orders.forEach((o) => {
    const zLabel =
      o.fulfillment === "collect"
        ? "Call & Collect (7527 Silver Ave)"
        : o.zoneLabel || "Platinum / Silver Ave (Local)";
    if (!zoneCounts[zLabel]) zoneCounts[zLabel] = { count: 0, revenue: 0 };
    zoneCounts[zLabel].count += 1;
    zoneCounts[zLabel].revenue += o.total;
  });
  const sortedZones = Object.entries(zoneCounts).sort(
    (a, b) => b[1].count - a[1].count || b[1].revenue - a[1].revenue
  );
  document.getElementById("managerZoneBreakdown").innerHTML = sortedZones.length
    ? sortedZones
        .map(
          ([zName, zInfo]) => `
            <div class="top-item-row tabular">
              <span>${escapeHtml(zName)}</span>
              <strong>${zInfo.count} order${zInfo.count === 1 ? "" : "s"} · ${formatRand(zInfo.revenue)}</strong>
            </div>
          `
        )
        .join("")
    : `<div style="color: var(--text-muted); font-size: 0.9rem;">No orders logged yet.</div>`;

  // Order Log Filter & Table
  document.querySelectorAll("#managerOrderFilters [data-mfilter]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.mfilter === state.managerOrderFilter);
  });

  const filteredOrders = state.orders
    .slice()
    .reverse()
    .filter((o) => {
      const hasIssue = Boolean(o.issue && !o.issue.resolved);
      if (state.managerOrderFilter === "active") return o.stageIndex < 3;
      if (state.managerOrderFilter === "window") return o.stageIndex === 3 && !o.finalized && !hasIssue;
      if (state.managerOrderFilter === "issues") return hasIssue;
      if (state.managerOrderFilter === "finalized") return Boolean(o.finalized);
      return true;
    });

  const logBody = document.getElementById("managerOrderLog");
  if (filteredOrders.length === 0) {
    logBody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-muted); padding: 18px;">No orders match this filter.</td></tr>`;
    return;
  }

  logBody.innerHTML = filteredOrders
    .map((o) => {
      const hasOpenIssue = Boolean(o.issue && !o.issue.resolved);
      let statusHtml = "";
      let actionHtml = `<span class="muted-note">—</span>`;

      if (hasOpenIssue) {
        statusHtml = `<span class="status-pill closed">Issue: ${escapeHtml(o.issue.type)}</span>`;
        actionHtml = `<button class="btn-primary btn-sm" type="button" data-resolve-issue="${o.id}">Resolve &amp; Finalize</button>`;
      } else if (o.stageIndex === 3 && o.finalized) {
        statusHtml = `<span class="status-pill open">Finalized</span>`;
      } else if (o.stageIndex === 3 && !o.finalized) {
        statusHtml = `<span class="status-pill neutral">15m Window (${getRemainingFinalizeMins(o)}m)</span>`;
        actionHtml = `<button class="btn-secondary btn-sm" type="button" data-finalize-now="${o.id}">Finalize Now</button>`;
      } else {
        statusHtml = `<span class="status-pill preparing">${escapeHtml(getStageLabel(o, o.stageIndex))}</span>`;
        actionHtml = `<button class="btn-secondary btn-sm" type="button" data-advance="${o.id}">Advance</button>`;
      }

      const typeLabel =
        o.fulfillment === "delivery"
          ? `Delivery (${o.distanceKm || 0.9} km)`
          : "Call & Collect";

      return `
        <tr>
          <td><strong>#${o.id}</strong><div class="muted-note">${escapeHtml(o.createdAt)}</div></td>
          <td>
            ${escapeHtml(o.name)}
            ${hasOpenIssue ? `<span class="issue-note-cell">"${escapeHtml(o.issue.detail)}"</span>` : ""}
          </td>
          <td>${escapeHtml(typeLabel)}</td>
          <td>${escapeHtml(o.payment)}</td>
          <td><strong>${formatRand(o.total)}</strong></td>
          <td>${statusHtml}</td>
          <td>${actionHtml}</td>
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
    `<option value="all" ${state.cmsCategory === "all" ? "selected" : ""}>All Categories</option>`,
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
    listEl.innerHTML = `<div class="muted-note">No menu items match this filter.</div>`;
    return;
  }

  listEl.innerHTML = rows
    .map(
      ({ cat, item }) => `
        <div class="cms-item-row tabular">
          <div class="cms-item-left">
            <img class="mini-thumb" src="${escapeHtml(item.img || cat.defaultImg || FALLBACK_IMG_DATA)}" alt="${escapeHtml(item.name)}" width="44" height="44" loading="lazy" decoding="async" data-fallback-img="1" />
            <div class="cms-item-main">
              <strong>${escapeHtml(item.name)}</strong>
              <span class="muted-note"> · ${escapeHtml(cat.shortTitle || cat.title)}</span>
              <div class="muted-note">${escapeHtml(item.desc)}</div>
            </div>
          </div>
          <div class="cms-item-controls">
            <label class="cms-price-wrap" aria-label="Price for ${escapeHtml(item.name)}">
              <span>R</span>
              <input class="cms-price-input tabular" type="number" min="1" step="1" value="${item.price}" data-price-input="${item.id}" />
            </label>
            <button class="btn-secondary btn-sm" type="button" data-save-price="${item.id}">Update Price</button>
            <button class="${item.soldOut ? "btn-primary" : "btn-secondary"} btn-sm" type="button" data-toggle-stock="${item.id}">
              ${item.soldOut ? "Sold Out (Restore)" : "In Stock"}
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
  updateNetworkStatusBar();
  updateStoreStatus();
  updateRoleBadges();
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
    } else {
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
  recordMutation();
  saveMenuCategories();
  renderAllViews();
  showToast(`${item.name} marked ${item.soldOut ? "Sold Out" : "In Stock"}`);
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
    recordMutation();
    saveOrders();
    renderAllViews();
    const lbl = getStageLabel(order, order.stageIndex);
    showToast(
      order.stageIndex === 3
        ? `Order #${order.id} ${lbl} · 15m auto-finalization started`
        : `Order #${order.id} moved to ${lbl}`
    );
  } else if (order.stageIndex === 3 && !order.finalized) {
    order.finalized = true;
    recordMutation();
    saveOrders();
    renderAllViews();
    showToast(`Order #${order.id} finalized`);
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
  recordMutation();
  saveOrders();
  renderAllViews();
  showToast(
    hadIssue
      ? `Order #${order.id} issue resolved and finalized`
      : `Order #${order.id} finalized`
  );
}

function renderLookupModal() {
  const listEl = document.getElementById("lookupQuickList");
  const recent = state.orders.slice().reverse().slice(0, 6);
  listEl.innerHTML = recent
    .map((o) => {
      let badgeText = getStageLabel(o, o.stageIndex);
      let badgeCls = "preparing";
      if (o.issue && !o.issue.resolved) {
        badgeText = "Issue Open";
        badgeCls = "closed";
      } else if (o.stageIndex === 3 && o.finalized) {
        badgeText = "Finalized";
        badgeCls = "open";
      } else if (o.stageIndex === 3 && !o.finalized) {
        badgeText = `15m Window (${getRemainingFinalizeMins(o)}m)`;
        badgeCls = "neutral";
      }
      return `
        <button class="lookup-row tabular" type="button" data-select-order="${o.id}">
          <div>
            <strong>Order #${o.id}</strong> · ${escapeHtml(o.name)}
            <div class="muted-note">${o.fulfillment === "delivery" ? escapeHtml(o.address) : "Call & Collect"} · ${formatRand(o.total)}</div>
          </div>
          <span class="status-pill ${badgeCls}">${escapeHtml(badgeText)}</span>
        </button>
      `;
    })
    .join("");
}

function openLookupModal() {
  document.getElementById("checkoutView").classList.add("hidden");
  document.getElementById("trackerView").classList.add("hidden");
  document.getElementById("lookupView").classList.remove("hidden");
  document.getElementById("lookupErrorText").classList.add("hidden");
  document.getElementById("lookupQueryInput").value = "";
  document.getElementById("modalTitle").textContent = "Track Existing Order";
  renderLookupModal();
  document.getElementById("checkoutModal").classList.remove("hidden");
}

function openCheckoutModal() {
  document.getElementById("checkoutView").classList.remove("hidden");
  document.getElementById("trackerView").classList.add("hidden");
  document.getElementById("lookupView").classList.add("hidden");
  document.getElementById("modalTitle").textContent = "Your Order";
  renderCheckoutModal();
  document.getElementById("checkoutModal").classList.remove("hidden");
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function openTrackerModal() {
  if (!getActiveOrder()) return;
  state.issueFormOpen = false;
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
document.addEventListener("click", (e) => {
  const roleBtn = e.target.closest("[data-role]");
  if (roleBtn) {
    switchRole(roleBtn.dataset.role);
    return;
  }

  const qtyBtn = e.target.closest("[data-action]");
  if (qtyBtn) {
    changeQuantity(qtyBtn.dataset.id, qtyBtn.dataset.action === "inc" ? 1 : -1);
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
      recordMutation();
      saveMenuCategories();
      renderAllViews();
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
    recordMutation();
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
        type: typeEl ? typeEl.value : "Order Issue",
        detail: (detailEl && detailEl.value.trim()) || "Customer requested assistance",
        reportedAt: nowTimeString(),
        resolved: false
      };
      state.issueFormOpen = false;
      recordMutation();
      saveOrders();
      renderAllViews();
    }
    return;
  }

  const finalizeBtn = e.target.closest("[data-finalize-now]");
  if (finalizeBtn) {
    finalizeOrderNow(finalizeBtn.dataset.finalizeNow);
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

document.getElementById("openLookupModalBtn").addEventListener("click", openLookupModal);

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
  const header = ["OrderID", "Time", "Customer", "Phone", "Fulfillment", "Zone", "Payment", "TotalRand", "Status"];
  const rows = state.orders.map((o) => {
    const status =
      o.issue && !o.issue.resolved
        ? `Issue: ${o.issue.type}`
        : o.finalized
        ? "Finalized"
        : getStageLabel(o, o.stageIndex);
    return [
      o.id,
      o.createdAt,
      o.name,
      o.phone,
      o.fulfillment,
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
  link.download = `mma-mophuting-cashup-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast("Daily cash-up CSV exported");
});

document.getElementById("toggleOfflineBtn").addEventListener("click", () => {
  const queuedBefore = state.offlineQueuedCount;
  state.simulatedOffline = !state.simulatedOffline;
  if (!isOfflineMode()) {
    state.offlineQueuedCount = 0;
  }
  renderAllViews();
  showToast(
    isOfflineMode()
      ? "Offline Mode active — orders & actions queue locally"
      : queuedBefore > 0
      ? `Back online — synced ${queuedBefore} queued action${queuedBefore === 1 ? "" : "s"}`
      : "Back online — Low-Data Sync Ready"
  );
});

window.addEventListener("online", () => {
  if (!state.simulatedOffline) {
    state.offlineQueuedCount = 0;
  }
  renderAllViews();
});

window.addEventListener("offline", () => {
  renderAllViews();
});

document.getElementById("kitchenQuickStockBtn").addEventListener("click", () => {
  document.getElementById("kitchenStockDrawer").classList.toggle("hidden");
});

document.getElementById("closeKitchenStockBtn").addEventListener("click", () => {
  document.getElementById("kitchenStockDrawer").classList.add("hidden");
});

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
  recordMutation();
  saveMenuCategories();
  document.getElementById("addMenuItemForm").reset();
  renderAllViews();
});

document.getElementById("deliveryRulesForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const freeThresh = Math.max(0, Math.round(Number(document.getElementById("ruleFreeThreshold").value) || 0));
  const localFee = Math.max(0, Math.round(Number(document.getElementById("ruleLocalFee").value) || 0));
  const extFee = Math.max(0, Math.round(Number(document.getElementById("ruleExtendedFee").value) || 0));
  const extThresh = Math.max(0, Math.round(Number(document.getElementById("ruleExtendedThreshold").value) || 0));

  state.settings.freeDeliveryThreshold = freeThresh;
  state.settings.deliveryFee = localFee;
  state.settings.extendedDeliveryFee = extFee;
  state.settings.extendedFreeThreshold = extThresh;

  recordMutation();
  saveSettings();
  renderAllViews();

  const feedback = document.getElementById("rulesSavedFeedback");
  feedback.classList.remove("hidden");
  setTimeout(() => {
    feedback.classList.add("hidden");
  }, 2500);
});

document.getElementById("deliveryZoneSelect").addEventListener("change", (e) => {
  state.selectedZoneId = e.target.value;
  renderCheckoutModal();
  if (window.lucide) window.lucide.createIcons();
});

document.getElementById("customerAddress").addEventListener("input", (e) => {
  const matched = detectZoneFromAddress(e.target.value);
  if (matched && matched.id !== state.selectedZoneId) {
    state.selectedZoneId = matched.id;
  }
  const { subtotal } = getCartTotals();
  if (state.fulfillment === "delivery") {
    document.getElementById("deliveryZoneSelect").value = state.selectedZoneId;
    renderDistanceCalcBox(subtotal);
    const { deliveryFee, outOfRange, zone, total } = getCartTotals();
    document.getElementById("deliveryLabel").textContent = `Delivery (${zone.distanceKm} km)`;
    document.getElementById("deliveryText").textContent = outOfRange
      ? "Collect Only"
      : deliveryFee === 0
      ? "Free"
      : formatRand(deliveryFee);
    document.getElementById("grandTotalText").textContent = formatRand(total);

    const placeBtn = document.getElementById("placeOrderBtn");
    if (!isStoreCurrentlyOpen()) {
      placeBtn.disabled = true;
      placeBtn.textContent = "Store Currently Closed";
    } else if (outOfRange) {
      placeBtn.disabled = true;
      placeBtn.textContent = "Outside Delivery Radius — Choose Collect";
    } else {
      placeBtn.disabled = false;
      placeBtn.textContent = `Place Order · ${formatRand(total)}`;
    }
    if (window.lucide) window.lucide.createIcons();
  }
});

document.getElementById("openCheckoutBtn").addEventListener("click", openCheckoutModal);
document.getElementById("reopenTrackerBtn").addEventListener("click", openTrackerModal);
document.getElementById("closeModalBtn").addEventListener("click", closeModal);

document.getElementById("checkoutModal").addEventListener("click", (e) => {
  if (e.target.id === "checkoutModal") closeModal();
});

document.getElementById("modeDelivery").addEventListener("click", () => {
  state.fulfillment = "delivery";
  document.getElementById("modeDelivery").classList.add("active");
  document.getElementById("modeCollect").classList.remove("active");
  renderCheckoutModal();
  if (window.lucide) window.lucide.createIcons();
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
    zoneLabel: state.fulfillment === "delivery" ? zone.label : "Call & Collect",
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
  recordMutation();
  saveOrders();
  saveActiveOrderId();
  document.getElementById("orderForm").reset();

  openTrackerModal();
  renderAllViews();
  showToast(`Order #${newOrder.id} sent to Kitchen`);
});

document.getElementById("simulateStepBtn").addEventListener("click", () => {
  if (state.activeOrderId) {
    advanceOrderStage(state.activeOrderId);
  }
});

document.getElementById("newOrderBtn").addEventListener("click", () => {
  state.activeOrderId = null;
  saveActiveOrderId();
  updateActiveOrderBanner();
  closeModal();
});

document.getElementById("resetDemoBtn").addEventListener("click", () => {
  state.orders = buildSeedOrders();
  state.categories = cloneDefaultCategories();
  state.settings = getDefaultSettings();
  state.activeOrderId = null;
  state.cart = {};
  state.offlineQueuedCount = 0;
  state.simulatedOffline = false;
  rebuildItemsMap();
  saveOrders();
  saveActiveOrderId();
  saveMenuCategories();
  saveSettings();
  renderCategories();
  renderAllViews();
  showToast("Demo data restored to default Springs seed");
});

// Background 15-minute natural auto-finalization check
setInterval(() => {
  if (checkAutoFinalizations()) {
    renderAllViews();
  }
}, 30000);

// Init
updateStoreStatus();
renderCategories();
renderAllViews();
