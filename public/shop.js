"use strict";

(() => {
  const form = document.querySelector("#product-form");
  if (!form) return;

  const sizeError = document.querySelector("#size-error");
  const bagCount = document.querySelector("#bag-count");
  const bagStatus = document.querySelector("#bag-status");
  const bagItems = document.querySelector("#bag-items");
  const clearBag = document.querySelector("#clear-bag");
  const addConfirmation = document.querySelector("#add-confirmation");
  const sizes = ["S", "M", "L", "XL"];
  const bag = [];

  const renderBag = () => {
    bagCount.textContent = String(bag.length);
    clearBag.disabled = bag.length === 0;
    // Hidden while empty instead of faded, so it is never shown hard to read.
    clearBag.hidden = bag.length === 0;
    bagItems.replaceChildren();
    sizes.forEach((size) => {
      const quantity = bag.filter((item) => item === size).length;
      if (!quantity) return;
      const item = document.createElement("li");
      item.textContent = `White T-shirt · Size ${size} · Quantity ${quantity}`;
      bagItems.append(item);
    });
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const selected = form.querySelector('input[name="size"]:checked');
    if (!selected || !sizes.includes(selected.value)) {
      sizeError.hidden = false;
      form.querySelectorAll('input[name="size"]').forEach((input) => {
        input.setAttribute("aria-invalid", "true");
      });
      form.querySelector('input[name="size"]').focus();
      return;
    }

    sizeError.hidden = true;
    bag.push(selected.value);
    renderBag();
    const itemWord = bag.length === 1 ? "item" : "items";
    bagStatus.textContent = `Added a white T-shirt in size ${selected.value}. Your demo bag has ${bag.length} ${itemWord}.`;
    if (addConfirmation) {
      const bagLink = document.createElement("a");
      bagLink.href = "#demo-bag";
      bagLink.textContent = `View bag (${bag.length})`;
      addConfirmation.replaceChildren(
        `Added: size ${selected.value} · `,
        bagLink,
      );
      addConfirmation.hidden = false;
    }
  });

  form.addEventListener("change", () => {
    sizeError.hidden = true;
    form.querySelectorAll('input[name="size"]').forEach((input) => {
      input.removeAttribute("aria-invalid");
    });
  });

  clearBag.addEventListener("click", () => {
    bag.length = 0;
    renderBag();
    if (addConfirmation) addConfirmation.hidden = true;
    bagStatus.textContent =
      "Your demo bag is empty. Choose a size to try it again.";
    form.querySelector('input[name="size"]:checked')?.focus();
  });
})();

// Ethical consistency + reciprocity: the visitor may choose an occasion
// (voluntary), receives a free styling idea, and the next step follows
// from that choice. No product claims; nothing is preselected.
(() => {
  const picker = document.querySelector(".occasion-picker");
  if (!picker) return;
  const tipText = document.querySelector("#occasion-tip-text");
  const next = document.querySelector("#occasion-next");
  const ideas = {
    campus: {
      name: "campus",
      tip: "Campus: wear it on its own with relaxed jeans or trousers, or under an open overshirt. Clean sneakers keep it simple.",
    },
    "night-out": {
      name: "a night out",
      tip: "Night out: layer it under a bomber or denim jacket. Darker bottoms sharpen the contrast with the white.",
    },
    party: {
      name: "the party",
      tip: "Party: let one piece do the talking, like a chain, a statement jacket or bold sneakers. The plain tee keeps the look balanced.",
    },
  };
  picker.addEventListener("change", (event) => {
    const idea = ideas[event.target.value];
    if (!idea) return;
    tipText.textContent = idea.tip;
    next.textContent = `Ready for ${idea.name}? Choose your size below.`;
    next.hidden = false;
  });
})();
