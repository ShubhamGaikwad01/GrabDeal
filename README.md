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
EcommerceWeb/
│
├── public/
│   ├── image/
│   │   ├── About_shopping_bg.png
│   │   ├── Adsection_image.png
│   │   ├── Amazon_alexa.png
│   │   ├── Apple_airpods_headphone.png
│   │   ├── Apple_airpods_pro_2.png
│   │   ├── Apple_charger.png
│   │   ├── Apple_watch.png
│   │   ├── Beats_solo_4_headphone.png
│   │   ├── Beauty_background.png
│   │   ├── Black_white_stripped_sweatshirt.png
│   │   ├── Blue_cheques_shirt.png
│   │   ├── Brown_bodycon_onepiece.png
│   │   ├── Brown_textured_shirt.png
│   │   ├── Casual_backpack.png
│   │   ├── Chequed_white_and_sky_shirt.png
│   │   ├── Chocolate_brown_bodycon_minidress.png
│   │   ├── Chocolate_brown_short_dress.png
│   │   ├── Clothing_background.png
│   │   ├── Ecommerce_main_bg.png
│   │   ├── Electronics_background.png
│   │   ├── Evofox_gaming_mouse.png
│   │   ├── Footwear_background.png
│   │   ├── Gaming_headphone.png
│   │   ├── Gaming_keyboard.png
│   │   ├── Gaming_mouse_white.png
│   │   ├── Google_pixel_9_pro.png
│   │   ├── Home_and_furniture_background.png
│   │   ├── Hotpink_minidress.png
│   │   ├── Inners_with_shorts_set_womens.png
│   │   ├── Iphone_13.png
│   │   ├── Iphone_16.png
│   │   ├── Iphone_16_pro_max.png
│   │   ├── Iphone_17_pro_max.png
│   │   ├── Iqoo_15_ultra.png
│   │   ├── Jbl_flip_5_bluetooth_speaker.png
│   │   ├── Jbl_vibe_200_tws.png
│   │   ├── Jbl_vibe_900.png
│   │   ├── Jbl_wireless_headphones_sky.png
│   │   ├── Lakme_liquid_foundation.png
│   │   ├── Lenovo_laptop_slim3.png
│   │   ├── Magsafe_powerbank.png
│   │   ├── Mamaearth_vitamine_c_serum.png
│   │   ├── Maybelline_fitme_compact_powder.png
│   │   ├── Maybelline_sensational_maskara.png
│   │   ├── Mens_baggy_grey_jeans.png
│   │   ├── Mens_baggy_sky_jeans.png
│   │   ├── Mens_formal_trousers.png
│   │   ├── Mens_hoodie.png
│   │   ├── Mens_stripped_shirt_with_inners.png
│   │   ├── Mi_phone_13.png
│   │   ├── Mobiles_background.png
│   │   ├── Multifunctional_backpack.png
│   │   ├── New_arrival_bg.jpg
│   │   ├── Nike_air_monarch_shoes.png
│   │   ├── Nike_air_shoes_bw.png
│   │   ├── Nivea_soft_moisturiser.png
│   │   ├── Oneplus_12.png
│   │   ├── Realme_buds_air7.png
│   │   ├── Realme_buds_t110.png
│   │   ├── Redmi_15.png
│   │   ├── Red_deep_neck_minidress.png
│   │   ├── Red_shirt_with_inners.png
│   │   ├── Samsung_galaxy_s25_ultra.png
│   │   ├── Samsung_galaxy_s26_ultra.png
│   │   ├── Silver_and_black_analogue_watch.png
│   │   ├── Sky_stripped_shirt.png
│   │   ├── Stainless_steel_analogue_watch.png
│   │   ├── White_sneakers.png
│   │   ├── Wired_headphone.png
│   │   ├── Womens_bodycon_red_minidress.png
│   │   ├── Womens_onepiece_frock.png
│   │   ├── Xiaomi_14_ultra.png
│   │   ├── Xiaomi_15.png
│   │   └── Xiaomi_15_ultra.png
│   │
│   ├── Screenshots/
│   │   ├── About.png
│   │   ├── All_products.png
│   │   ├── Checkout_form.png
│   │   ├── Empty_shopping_cart.png
│   │   ├── Empty_wishlist_cart.png
│   │   ├── Home_page.png
│   │   ├── No_products_in_category.png
│   │   ├── Searched_product.png
│   │   ├── Searched_product_not_found.png
│   │   ├── Shopping_cart.png
│   │   ├── Support.png
│   │   └── Wishlist_cart.png
│   │
│   └── faviconGD.jpg
│
├── src/
│   │
│   ├── assets/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   │
│   ├── Common/
│   │   ├── ArrowButton/
│   │   ├── Button/
│   │   ├── Card/
│   │   └── CardContainerCss/
│   │
│   ├── Components/
│   │   ├── AdvertisementSection/
│   │   ├── Footer/
│   │   ├── GreetComponent/
│   │   ├── Header/
│   │   ├── NewArrivals/
│   │   ├── ProductsCategories/
│   │   ├── ScrollToTop/
│   │   ├── Service/
│   │   └── TopSellingProduct/
│   │
│   ├── Data/
│   │   ├── Categories.jsx
│   │   └── Products.jsx
│   │
│   ├── Main/
│   │   ├── Main.jsx
│   │   └── Main.css
│   │
│   ├── Pages/
│   │   ├── About/
│   │   ├── AllProducts/
│   │   ├── BeautyCategory/
│   │   ├── Cart/
│   │   ├── CheckoutForm/
│   │   ├── ClothingCategory/
│   │   ├── ElectronicsCategory/
│   │   ├── FootwearCategory/
│   │   ├── HomeFurnitureCategory/
│   │   ├── MobilesCategory/
│   │   ├── NoProducts/
│   │   ├── ProductNotFound/
│   │   ├── SearchedProducts/
│   │   ├── Support/
│   │   └── WishlistCart/
│   │
│   ├── App.jsx
│   ├── App.css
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

## 🔮 Future Improvements

- Backend integration for managing products and users.
- Database integration for storing product and customer information.
- User authentication and authorization.
- Online payment gateway integration.
- Order management and order tracking functionality.

## 👨‍💻 Author

**Shubham Gaikwad**

React Frontend Developer

- **GitHub:** [GitHub Profile](https://github.com/ShubhamGaikwad01)
- **LinkedIn:** [LinkedIn Profile](https://www.linkedin.com/)

---

⭐ If you find this project interesting, feel free to explore the repository and share your feedback!

_Developed with React, JavaScript, and CSS._
