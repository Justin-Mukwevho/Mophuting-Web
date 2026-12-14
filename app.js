const STORAGE_KEY = "mophuting_orders_v2";

const ORDER_STAGES = [
  { key: "received", label: "Received", desc: "Order logged and waiting for the kitchen." },
  { key: "preparing", label: "Preparing", desc: "Kitchen is making your food fresh." },
  { key: "out", label: "On the Way", desc: "Driver has picked up your order." },
  { key: "delivered", label: "Delivered", desc: "Order completed. Enjoy your meal." }
];

const SEED_ORDERS = [
  {
    id: 1041,
    name: "Lerato M.",
    phone: "072 441 8820",
    address: "42 Platinum Rd (near tuckshop)",
    payment: "Cash",
    fulfillment: "delivery",
    items: [
      { id: "k6", name: "Kota 6", qty: 1, price: 48 },
      { id: "d2", name: "Dagwood 2", qty: 1, price: 50 }
    ],
    total: 98,
    stageIndex: 1,
    createdAt: "12:14"
  },
  {
    id: 1042,
    name: "Kabelo S.",
    phone: "081 309 1142",
    address: "18 Silver Ave, Platinum",
    payment: "Card Machine",
    fulfillment: "delivery",
    items: [
      { id: "h7", name: "Pap, Steak, 2 Salads and Gravy", qty: 1, price: 80 },
      { id: "r1", name: "Assorted Can 500ml", qty: 1, price: 15 }
    ],
    total: 95,
    stageIndex: 2,
    createdAt: "12:28"
  }
];

const state = {
  role: "customer",
  cart: {},
  fulfillment: "delivery",
  searchQuery: "",
  orders: loadOrders(),
  activeOrderId: null
};

const allItemsMap = {};
MENU_CATEGORIES.forEach((cat) => {
  cat.items.forEach((item) => {
    allItemsMap[item.id] = item;
  });
});

function loadOrders() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    // Fallback to seed data if storage is unavailable
  }
  return JSON.parse(JSON.stringify(SEED_ORDERS));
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

function getActiveOrder() {
  return state.orders.find((o) => o.id === state.activeOrderId) || null;
}

function updateStoreStatus() {
  const now = new Date();
  const dayConfig = STORE_CONFIG.hours[now.getDay()];
  const [openH, openM] = dayConfig.open.split(":").map(Number);
  const [closeH, closeM] = dayConfig.close.split(":").map(Number);
  const currentMins = now.getHours() * 60 + now.getMinutes();
  const isOpen = currentMins >= openH * 60 + openM && currentMins < closeH * 60 + closeM;

  const pill = document.getElementById("storeStatus");
  pill.textContent = isOpen ? "Open Now" : "Closed";
  pill.className = `status-pill ${isOpen ? "open" : "closed"}`;

  const todayHours = document.getElementById("todayHours");
  todayHours.innerHTML = `<i data-lucide="clock" class="icon"></i> Today (${dayConfig.label}): ${dayConfig.open} – ${dayConfig.close}`;
}

function renderCategories() {
  const tabsEl = document.getElementById("categoryTabs");
  tabsEl.innerHTML = MENU_CATEGORIES.map(
    (cat, idx) => `<a href="#${cat.id}" class="cat-tab ${idx === 0 ? "active" : ""}" data-cat="${cat.id}">${cat.title}</a>`
  ).join("");

  tabsEl.querySelectorAll(".cat-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      tabsEl.querySelectorAll(".cat-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
    });
  });
}

function renderMenu() {
  const container = document.getElementById("menuContainer");
  const q = state.searchQuery.trim().toLowerCase();

  const sectionsHtml = MENU_CATEGORIES.map((cat) => {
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
        const actionHtml =
          qty === 0
            ? `<button class="btn-add" type="button" data-action="inc" data-id="${item.id}">+ Add</button>`
            : `<div class="qty-control">
                 <button class="qty-btn" type="button" data-action="dec" data-id="${item.id}" aria-label="Decrease">−</button>
                 <span class="qty-count tabular">${qty}</span>
                 <button class="qty-btn" type="button" data-action="inc" data-id="${item.id}" aria-label="Increase">+</button>
               </div>`;

        return `
          <article class="menu-card">
            <div class="item-info">
              <div class="item-top">
                <span class="item-num tabular">${item.num}</span>
                <h3 class="item-name">${item.name}</h3>
              </div>
              <p class="item-desc">${item.desc}</p>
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
          <h2 class="section-title">${cat.title}</h2>
          <p class="section-subtitle">${cat.subtitle}</p>
        </div>
        <div class="menu-list">${itemsHtml}</div>
      </section>
    `;
  }).join("");

  container.innerHTML =
    sectionsHtml || `<div class="empty-state">No menu items match "${state.searchQuery}".</div>`;
}

function getCartTotals() {
  let count = 0;
  let subtotal = 0;
  for (const [id, qty] of Object.entries(state.cart)) {
    if (qty > 0 && allItemsMap[id]) {
      count += qty;
      subtotal += allItemsMap[id].price * qty;
    }
  }
  const deliveryFee =
    state.fulfillment === "collect" || subtotal === 0
      ? 0
      : subtotal >= STORE_CONFIG.freeDeliveryThreshold
      ? 0
      : STORE_CONFIG.deliveryFee;

  return { count, subtotal, deliveryFee, total: subtotal + deliveryFee };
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

  const remaining = STORE_CONFIG.freeDeliveryThreshold - subtotal;
  document.getElementById("cartBarHint").textContent =
    remaining > 0
      ? `Add ${formatRand(remaining)} more for free delivery`
      : "Free delivery unlocked around Platinum";
}

function updateActiveOrderBanner() {
  const banner = document.getElementById("activeOrderBanner");
  const order = getActiveOrder();
  if (!order) {
    banner.classList.add("hidden");
    return;
  }
  const stage = ORDER_STAGES[order.stageIndex];
  document.getElementById("activeOrderText").textContent = `Order #${order.id} · ${stage.label}`;
  banner.classList.remove("hidden");
}

function renderCheckoutModal() {
  const { count, subtotal, deliveryFee, total } = getCartTotals();
  const listEl = document.getElementById("cartItemsList");

  if (count === 0) {
    closeModal();
    return;
  }

  listEl.innerHTML = Object.entries(state.cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => {
      const item = allItemsMap[id];
      return `
        <div class="cart-row">
          <div>
            <strong>${item.name}</strong>
            <div style="font-size: 0.8rem; color: var(--text-muted);" class="tabular">${formatRand(item.price)} each</div>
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
    state.fulfillment === "collect" ? "Collection" : "Delivery Fee";
  document.getElementById("deliveryText").textContent =
    deliveryFee === 0 ? "Free" : formatRand(deliveryFee);
  document.getElementById("grandTotalText").textContent = formatRand(total);

  const addressField = document.getElementById("addressField");
  const addressInput = document.getElementById("customerAddress");
  if (state.fulfillment === "collect") {
    addressField.style.display = "none";
    addressInput.required = false;
  } else {
    addressField.style.display = "block";
    addressInput.required = true;
  }
}

function buildWhatsAppUrl(order) {
  const lines = [
    `Hi Mma Mophuting's Kitchen, Order #${order.id}:`,
    ...order.items.map((i) => `- ${i.qty}x ${i.name} (R${i.price * i.qty})`),
    `Total: R${order.total} (${order.payment})`,
    `Type: ${order.fulfillment === "delivery" ? `Delivery to ${order.address}` : "Call & Collect"}`,
    `Name: ${order.name} (${order.phone})`
  ];
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}

function renderOrderTracker() {
  const order = getActiveOrder();
  if (!order) return;

  const currentStage = ORDER_STAGES[order.stageIndex];
  document.getElementById("modalTitle").textContent = `Order #${order.id}`;
  document.getElementById("trackerHeadline").textContent = currentStage.label;
  document.getElementById("trackerSubtext").textContent = currentStage.desc;

  document.getElementById("orderStepper").innerHTML = ORDER_STAGES.map((stage, idx) => {
    const cls = idx < order.stageIndex ? "done" : idx === order.stageIndex ? "active" : "";
    return `
      <div class="step ${cls}">
        <div class="step-bar"></div>
        <span class="step-label">${stage.label}</span>
      </div>
    `;
  }).join("");

  document.getElementById("trackerMeta").innerHTML = `
    <div><strong>Customer:</strong> ${order.name} (${order.phone})</div>
    <div><strong>Type:</strong> ${order.fulfillment === "delivery" ? `Delivery — ${order.address}` : "Call & Collect"}</div>
    <div><strong>Payment:</strong> ${order.payment} · <strong class="tabular">${formatRand(order.total)}</strong></div>
  `;

  document.getElementById("whatsappOrderLink").href = buildWhatsAppUrl(order);

  const simBtn = document.getElementById("simulateStepBtn");
  simBtn.style.display = order.stageIndex >= ORDER_STAGES.length - 1 ? "none" : "inline-flex";
}

/* ================= OPERATIONS VIEWS ================= */
function renderKitchenView() {
  const board = document.getElementById("kitchenBoard");
  const active = state.orders.filter((o) => o.stageIndex < 2);
  document.getElementById("kitchenCountBadge").textContent = `${active.length} Active`;

  if (active.length === 0) {
    board.innerHTML = `<div class="empty-state">No open kitchen tickets. Place an order in Customer view to test.</div>`;
    return;
  }

  board.innerHTML = active
    .map((order) => {
      const isPreparing = order.stageIndex === 1;
      const nextLabel = isPreparing
        ? order.fulfillment === "delivery"
          ? "Ready for Driver"
          : "Ready for Collection"
        : "Start Preparing";

      return `
        <article class="ticket-card">
          <div class="ticket-top">
            <span class="ticket-id tabular">Order #${order.id} · ${order.createdAt}</span>
            <span class="status-pill ${isPreparing ? "preparing" : "open"}">
              ${ORDER_STAGES[order.stageIndex].label}
            </span>
          </div>
          <ul class="ticket-items">
            ${order.items.map((i) => `<li><strong>${i.qty}×</strong> ${i.name}</li>`).join("")}
          </ul>
          <div class="ticket-meta">
            <span><strong>Customer:</strong> ${order.name}</span>
            <span><strong>Fulfillment:</strong> ${order.fulfillment === "delivery" ? "Delivery" : "Call & Collect"}</span>
          </div>
          <div class="ticket-actions">
            <button class="btn-primary" type="button" data-advance="${order.id}">${nextLabel}</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderDriverView() {
  const board = document.getElementById("driverBoard");
  const queue = state.orders.filter((o) => o.fulfillment === "delivery" && o.stageIndex === 2);
  document.getElementById("driverCountBadge").textContent = `${queue.length} Pending`;

  if (queue.length === 0) {
    board.innerHTML = `<div class="empty-state">No orders waiting for delivery right now.</div>`;
    return;
  }

  board.innerHTML = queue
    .map((order) => {
      const cleanPhone = order.phone.replace(/\s+/g, "");
      return `
        <article class="ticket-card">
          <div class="ticket-top">
            <span class="ticket-id tabular">Order #${order.id}</span>
            <span class="status-pill preparing">On the Way</span>
          </div>
          <div class="ticket-meta">
            <span><strong>Customer:</strong> ${order.name}</span>
            <span><strong>Address:</strong> ${order.address}</span>
            <span><strong>Collect:</strong> <strong class="tabular">${formatRand(order.total)}</strong> (${order.payment})</span>
          </div>
          <div class="ticket-actions">
            <a class="btn-secondary" href="tel:${cleanPhone}">Call Customer</a>
            <button class="btn-primary" type="button" data-advance="${order.id}">Mark Delivered</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderManagerView() {
  const totalRevenue = state.orders.reduce((sum, o) => sum + o.total, 0);
  const totalOrders = state.orders.length;
  const avgOrder = totalOrders ? Math.round(totalRevenue / totalOrders) : 0;
  const activeCount = state.orders.filter((o) => o.stageIndex < 3).length;

  document.getElementById("managerKpis").innerHTML = `
    <div class="kpi-card">
      <div class="kpi-label">Today's Revenue</div>
      <div class="kpi-value tabular">${formatRand(totalRevenue)}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Total Orders</div>
      <div class="kpi-value tabular">${totalOrders}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Avg Order Value</div>
      <div class="kpi-value tabular">${formatRand(avgOrder)}</div>
    </div>
    <div class="kpi-card">
      <div class="kpi-label">Active Orders</div>
      <div class="kpi-value tabular">${activeCount}</div>
    </div>
  `;

  const itemCounts = {};
  state.orders.forEach((o) => {
    o.items.forEach((i) => {
      itemCounts[i.name] = (itemCounts[i.name] || 0) + i.qty;
    });
  });

  const sortedItems = Object.entries(itemCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  document.getElementById("managerTopItems").innerHTML = sortedItems.length
    ? sortedItems
        .map(
          ([name, count]) => `
            <div class="top-item-row">
              <span>${name}</span>
              <strong class="tabular">${count} sold</strong>
            </div>
          `
        )
        .join("")
    : `<div style="color: var(--text-muted); font-size: 0.9rem;">No sales recorded yet.</div>`;

  document.getElementById("managerOrderLog").innerHTML = state.orders
    .slice()
    .reverse()
    .map(
      (o) => `
        <tr>
          <td><strong>#${o.id}</strong></td>
          <td>${o.name}</td>
          <td>${o.fulfillment === "delivery" ? "Delivery" : "Collect"}</td>
          <td>${formatRand(o.total)}</td>
          <td><span class="status-pill ${o.stageIndex === 3 ? "open" : "preparing"}">${ORDER_STAGES[o.stageIndex].label}</span></td>
        </tr>
      `
    )
    .join("");
}

function renderAllViews() {
  renderMenu();
  updateCartBar();
  updateActiveOrderBanner();
  renderKitchenView();
  renderDriverView();
  renderManagerView();
  if (!document.getElementById("checkoutModal").classList.contains("hidden")) {
    if (!document.getElementById("trackerView").classList.contains("hidden")) {
      renderOrderTracker();
    } else {
      renderCheckoutModal();
    }
  }
  lucide.createIcons();
}

function switchRole(role) {
  state.role = role;
  document.querySelectorAll(".role-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.role === role);
  });
  document.querySelectorAll(".role-view").forEach((view) => {
    view.classList.toggle("hidden", view.id !== `view-${role}`);
  });
  renderAllViews();
}

function changeQuantity(id, delta) {
  const next = (state.cart[id] || 0) + delta;
  if (next <= 0) {
    delete state.cart[id];
  } else {
    state.cart[id] = next;
  }
  renderAllViews();
}

function advanceOrderStage(orderId) {
  const order = state.orders.find((o) => o.id === Number(orderId));
  if (!order) return;
  if (order.stageIndex < ORDER_STAGES.length - 1) {
    order.stageIndex += 1;
    // Skip "On the Way" step for Call & Collect orders
    if (order.fulfillment === "collect" && order.stageIndex === 2) {
      order.stageIndex = 3;
    }
    saveOrders();
    renderAllViews();
  }
}

function openCheckoutModal() {
  document.getElementById("checkoutView").classList.remove("hidden");
  document.getElementById("trackerView").classList.add("hidden");
  document.getElementById("modalTitle").textContent = "Your Order";
  renderCheckoutModal();
  document.getElementById("checkoutModal").classList.remove("hidden");
}

function openTrackerModal() {
  if (!getActiveOrder()) return;
  document.getElementById("checkoutView").classList.add("hidden");
  document.getElementById("trackerView").classList.remove("hidden");
  renderOrderTracker();
  document.getElementById("checkoutModal").classList.remove("hidden");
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
});

document.getElementById("menuSearch").addEventListener("input", (e) => {
  state.searchQuery = e.target.value;
  renderMenu();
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
});

document.getElementById("modeCollect").addEventListener("click", () => {
  state.fulfillment = "collect";
  document.getElementById("modeCollect").classList.add("active");
  document.getElementById("modeDelivery").classList.remove("active");
  renderCheckoutModal();
});

document.getElementById("orderForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const { total } = getCartTotals();
  const now = new Date();
  const timeStr = now.toTimeString().slice(0, 5);

  const items = Object.entries(state.cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => ({
      id,
      name: allItemsMap[id].name,
      qty,
      price: allItemsMap[id].price
    }));

  const newOrder = {
    id: Math.floor(1050 + Math.random() * 8900),
    name: document.getElementById("customerName").value.trim(),
    phone: document.getElementById("customerPhone").value.trim(),
    address: document.getElementById("customerAddress").value.trim(),
    payment: document.getElementById("paymentMethod").value,
    fulfillment: state.fulfillment,
    items,
    total,
    stageIndex: 0,
    createdAt: timeStr
  };

  state.orders.push(newOrder);
  state.activeOrderId = newOrder.id;
  state.cart = {};
  saveOrders();
  document.getElementById("orderForm").reset();

  renderAllViews();
  openTrackerModal();
});

document.getElementById("simulateStepBtn").addEventListener("click", () => {
  if (state.activeOrderId) {
    advanceOrderStage(state.activeOrderId);
  }
});

document.getElementById("newOrderBtn").addEventListener("click", () => {
  state.activeOrderId = null;
  updateActiveOrderBanner();
  closeModal();
});

document.getElementById("resetDemoBtn").addEventListener("click", () => {
  state.orders = JSON.parse(JSON.stringify(SEED_ORDERS));
  state.activeOrderId = null;
  saveOrders();
  renderAllViews();
});

// Init
updateStoreStatus();
renderCategories();
renderAllViews();