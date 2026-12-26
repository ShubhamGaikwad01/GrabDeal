# 🛍️ GrabDeal – E-commerce Web Application

GrabDeal is a React-based e-commerce web application built using React and Vite. It provides an interactive shopping experience where users can browse products, explore different categories, search for products, manage their shopping cart, and maintain a wishlist.

The application focuses on reusable components, client-side navigation, state management, toast notifications, and responsive UI design.

## ✨ Features

- **Home Page:** Displays an advertisement banner, product categories, new arrivals, and top-selling products.
- **Product Browsing:** Browse all available products and explore different product categories.
- **Product Search:** Search for products using available product information.
- **Shopping Cart:** Add products to the cart and remove them when needed.
- **Wishlist Management:** Add products to the wishlist and remove saved products.
- **Quantity Management:** Increase or decrease product quantities and automatically calculate the cart subtotal.
- **Checkout Form:** Collect customer and delivery information through a checkout form.
- **Toast Notifications:** Displays instant notifications when products are added to or removed from the cart and wishlist.
- **Scroll to Top:** Automatically scroll to the top when navigating between pages.
- **About Page:** Provides information about the GrabDeal application.
- **Support Page:** Displays customer support information and available services.
- **Fallback Screens:** Display appropriate messages for unavailable products and empty product categories.
- **Reusable Components:** Common Button, ArrowButton, and Card components for consistent UI development.
- **Responsive Design:** Provides a user-friendly layout across different screen sizes.

## 🛠️ Tech Stack

| Technology         | Purpose                                          |
| ------------------ | ------------------------------------------------ |
| React              | Building reusable user interface components      |
| React DOM          | Rendering React components in the browser        |
| JavaScript (ES6+)  | Application logic and functionality              |
| HTML5              | Structuring web pages                            |
| CSS3               | Styling and responsive layouts                   |
| React Router DOM   | Client-side routing and navigation               |
| React Toastify     | Displaying toast notifications and user feedback |
| Vite               | Development server and production build tool     |
| ESLint             | Code quality and error checking                  |
| Visual Studio Code | Development environment                          |

## 📁 Project Structure

```text
GrabDeal/
│
├── public/
│   │
│   ├── image/
│   │   └── (Product images, category backgrounds, and website images)
│   │
│   └── Screenshots/
│       ├── About.png
│       ├── All_products.png
│       ├── Checkout_form.png
│       ├── Empty_shopping_cart.png
│       ├── Empty_wishlist_cart.png
│       ├── Home_page.png
│       ├── No_products_in_category.png
│       ├── Searched_product.png
│       ├── Searched_product_not_found.png
│       ├── Shopping_cart.png
│       ├── Support.png
│       └── Wishlist_cart.png
│
├── src/
│   │
│   ├── assets/
│   │   └── favicon.jpg
│   │
│   ├── Common/
│   │   ├── ArrowButton/
│   │   │   ├── ArrowButton.css
│   │   │   └── ArrowButton.jsx
│   │   │
│   │   ├── Button/
│   │   │   ├── Button.css
│   │   │   └── Button.jsx
│   │   │
│   │   ├── Card/
│   │   │   ├── Card.css
│   │   │   └── Card.jsx
│   │   │
│   │   └── CardContainerCss/
│   │       └── CardContainer.css
│   │
│   ├── Components/
│   │   ├── AdvertisementSection/
│   │   │   ├── AdSection.css
│   │   │   └── AdSection.jsx
│   │   │
│   │   ├── Footer/
│   │   │   ├── Footer.css
│   │   │   └── Footer.jsx
│   │   │
│   │   ├── GreetComponent/
│   │   │   ├── GreetComponent.css
│   │   │   └── GreetComponent.jsx
│   │   │
│   │   ├── Header/
│   │   │   ├── Header.css
│   │   │   └── Header.jsx
│   │   │
│   │   ├── NewArrivals/
│   │   │   ├── NewArrival.css
│   │   │   └── NewArrival.jsx
│   │   │
│   │   ├── ProductsCategories/
│   │   │   ├── ProductsCategories.css
│   │   │   └── ProductsCategories.jsx
│   │   │
│   │   ├── ScrollToTop/
│   │   │   └── ScrollToTop.jsx
│   │   │
│   │   ├── Service/
│   │   │   ├── Service.css
│   │   │   └── Service.jsx
│   │   │
│   │   └── TopSellingProduct/
│   │       ├── TopSellingProduct.css
│   │       └── TopSellingProduct.jsx
│   │
│   ├── Data/
│   │   ├── Categories.jsx
│   │   └── Products.jsx
│   │
│   ├── Main/
│   │   ├── Main.css
│   │   └── Main.jsx
│   │
│   ├── Pages/
│   │   ├── About/
│   │   │   ├── About.css
│   │   │   └── About.jsx
│   │   │
│   │   ├── AllProducts/
│   │   │   └── AllProducts.jsx
│   │   │
│   │   ├── BeautyCategory/
│   │   │   └── BeautyProduct.jsx
│   │   │
│   │   ├── Cart/
│   │   │   ├── Cart.css
│   │   │   └── Cart.jsx
│   │   │
│   │   ├── CheckoutForm/
│   │   │   ├── CheckoutForm.css
│   │   │   └── CheckoutForm.jsx
│   │   │
│   │   ├── ClothingCategory/
│   │   │   └── ClothingProduct.jsx
│   │   │
│   │   ├── ElectronicsCategory/
│   │   │   └── ElectronicProduct.jsx
│   │   │
│   │   ├── FootwearCategory/
│   │   │   └── FootwearProduct.jsx
│   │   │
│   │   ├── HomeFurnitureCategory/
│   │   │   └── HomeFurnitureProduct.jsx
│   │   │
│   │   ├── MobilesCategory/
│   │   │   └── MobileProduct.jsx
│   │   │
│   │   ├── NoProducts/
│   │   │   ├── NoProductInCategory.css
│   │   │   └── NoProductInCategory.jsx
│   │   │
│   │   ├── ProductNotFound/
│   │   │   ├── ProductNotFound.css
│   │   │   └── ProductNotFound.jsx
│   │   │
│   │   ├── SearchedProducts/
│   │   │   └── SearchedProduct.jsx
│   │   │
│   │   ├── Support/
│   │   │   ├── Support.css
│   │   │   └── Support.jsx
│   │   │
│   │   └── WishlistCart/
│   │       ├── WishlistCart.css
│   │       └── WishlistCart.jsx
│   │
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── README.md
└── vite.config.js
```

## 🚀 Getting Started

Follow these instructions to run GrabDeal on your local machine.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/ShubhamGaikwad01/GrabDeal.git
```

**2. Navigate to the project directory**

```bash
cd GrabDeal
```

**3. Install project dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the application**

Open the local development URL displayed in your terminal.

Usually:

```text
http://localhost:5173
```

## 📜 Available Scripts

| Command           | Description                              |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Starts the Vite development server.      |
| `npm run build`   | Generates an optimized production build. |
| `npm run preview` | Previews the production build locally.   |
| `npm run lint`    | Checks the code using ESLint.            |

## 📸 Screenshots

Screenshots showcasing the GrabDeal application.

### Home Page

![GrabDeal Home Page](public/Screenshots/Home_page.png)

### About Page

![GrabDeal About Page](public/Screenshots/About.png)

### Support Page

![GrabDeal Support Page](public/Screenshots/Support.png)

### Product Listing

![GrabDeal Product Listing](public/Screenshots/All_products.png)

### Empty Shopping Cart

![GrabDeal Empty Shopping Cart](public/Screenshots/Empty_shopping_cart.png)

### Shopping Cart

![GrabDeal Shopping Cart](public/Screenshots/Shopping_cart.png)

### Empty Wishlist Cart

![GrabDeal Empty Wishlist Cart](public/Screenshots/Empty_wishlist_cart.png)

### Wishlist Cart

![GrabDeal Wishlist Cart](public/Screenshots/Wishlist_cart.png)

### Searched Products

![GrabDeal Searched Products](public/Screenshots/Searched_product.png)

### Searched Product Not Found

![GrabDeal Searched Product Not Found](public/Screenshots/Searched_product_not_found.png)

### No Products In Category

![GrabDeal No Products In Category](public/Screenshots/No_products_in_category.png)

### Checkout Form

![GrabDeal Checkout Form](public/Screenshots/Checkout_form.png)

## 🌐 Live Demo

[Visit GrabDeal](https://grabdeal-ecommerce.netlify.app/)

## 🔗 GitHub Repository

[View GrabDeal Source Code](https://github.com/ShubhamGaikwad01/GrabDeal)

## 👨‍💻 Author

**Shubham Gaikwad**

React Frontend Developer

- **GitHub:** [GitHub Profile](https://github.com/ShubhamGaikwad01)
- **LinkedIn:** [LinkedIn Profile](https://www.linkedin.com/in/shubham-gaikwad-97a7a3256/)

---

⭐ If you find this project interesting, feel free to explore the repository and share your feedback!

_Developed with React, JavaScript, and CSS._
