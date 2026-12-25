
import { useState } from "react";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import SearchedProduct from "./Pages/SearchedProducts/SearchedProduct";
import Main from "./Main/Main";
import Header from "./Components/Header/Header";
import Footer from "./Components/Footer/Footer";
import About from "./Pages/About/About";
import Support from "./Pages/Support/Support";
import MobileProduct from "./Pages/MobilesCategory/MobileProduct";
import ClothingProduct from "./Pages/ClothingCategory/ClothingProduct";
import ElectronicProduct from "./Pages/ElectronicsCategory/ElectronicProduct";
import FootwearProduct from "./Pages/FootwearCategory/FootwearProduct";
import AllProducts from "./Pages/AllProducts/AllProducts";
import HomeFurnitureProduct from "./Pages/HomeFurnitureCategory/HomeFurnitureProduct";
import Cart from "./Pages/Cart/Cart";
import Wishlistcart from "./Pages/WishlistCart/Wishlistcart";
import BeautyProduct from "./Pages/BeautyCategory/BeautyProduct";
import CheckoutForm from "./Pages/CheckoutForm/CheckoutForm";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ScrollToTop from "./Components/ScrollToTop/ScrollToTop";

const App = () => {

  const [cartProducts, setCartProducts] = useState([]);
  const [wishlistProduct, setWishlistProduct] = useState([]);

  const MAX_QUANTITY = 5;

  const addToWishlist = (product) => {
    const alreadyExists = wishlistProduct.some(
      (item) => item.id === product.id
    );

    if (alreadyExists) return;

    setWishlistProduct((prev) => [...prev, product]);

    toast.success("Product added to Wishlist!");
  };

  const removeFromWishlist = (id) => {
    setWishlistProduct((prev) =>
      prev.filter((item) => item.id !== id)
    );

    toast.info("Product removed from Wishlist!");
  };

  const addToCart = (product) => {
    const existingProduct = cartProducts.find(
      (item) => item.id === product.id
    );

    if (existingProduct?.quantity >= MAX_QUANTITY) {
      toast.info("Maximum quantity limit reached!");
      return;
    }

    setCartProducts((prev) => {
      const exists = prev.some(
        (item) => item.id === product.id
      );

      if (exists) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });

    toast.success("Product added to Cart!");
  };

  const removeFromCart = (product) => {
    setCartProducts((prev) =>
      prev.filter((item) => item.id !== product.id)
    );

    toast.info("Product removed from Cart!");
  };

  const clearCart = () => {
    setCartProducts([]);
  };

  const increaseQuantity = (product) => {
    setCartProducts((prev) =>
      prev.map((item) =>
        item.id === product.id && item.quantity < MAX_QUANTITY
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (product) => {
    setCartProducts((prev) =>
      prev.map((item) =>
        item.id === product.id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  return (
    <div className="mainComponent">

      <ToastContainer 
        position="top-right"
        autoClose={1500}
        theme="colored"
      />

      <ScrollToTop />

      <Header
        count={cartProducts.reduce(
          (total, product) => total + product.quantity,
          0
        )}
        wishlistCount={wishlistProduct.length}
      />

      <Routes>

        <Route
          path="/"
          element={
            <Main
              addToCart={addToCart}
              cartProducts={cartProducts}
              addToWishlist={addToWishlist}
              removeFromWishlist={removeFromWishlist}
              wishlistProduct={wishlistProduct}
            />
          }
        />

        <Route path="/about" element={<About />} />

        <Route path="/support" element={<Support />} />

        <Route
          path="/search"
          element={
            <SearchedProduct
              cartProducts={cartProducts}
              addToCart={addToCart}
              addToWishlist={addToWishlist}
              removeFromWishlist={removeFromWishlist}
              wishlistProduct={wishlistProduct}
            />
          }
        />

        <Route
          path="/wishlistcart"
          element={
            <Wishlistcart
              wishlistProduct={wishlistProduct}
              addToCart={addToCart}
              removeFromWishlist={removeFromWishlist}
            />
          }
        />

        <Route
          path="/cart"
          element={
            <Cart
              cartProducts={cartProducts}
              removeFromCart={removeFromCart}
              increaseQuantity={increaseQuantity}
              decreaseQuantity={decreaseQuantity}
            />
          }
        />

        <Route
          path="/mobiles"
          element={
            <MobileProduct
              wishlistProduct={wishlistProduct}
              cartProducts={cartProducts}
              addToCart={addToCart}
              addToWishlist={addToWishlist}
              removeFromWishlist={removeFromWishlist}
            />
          }
        />

        <Route
          path="/clothing"
          element={
            <ClothingProduct
              wishlistProduct={wishlistProduct}
              cartProducts={cartProducts}
              addToCart={addToCart}
              addToWishlist={addToWishlist}
              removeFromWishlist={removeFromWishlist}
            />
          }
        />

        <Route
          path="/electronics"
          element={
            <ElectronicProduct
              wishlistProduct={wishlistProduct}
              cartProducts={cartProducts}
              addToCart={addToCart}
              addToWishlist={addToWishlist}
              removeFromWishlist={removeFromWishlist}
            />
          }
        />

        <Route
          path="/footwear"
          element={
            <FootwearProduct
              wishlistProduct={wishlistProduct}
              cartProducts={cartProducts}
              addToCart={addToCart}
              addToWishlist={addToWishlist}
              removeFromWishlist={removeFromWishlist}
            />
          }
        />

        <Route
          path="/allProducts"
          element={
            <AllProducts
              wishlistProduct={wishlistProduct}
              cartProducts={cartProducts}
              addToCart={addToCart}
              addToWishlist={addToWishlist}
              removeFromWishlist={removeFromWishlist}
            />
          }
        />

        <Route
          path="/homeFurnitureProduct"
          element={
            <HomeFurnitureProduct
              wishlistProduct={wishlistProduct}
              cartProducts={cartProducts}
              addToCart={addToCart}
              addToWishlist={addToWishlist}
              removeFromWishlist={removeFromWishlist}
            />
          }
        />

        <Route
          path="/beautyProducts"
          element={
            <BeautyProduct
              wishlistProduct={wishlistProduct}
              cartProducts={cartProducts}
              addToCart={addToCart}
              addToWishlist={addToWishlist}
              removeFromWishlist={removeFromWishlist}
            />
          }
        />

        <Route
          path="/checkoutForm"
          element={<CheckoutForm clearCart={clearCart} />}
        />

      </Routes>

      <Footer />

    </div>
  );
};

export default App;
