"use strict";

// The Forever Tee demo shop. Shared by Version A (index.html, occasion first)
// and Version B (b.html, size first). Only the page markup order differs.
(() => {
  const form = document.querySelector("#product-form");
  if (!form) return;

  // Shared product data for both versions.
  const product = {
    name: "White T-shirt",
    price: 28,
    sizes: ["S", "M", "L", "XL"],
    maxQuantity: 10,
  };
  const ideas = {
    campus: {
      label: "Campus",
      name: "campus",
      tip: "wear it on its own with relaxed jeans or trousers, or under an open overshirt. Clean sneakers keep it simple.",
    },
    "night-out": {
      label: "Night out",
      name: "a night out",
      tip: "layer it under a bomber or denim jacket. Darker bottoms sharpen the contrast with the white.",
    },
    party: {
      label: "Party",
      name: "the party",
      tip: "let one piece do the talking, like a chain, a statement jacket or bold sneakers. The plain tee keeps the look balanced.",
    },
  };
  const storageKey = "forever-tee-orders";
  const version = document.body.dataset.version || "A";
  const sizeFirst = document.body.dataset.flow === "size-first";

  const $ = (selector) => document.querySelector(selector);
  const sizeError = $("#size-error");
  const quantityInput = $("#quantity");
  const quantityError = $("#quantity-error");
  const bagCount = $("#bag-count");
  const bagStatus = $("#bag-status");
  const bagItems = $("#bag-items");
  const bagTotal = $("#bag-total");
  const clearBag = $("#clear-bag");
  const addConfirmation = $("#add-confirmation");
  const checkout = $("#checkout");
  const checkoutForm = $("#checkout-form");
  const checkoutError = $("#checkout-error");
  const orderConfirmation = $("#order-confirmation");
  const orderList = $("#order-list");
  const orderEmpty = $("#order-empty");
  const clearHistory = $("#clear-history");
  const tipText = $("#occasion-tip-text");
  const tipNext = $("#occasion-next");

  // The bag: size -> quantity. It resets on reload; placed orders do not.
  const bag = new Map();
  const money = (amount) => `$${amount}`;
  const bagQuantity = () => [...bag.values()].reduce((sum, n) => sum + n, 0);
  const bagTotalAmount = () => bagQuantity() * product.price;
  const selectedSize = () =>
    form.querySelector('input[name="size"]:checked')?.value;
  const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

  // Orders are saved in this browser only. Storage can be unavailable, so
  // every read and write is guarded.
  const readOrders = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  };
  const writeOrders = (orders) => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(orders));
      return true;
    } catch {
      return false;
    }
  };

  const makeReference = () => {
    const now = new Date();
    const date = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, "0"),
      String(now.getDate()).padStart(2, "0"),
    ].join("");
    const random = new Uint16Array(1);
    crypto.getRandomValues(random);
    return `FT-${date}-${String(random[0] % 10000).padStart(4, "0")}`;
  };

  const describeItems = (items) =>
    items.map((item) => `${item.size} × ${item.quantity}`).join(", ");

  const renderBag = () => {
    const quantity = bagQuantity();
    bagCount.textContent = String(quantity);
    clearBag.disabled = quantity === 0;
    // Hidden while empty instead of faded, so it is never shown hard to read.
    clearBag.hidden = quantity === 0;
    bagItems.replaceChildren();
    product.sizes.forEach((size) => {
      const count = bag.get(size);
      if (!count) return;
      const item = document.createElement("li");
      item.textContent = `${product.name} · Size ${size} · Quantity ${count}`;
      bagItems.append(item);
    });
    bagTotal.textContent = `Total: ${money(bagTotalAmount())}`;
    bagTotal.hidden = quantity === 0;
    checkout.hidden = quantity === 0;
  };

  const renderOrders = () => {
    const orders = readOrders();
    orderList.replaceChildren();
    orders
      .slice()
      .reverse()
      .forEach((order) => {
        const item = document.createElement("li");
        const reference = document.createElement("strong");
        reference.textContent = order.reference;
        item.append(
          reference,
          ` · Total ${money(order.total)} · ${describeItems(order.items)} · Version ${order.version}`,
        );
        orderList.append(item);
      });
    orderEmpty.hidden = orders.length > 0;
    clearHistory.hidden = orders.length === 0;
  };

  const updateTip = () => {
    if (!tipText) return;
    const occasion = document.querySelector(
      'input[name="occasion"]:checked',
    )?.value;
    const idea = ideas[occasion];
    if (!idea) return;
    if (sizeFirst) {
      const size = selectedSize();
      tipText.textContent = size
        ? `Size ${size}, for ${idea.name}: ${idea.tip}`
        : `For ${idea.name}: ${idea.tip}`;
      tipNext.textContent = size
        ? "Add it to your bag."
        : "Choose your size above first.";
    } else {
      tipText.textContent = `${idea.label}: ${capitalize(idea.tip)}`;
      tipNext.textContent = `Ready for ${idea.name}? Choose your size below.`;
    }
    tipNext.hidden = false;
  };

  const showSizeError = (show) => {
    sizeError.hidden = !show;
    form.querySelectorAll('input[name="size"]').forEach((input) => {
      if (show) input.setAttribute("aria-invalid", "true");
      else input.removeAttribute("aria-invalid");
    });
  };

  const readQuantity = () => {
    const raw = quantityInput.value.trim();
    if (!/^\d+$/.test(raw)) return null;
    const quantity = Number(raw);
    return quantity >= 1 && quantity <= product.maxQuantity ? quantity : null;
  };

  // − / + buttons (IMPROVE-001, issue #13): clearer than number-box arrows.
  const stepButtons = [...form.querySelectorAll(".stepper-button")];
  const updateSteppers = () => {
    const current = readQuantity();
    stepButtons.forEach((button) => {
      const step = Number(button.dataset.step);
      button.disabled =
        current !== null &&
        ((step < 0 && current <= 1) ||
          (step > 0 && current >= product.maxQuantity));
    });
  };
  stepButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const typed = Number.parseInt(quantityInput.value, 10);
      const current = Number.isNaN(typed) ? 1 : typed;
      const next = Math.min(
        product.maxQuantity,
        Math.max(1, current + Number(button.dataset.step)),
      );
      quantityInput.value = String(next);
      showQuantityError(false);
      updateSteppers();
      if (button.disabled) quantityInput.focus();
    });
  });

  const showQuantityError = (show) => {
    quantityError.hidden = !show;
    if (show) quantityInput.setAttribute("aria-invalid", "true");
    else quantityInput.removeAttribute("aria-invalid");
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const size = selectedSize();
    const sizeOk = Boolean(size) && product.sizes.includes(size);
    const quantity = readQuantity();
    showSizeError(!sizeOk);
    showQuantityError(quantity === null);
    if (!sizeOk) {
      form.querySelector('input[name="size"]').focus();
      return;
    }
    if (quantity === null) {
      quantityInput.focus();
      return;
    }

    bag.set(size, (bag.get(size) || 0) + quantity);
    renderBag();
    const total = bagQuantity();
    const itemWord = total === 1 ? "item" : "items";
    const shirtWord = quantity === 1 ? "white T-shirt" : "white T-shirts";
    bagStatus.textContent = `Added ${quantity} ${shirtWord} in size ${size}. Your demo bag has ${total} ${itemWord}, total ${money(bagTotalAmount())}.`;
    const bagLink = document.createElement("a");
    bagLink.href = "#demo-bag";
    bagLink.textContent = `View bag (${total})`;
    addConfirmation.replaceChildren(
      `Added: size ${size}${quantity > 1 ? ` × ${quantity}` : ""} · `,
      bagLink,
    );
    addConfirmation.hidden = false;
    orderConfirmation.hidden = true;
  });

  form.addEventListener("change", (event) => {
    if (event.target.name === "size") {
      showSizeError(false);
      updateTip();
    }
    if (event.target.name === "occasion") updateTip();
  });

  quantityInput.addEventListener("input", () => {
    if (readQuantity() !== null) showQuantityError(false);
    updateSteppers();
  });

  // In Version A the occasion picker sits outside the product form.
  document
    .querySelector(".occasion-picker")
    ?.addEventListener("change", (event) => {
      if (!form.contains(event.target)) updateTip();
    });

  clearBag.addEventListener("click", () => {
    bag.clear();
    renderBag();
    addConfirmation.hidden = true;
    bagStatus.textContent =
      "Your demo bag is empty. Choose a size to try it again.";
    form.querySelector('input[name="size"]:checked')?.focus();
  });

  checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = checkoutForm.elements["demo-name"];
    const email = checkoutForm.elements["demo-email"];
    const problems = [];
    name.removeAttribute("aria-invalid");
    email.removeAttribute("aria-invalid");
    if (!name.value.trim()) {
      problems.push("Enter a made-up name.");
      name.setAttribute("aria-invalid", "true");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      problems.push("Enter an email in the form name@example.com.");
      email.setAttribute("aria-invalid", "true");
    }
    if (bagQuantity() === 0) problems.push("Add a shirt to your bag first.");
    if (problems.length) {
      checkoutError.textContent = problems.join(" ");
      checkoutError.hidden = false;
      checkoutForm.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }
    checkoutError.hidden = true;

    // Only the reference, items, total and version are saved. The name and
    // email are checked for format and then discarded.
    const order = {
      reference: makeReference(),
      items: product.sizes
        .filter((size) => bag.get(size))
        .map((size) => ({ size, quantity: bag.get(size) })),
      total: bagTotalAmount(),
      version,
      placed: new Date().toISOString(),
    };
    const saved = writeOrders([...readOrders(), order]);
    checkoutForm.reset();
    bag.clear();
    renderBag();
    renderOrders();
    addConfirmation.hidden = true;
    orderConfirmation.textContent = saved
      ? `Demo order ${order.reference} placed · Total ${money(order.total)}. It is saved in your order history below.`
      : `Demo order ${order.reference} placed · Total ${money(order.total)}. This browser would not save it, so it will not appear after reloading.`;
    orderConfirmation.hidden = false;
    bagStatus.textContent = "Your demo bag is empty. Your order was placed.";
    orderConfirmation.focus();
  });

  clearHistory.addEventListener("click", () => {
    try {
      localStorage.removeItem(storageKey);
    } catch {
      // Nothing to clear if storage is unavailable.
    }
    renderOrders();
    orderConfirmation.hidden = true;
  });

  renderBag();
  renderOrders();
  updateSteppers();
})();
