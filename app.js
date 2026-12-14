const state = {
  cart: {}, // { itemId: quantity }
  fulfillment: "delivery", // "delivery" | "collect"
  activeOrder: null
};

const ORDER_STAGES = [
  { key: "received", label: "Received", desc: "Order logged and waiting for the kitchen." },
  { key: "preparing", label: "Preparing", desc: "Kitchen is making your food fresh." },
  { key: "out", label: "On the Way", desc: "Driver has picked up your order." },
  { key: "delivered", label: "Delivered", desc: "Order completed. Enjoy your meal." }
];

const allItemsMap = {};
MENU_CATEGORIES.forEach((cat) => {
  cat.items.forEach((item) => {
    allItemsMap[item.id] = item;
  });
});

function formatRand(amount) {
  return `R${amount}`;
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
  container.innerHTML = MENU_CATEGORIES.map((cat) => {
    const itemsHtml = cat.items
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

function renderOrderTracker() {
  const order = state.activeOrder;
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

  const simBtn = document.getElementById("simulateStepBtn");
  simBtn.style.display = order.stageIndex >= ORDER_STAGES.length - 1 ? "none" : "inline-flex";
}

function changeQuantity(id, delta) {
  const next = (state.cart[id] || 0) + delta;
  if (next <= 0) {
    delete state.cart[id];
  } else {
    state.cart[id] = next;
  }
  renderMenu();
  updateCartBar();
  if (!document.getElementById("checkoutModal").classList.contains("hidden")) {
    renderCheckoutModal();
  }
}

function openCheckoutModal() {
  document.getElementById("checkoutView").classList.remove("hidden");
  document.getElementById("trackerView").classList.add("hidden");
  document.getElementById("modalTitle").textContent = "Your Order";
  renderCheckoutModal();
  document.getElementById("checkoutModal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("checkoutModal").classList.add("hidden");
}

// Event Delegation for Add / +/- buttons
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action]");
  if (!btn) return;
  const { action, id } = btn.dataset;
  changeQuantity(id, action === "inc" ? 1 : -1);
});

document.getElementById("openCheckoutBtn").addEventListener("click", openCheckoutModal);
document.getElementById("closeModalBtn").addEventListener("click", closeModal);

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
  state.activeOrder = {
    id: Math.floor(1000 + Math.random() * 9000),
    name: document.getElementById("customerName").value.trim(),
    phone: document.getElementById("customerPhone").value.trim(),
    address: document.getElementById("customerAddress").value.trim(),
    payment: document.getElementById("paymentMethod").value,
    fulfillment: state.fulfillment,
    total,
    stageIndex: 0
  };

  document.getElementById("checkoutView").classList.add("hidden");
  document.getElementById("trackerView").classList.remove("hidden");
  renderOrderTracker();
});

document.getElementById("simulateStepBtn").addEventListener("click", () => {
  if (!state.activeOrder) return;
  if (state.activeOrder.stageIndex < ORDER_STAGES.length - 1) {
    state.activeOrder.stageIndex += 1;
    renderOrderTracker();
  }
});

document.getElementById("newOrderBtn").addEventListener("click", () => {
  state.cart = {};
  state.activeOrder = null;
  document.getElementById("orderForm").reset();
  renderMenu();
  updateCartBar();
  closeModal();
});

// Init
updateStoreStatus();
renderCategories();
renderMenu();
updateCartBar();
lucide.createIcons();