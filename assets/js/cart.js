// Cart JavaScript for TechGear e-commerce website

// Load cart items and display them
function loadCartItems() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const container = document.getElementById("cart-items-container");
  const emptyCart = document.getElementById("empty-cart");
  const checkoutBtn = document.getElementById("checkout-btn");

  if (!container) return;

  if (cart.length === 0) {
    if (emptyCart) emptyCart.style.display = "block";
    if (checkoutBtn) checkoutBtn.style.display = "none";
    container.innerHTML = "";
    updateOrderSummary(cart);
    return;
  }

  if (emptyCart) emptyCart.style.display = "none";
  if (checkoutBtn) checkoutBtn.style.display = "block";

  container.innerHTML = "";

  cart.forEach((item) => {
    const cartItem = createCartItemElement(item);
    container.appendChild(cartItem);
  });

  updateOrderSummary(cart);
}

// Load checkout items
function loadCheckoutItems() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const container = document.getElementById("checkout-items");

  if (!container) return;

  container.innerHTML = "";

  if (cart.length === 0) {
    container.innerHTML = '<p class="text-muted">Your cart is empty</p>';
    updateCheckoutSummary([]);
    return;
  }

  cart.forEach((item) => {
    const checkoutItem = createCheckoutItemElement(item);
    container.appendChild(checkoutItem);
  });

  updateCheckoutSummary(cart);
}

// Create cart item HTML element
function createCartItemElement(item) {
  const div = document.createElement("div");
  div.className = "cart-item mb-4 pb-4 border-bottom";
  div.innerHTML = `
        <div class="row align-items-center">
            <div class="col-md-3 col-4">
                <img src="${item.image}" alt="${
    item.name
  }" class="img-fluid rounded">
            </div>
            <div class="col-md-5 col-8">
                <h5 class="mb-1">${item.name}</h5>
                <p class="text-muted mb-0">$${item.price.toFixed(2)} each</p>
            </div>
            <div class="col-md-2 col-6 mt-3 mt-md-0">
                <div class="input-group">
                    <button class="btn btn-outline-secondary decrease-qty" type="button" data-product-id="${
                      item.id
                    }">-</button>
                    <input type="text" class="form-control text-center quantity-input" value="${
                      item.quantity
                    }" data-product-id="${item.id}" readonly>
                    <button class="btn btn-outline-secondary increase-qty" type="button" data-product-id="${
                      item.id
                    }">+</button>
                </div>
            </div>
            <div class="col-md-2 col-6 mt-3 mt-md-0 text-end">
                <span class="h5 mb-0">$${(item.price * item.quantity).toFixed(
                  2
                )}</span>
            </div>
            <div class="col-12 mt-3 mt-md-0 text-end">
                <button class="btn btn-link text-danger remove-item" data-product-id="${
                  item.id
                }">
                    <i class="bi bi-trash"></i> Remove
                </button>
            </div>
        </div>
    `;

  // Add event listeners
  const decreaseBtn = div.querySelector(".decrease-qty");
  const increaseBtn = div.querySelector(".increase-qty");
  const removeBtn = div.querySelector(".remove-item");

  decreaseBtn.addEventListener("click", function () {
    updateCartItemQuantity(item.id, -1);
  });

  increaseBtn.addEventListener("click", function () {
    updateCartItemQuantity(item.id, 1);
  });

  removeBtn.addEventListener("click", function () {
    removeCartItem(item.id);
  });

  return div;
}

// Create checkout item HTML element
function createCheckoutItemElement(item) {
  const div = document.createElement("div");
  div.className = "mb-3";
  div.innerHTML = `
        <div class="d-flex justify-content-between">
            <div>
                <h6 class="mb-1">${item.name}</h6>
                <small class="text-muted">Qty: ${item.quantity}</small>
            </div>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `;
  return div;
}

// Update cart item quantity
function updateCartItemQuantity(productId, change) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const itemIndex = cart.findIndex((item) => item.id === productId);

  if (itemIndex === -1) return;

  cart[itemIndex].quantity += change;

  // Remove item if quantity becomes 0 or less
  if (cart[itemIndex].quantity <= 0) {
    cart.splice(itemIndex, 1);
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  // Reload cart items
  loadCartItems();
  updateCartCount();
}

// Remove item from cart
function removeCartItem(productId) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart = cart.filter((item) => item.id !== productId);

  localStorage.setItem("cart", JSON.stringify(cart));

  // Reload cart items
  loadCartItems();
  updateCartCount();

  showToast("Item removed from cart");
}

// Update order summary in cart page
function updateOrderSummary(cart) {
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const shipping = subtotal > 50 ? 0 : 5; // Free shipping over $50
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + shipping + tax;

  // Update DOM elements if they exist
  const subtotalEl = document.getElementById("cart-subtotal");
  const shippingEl = document.getElementById("cart-shipping");
  const taxEl = document.getElementById("cart-tax");
  const totalEl = document.getElementById("cart-total");

  if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  if (shippingEl)
    shippingEl.textContent =
      shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`;
  if (taxEl) taxEl.textContent = `$${tax.toFixed(2)}`;
  if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
}

// Update checkout summary
function updateCheckoutSummary(cart) {
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const shipping = subtotal > 50 ? 0 : 5; // Free shipping over $50
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + shipping + tax;

  // Update DOM elements if they exist
  const subtotalEl = document.getElementById("checkout-subtotal");
  const shippingEl = document.getElementById("checkout-shipping");
  const taxEl = document.getElementById("checkout-tax");
  const totalEl = document.getElementById("checkout-total");

  if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  if (shippingEl)
    shippingEl.textContent =
      shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`;
  if (taxEl) taxEl.textContent = `$${tax.toFixed(2)}`;
  if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
}

// Update cart count (reusable function)
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  const cartCountElements = document.querySelectorAll("#cart-count");
  cartCountElements.forEach((element) => {
    element.textContent = totalItems;
  });
}

// Show toast notification
function showToast(message) {
  // Create toast element
  const toast = document.createElement("div");
  toast.className = "toast-alert";
  toast.innerHTML = `
        <div class="toast-content">
            <i class="bi bi-info-circle-fill me-2"></i>
            <span>${message}</span>
        </div>
    `;

  // Add to page
  document.body.appendChild(toast);

  // Show toast
  setTimeout(() => {
    toast.classList.add("show");
  }, 10);

  // Remove after 3 seconds
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => {
      document.body.removeChild(toast);
    }, 300);
  }, 3000);
}
