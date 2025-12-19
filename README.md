# TechGear - Computer Accessories E-commerce Website

A fully responsive frontend e-commerce website for computer accessories built with HTML5, CSS3, Bootstrap 5, and Vanilla JavaScript.

## Features

- **Modern & Responsive Design**: Works seamlessly on mobile, tablet, and desktop devices
- **Product Catalog**: Browse products by category with filtering options
- **Product Details**: Detailed product view with quantity selector
- **Shopping Cart**: Add, remove, and update quantities of products
- **Checkout Page**: Complete checkout flow (UI only, no backend)
- **LocalStorage**: Cart data persists using browser's localStorage

## Pages

1. **Home Page** (`index.html`) - Hero section, category cards, featured products
2. **Products Page** (`products.html`) - Product grid with category filtering
3. **Product Detail Page** (`product.html`) - Detailed product view
4. **Cart Page** (`cart.html`) - Shopping cart management
5. **Checkout Page** (`checkout.html`) - Checkout form and order summary

## Tech Stack

- **HTML5** - Semantic markup
- **CSS3** - Custom styles with CSS variables
- **Bootstrap 5.3** - Responsive grid system and components
- **Vanilla JavaScript** - No frameworks or libraries
- **LocalStorage** - Client-side cart data persistence

## Project Structure

computer-accessories-ecommerce/
│
├── index.html # Home page
├── products.html # Products listing page
├── product.html # Product detail page
├── cart.html # Shopping cart page
├── checkout.html # Checkout page
│
├── assets/
│ ├── css/
│ │ └── style.css # Custom styles
│ │
│ ├── js/
│ │ ├── data.js # Product data and helper functions
│ │ ├── main.js # Main JavaScript logic
│ │ └── cart.js # Cart management functions
│ │
│ └── images/ # Image assets (favicon, etc.)
│
└── README.md # Project documentation

**Note:** The `assets/` directory has been corrected from the previous misspelled `assests/` folder.

## How to Use

1. Clone or download the project files
2. Open `index.html` in a web browser
3. Browse products, add items to cart, and test the checkout flow

## Key Features Implementation

### Product Data

- Static product data stored in `data.js`
- 12 computer accessory products across 7 categories
- Featured products marked for homepage display

### Shopping Cart

- Add/remove items from cart
- Update quantities
- Persistent cart using localStorage
- Real-time price calculation

### Responsive Design

- Mobile-first approach
- Bootstrap grid system for layout
- Responsive product cards (1-4 columns based on screen size)

### Filtering & Sorting

- Filter products by category
- Sort by price (low to high, high to low)
- Dynamic URL parameters for category filtering

## Browser Compatibility

Tested and working on:

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for educational and portfolio purposes. Feel free to use and modify as needed.

## Credits

- Product images from Unsplash
- Icons from Bootstrap Icons
- Design and implementation by [Your Name]
