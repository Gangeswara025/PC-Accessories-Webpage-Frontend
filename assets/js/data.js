// Product data for TechGear e-commerce website
const products = [
  {
    id: 1,
    name: "Mechanical Gaming Keyboard",
    category: "keyboard",
    price: 89.99,
    image:
      "https://images.unsplash.com/photo-1541140532154-b024d705b90a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    description:
      "RGB mechanical gaming keyboard with customizable keys and tactile feedback for an immersive gaming experience.",
    featured: true,
  },
  {
    id: 2,
    name: "Wireless Ergonomic Mouse",
    category: "mouse",
    price: 49.99,
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    description:
      "Comfortable wireless mouse with ergonomic design, perfect for long working hours and gaming sessions.",
    featured: true,
  },
  {
    id: 3,
    name: "Noise-Cancelling Headphones",
    category: "headphone",
    price: 129.99,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    description:
      "Premium over-ear headphones with active noise cancellation and crystal clear audio quality.",
    featured: true,
  },
  {
    id: 4,
    name: "27-inch 4K Monitor",
    category: "monitor",
    price: 299.99,
    image:
      "https://images.unsplash.com/photo-1593305841991-05c297ba4575?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    description:
      "Ultra HD monitor with vibrant colors and wide viewing angles, perfect for work and entertainment.",
    featured: true,
  },
  {
    id: 5,
    name: "Compact 60% Keyboard",
    category: "keyboard",
    price: 69.99,
    image:
      "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    description:
      "Space-saving mechanical keyboard with premium keycaps and customizable RGB lighting.",
    featured: false,
  },
  {
    id: 6,
    name: "Gaming Mouse with RGB",
    category: "mouse",
    price: 59.99,
    image:
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    description:
      "High-precision gaming mouse with customizable RGB lighting and programmable buttons.",
    featured: false,
  },
  {
    id: 7,
    name: "Wireless Earbuds",
    category: "headphone",
    price: 79.99,
    image:
      "https://images.unsplash.com/photo-1590658165737-15a047b8b5e7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    description:
      "True wireless earbuds with noise isolation and long battery life for all-day comfort.",
    featured: false,
  },
  {
    id: 8,
    name: "UltraWide Curved Monitor",
    category: "monitor",
    price: 449.99,
    image:
      "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    description:
      "Immersive curved ultrawide monitor with high refresh rate for gaming and productivity.",
    featured: false,
  },
  {
    id: 9,
    name: "Webcam with Microphone",
    category: "webcam",
    price: 59.99,
    image:
      "https://images.unsplash.com/photo-1589256469067-ea99122bbdc4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    description:
      "HD webcam with built-in microphone and automatic light correction for crystal clear video calls.",
    featured: false,
  },
  {
    id: 10,
    name: "1TB NVMe SSD",
    category: "ssd",
    price: 89.99,
    image:
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    description:
      "High-speed solid state drive with blazing fast read/write speeds for faster boot and load times.",
    featured: false,
  },
  {
    id: 11,
    name: "Adjustable Laptop Stand",
    category: "laptopstand",
    price: 39.99,
    image:
      "https://images.unsplash.com/photo-1586950012036-b957f2c7cbf3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    description:
      "Ergonomic aluminum laptop stand with adjustable height for improved posture and cooling.",
    featured: false,
  },
  {
    id: 12,
    name: "Gaming Headset with Mic",
    category: "headphone",
    price: 99.99,
    image:
      "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80",
    description:
      "Surround sound gaming headset with noise-cancelling microphone and comfortable ear cups.",
    featured: false,
  },
];

// Category names for display
const categoryNames = {
  keyboard: "Keyboards",
  mouse: "Mice",
  headphone: "Headphones",
  monitor: "Monitors",
  webcam: "Webcams",
  ssd: "SSDs",
  laptopstand: "Laptop Stands",
};

// Get categories for filter
function getCategories() {
  const categories = [...new Set(products.map((product) => product.category))];
  return categories;
}

// Get featured products
function getFeaturedProducts() {
  return products.filter((product) => product.featured);
}

// Get product by ID
function getProductById(id) {
  return products.find((product) => product.id === parseInt(id));
}

// Get products by category
function getProductsByCategory(category) {
  if (category === "all") return products;
  return products.filter((product) => product.category === category);
}

// Get related products (same category, excluding current product)
function getRelatedProducts(category, currentProductId) {
  return products
    .filter(
      (product) =>
        product.category === category && product.id !== currentProductId
    )
    .slice(0, 4);
}
