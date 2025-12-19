// Main JavaScript for TechGear e-commerce website

// Cart management functions
function addToCart(productId, quantity = 1) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // Check if product already exists in cart
  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    const product = getProductById(productId);
    if (product) {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: quantity,
      });
    }
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  showToast("Product added to cart!");

  // If we're on the cart page, refresh cart items
  if (window.location.pathname.includes("cart.html")) {
    loadCartItems();
  }
}

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  const cartCountElements = document.querySelectorAll("#cart-count");
  cartCountElements.forEach((element) => {
    element.textContent = totalItems;
  });
}

function showToast(message) {
  // Create toast element
  const toast = document.createElement("div");
  toast.className = "toast-alert";
  toast.innerHTML = `
        <div class="toast-content">
            <i class="bi bi-check-circle-fill me-2"></i>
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

// Home page functions
function loadFeaturedProducts() {
  const featuredProducts = getFeaturedProducts();
  const container = document.getElementById("featured-products");

  if (!container) return;

  container.innerHTML = "";

  featuredProducts.forEach((product) => {
    const productCard = createProductCard(product);
    container.appendChild(productCard);
  });
}

// Products page functions
function loadProducts() {
  const urlParams = new URLSearchParams(window.location.search);
  const category = urlParams.get("category") || "all";

  let filteredProducts = getProductsByCategory(category);

  // Update page title and count
  const productsCount = document.getElementById("products-count");
  if (productsCount) {
    const categoryName =
      category === "all" ? "All Products" : categoryNames[category];
    productsCount.textContent = `${filteredProducts.length} ${categoryName}`;
  }

  // Load categories for filter
  loadCategories();

  // Load products
  renderProducts(filteredProducts);

  // Set active category in dropdown
  setActiveCategory(category);
}

function loadCategories() {
  const categories = getCategories();
  const container = document.getElementById("category-list");

  if (!container) return;

  // Clear existing items (keep "All Categories")
  const allCategoriesItem = container.querySelector(
    '[data-category="all"]'
  ).parentElement;
  container.innerHTML = "";
  container.appendChild(allCategoriesItem);

  // Add category separator
  const divider = document.createElement("li");
  divider.innerHTML = '<hr class="dropdown-divider">';
  container.appendChild(divider);

  // Add categories
  categories.forEach((category) => {
    const li = document.createElement("li");
    li.innerHTML = `
            <a class="dropdown-item" href="#" data-category="${category}">
                ${categoryNames[category]}
            </a>
        `;
    container.appendChild(li);
  });

  // Add event listeners to category filter
  document.querySelectorAll("#category-list .dropdown-item").forEach((item) => {
    item.addEventListener("click", function (e) {
      e.preventDefault();
      const category = this.getAttribute("data-category");
      filterProductsByCategory(category);
    });
  });

  // Add event listeners to price sort
  document
    .querySelectorAll("#priceSort + .dropdown-menu .dropdown-item")
    .forEach((item) => {
      item.addEventListener("click", function (e) {
        e.preventDefault();
        const sortType = this.getAttribute("data-sort");
        sortProducts(sortType);
      });
    });
}

function filterProductsByCategory(category) {
  const filteredProducts = getProductsByCategory(category);
  renderProducts(filteredProducts);

  // Update UI
  const dropdownButton = document.getElementById("categoryFilter");
  const categoryName =
    category === "all" ? "All Categories" : categoryNames[category];
  dropdownButton.textContent = categoryName;

  // Update products count
  const productsCount = document.getElementById("products-count");
  if (productsCount) {
    productsCount.textContent = `${filteredProducts.length} ${categoryName}`;
  }

  // Update URL without reloading page
  const url = new URL(window.location);
  if (category === "all") {
    url.searchParams.delete("category");
  } else {
    url.searchParams.set("category", category);
  }
  window.history.pushState({}, "", url);
}

function sortProducts(sortType) {
  let products = getProductsByCategory(
    new URLSearchParams(window.location.search).get("category") || "all"
  );

  switch (sortType) {
    case "low-high":
      products.sort((a, b) => a.price - b.price);
      break;
    case "high-low":
      products.sort((a, b) => b.price - a.price);
      break;
    default:
      // Default sort (by ID)
      products.sort((a, b) => a.id - b.id);
  }

  renderProducts(products);

  // Update dropdown button text
  const sortButton = document.getElementById("priceSort");
  switch (sortType) {
    case "low-high":
      sortButton.textContent = "Price: Low to High";
      break;
    case "high-low":
      sortButton.textContent = "Price: High to Low";
      break;
    default:
      sortButton.textContent = "Sort by Price";
  }
}

function renderProducts(products) {
  const container = document.getElementById("products-container");
  const noProducts = document.getElementById("no-products");

  if (!container) return;

  container.innerHTML = "";

  if (products.length === 0) {
    if (noProducts) noProducts.style.display = "block";
    return;
  }

  if (noProducts) noProducts.style.display = "none";

  products.forEach((product) => {
    const productCard = createProductCard(product);
    container.appendChild(productCard);
  });
}

function setActiveCategory(category) {
  const dropdownButton = document.getElementById("categoryFilter");
  if (dropdownButton) {
    const categoryName =
      category === "all" ? "All Categories" : categoryNames[category];
    dropdownButton.textContent = categoryName;
  }
}

// Product detail page functions
function loadProductDetails() {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get("id");

  if (!productId) {
    // Redirect to products page if no ID is provided
    window.location.href = "products.html";
    return;
  }

  const product = getProductById(productId);
  const container = document.getElementById("product-detail-container");

  if (!product || !container) {
    container.innerHTML = `
            <div class="col-12 text-center py-5">
                <h4 class="text-muted">Product not found</h4>
                <a href="products.html" class="btn btn-primary mt-3">Browse Products</a>
            </div>
        `;
    return;
  }

  // Render product details
  container.innerHTML = `
        <div class="col-lg-6">
            <div class="product-image-container mb-4">
                <img src="${product.image}" alt="${
    product.name
  }" class="img-fluid rounded shadow">
            </div>
        </div>
        <div class="col-lg-6">
            <div class="product-info">
                <nav aria-label="breadcrumb">
                    <ol class="breadcrumb">
                        <li class="breadcrumb-item"><a href="index.html">Home</a></li>
                        <li class="breadcrumb-item"><a href="products.html">Products</a></li>
                        <li class="breadcrumb-item"><a href="products.html?category=${
                          product.category
                        }">${categoryNames[product.category]}</a></li>
                        <li class="breadcrumb-item active" aria-current="page">${
                          product.name
                        }</li>
                    </ol>
                </nav>
                <h1 class="product-title mb-3">${product.name}</h1>
                <div class="product-price mb-4">
                    <span class="h2 text-primary">$${product.price.toFixed(
                      2
                    )}</span>
                </div>
                <div class="product-description mb-4">
                    <h5>Description</h5>
                    <p class="text-muted">${product.description}</p>
                </div>
                <div class="product-actions mb-4">
                    <div class="row align-items-center">
                        <div class="col-auto">
                            <label for="quantity" class="form-label">Quantity</label>
                        </div>
                        <div class="col-auto">
                            <div class="input-group" style="width: 140px;">
                                <button class="btn btn-outline-secondary" type="button" id="decrease-qty">-</button>
                                <input type="number" class="form-control text-center" id="quantity" value="1" min="1" max="10">
                                <button class="btn btn-outline-secondary" type="button" id="increase-qty">+</button>
                            </div>
                        </div>
                        <div class="col">
                            <button class="btn btn-primary btn-lg w-100" id="add-to-cart-btn" data-product-id="${
                              product.id
                            }">
                                <i class="bi bi-cart-plus me-2"></i>Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
                <div class="product-features">
                    <h5>Features</h5>
                    <ul class="text-muted">
                        <li>Premium quality materials</li>
                        <li>Compatible with all major systems</li>
                        <li>1-year manufacturer warranty</li>
                        <li>Free shipping on orders over $50</li>
                    </ul>
                </div>
            </div>
        </div>
    `;

  // Add event listeners for quantity buttons
  document
    .getElementById("decrease-qty")
    .addEventListener("click", function () {
      const input = document.getElementById("quantity");
      let value = parseInt(input.value);
      if (value > 1) {
        input.value = value - 1;
      }
    });

  document
    .getElementById("increase-qty")
    .addEventListener("click", function () {
      const input = document.getElementById("quantity");
      let value = parseInt(input.value);
      if (value < 10) {
        input.value = value + 1;
      }
    });

  // Add event listener for add to cart button
  document
    .getElementById("add-to-cart-btn")
    .addEventListener("click", function () {
      const productId = this.getAttribute("data-product-id");
      const quantity = parseInt(document.getElementById("quantity").value);
      addToCart(parseInt(productId), quantity);
    });

  // Load related products
  loadRelatedProducts(product.category, product.id);
}

function loadRelatedProducts(category, currentProductId) {
  const relatedProducts = getRelatedProducts(category, currentProductId);
  const container = document.getElementById("related-products");

  if (!container || relatedProducts.length === 0) return;

  container.innerHTML = "";

  relatedProducts.forEach((product) => {
    const productCard = createProductCard(product);
    container.appendChild(productCard);
  });
}

// Helper function to create product card HTML
function createProductCard(product) {
  const div = document.createElement("div");
  div.className = "col-sm-12 col-md-6 col-lg-4 col-xl-3";

  div.innerHTML = `
        <div class="card product-card h-100 border-0 shadow-sm">
            <div class="product-image-container">
                <img src="${product.image}" class="card-img-top" alt="${
    product.name
  }">
                <div class="product-overlay">
                    <a href="product.html?id=${
                      product.id
                    }" class="btn btn-outline-light btn-sm">View Details</a>
                </div>
            </div>
            <div class="card-body d-flex flex-column">
                <div class="product-category mb-2">
                    <span class="badge bg-light text-dark">${
                      categoryNames[product.category]
                    }</span>
                </div>
                <h5 class="card-title">${product.name}</h5>
                <p class="card-text text-muted small flex-grow-1">${product.description.substring(
                  0,
                  80
                )}...</p>
                <div class="d-flex justify-content-between align-items-center mt-auto">
                    <span class="h5 text-primary mb-0">$${product.price.toFixed(
                      2
                    )}</span>
                    <button class="btn btn-primary add-to-cart" data-product-id="${
                      product.id
                    }">
                        <i class="bi bi-cart-plus"></i> Add
                    </button>
                </div>
            </div>
        </div>
    `;

  // Add event listener to the add to cart button
  const addToCartBtn = div.querySelector(".add-to-cart");
  addToCartBtn.addEventListener("click", function () {
    const productId = this.getAttribute("data-product-id");
    addToCart(parseInt(productId));
  });

  return div;
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", function () {
  // Add event listener to all add to cart buttons (for dynamically loaded content)
  document.addEventListener("click", function (e) {
    if (e.target.closest(".add-to-cart")) {
      const button = e.target.closest(".add-to-cart");
      const productId = button.getAttribute("data-product-id");
      addToCart(parseInt(productId));
    }
  });

  // Update cart count on all pages
  updateCartCount();
});
