import "./Main.css";
import AdSection from "../Components/AdvertisementSection/AdSection";
import ProductsCategories from "../Components/ProductsCategories/ProductsCategories";
import NewArrival from "../Components/NewArrivals/NewArrival";
import GreetComponent from "../Components/GreetComponent/GreetComponent";
import TopSellingProduct from "../Components/TopSellingProduct/TopSellingProduct";
import Service from "../Components/Service/Service";

const Main = ({ cartProducts, addToCart, addToWishlist, wishlistProduct, removeFromWishlist }) => {
    return (
        <div>
            <GreetComponent />
            <AdSection />
            <TopSellingProduct cartProducts={cartProducts} addToCart={addToCart} addToWishlist={addToWishlist} wishlistProduct={wishlistProduct} removeFromWishlist={removeFromWishlist} />
            <ProductsCategories />
            <NewArrival cartProducts={cartProducts} addToCart={addToCart} addToWishlist={addToWishlist} wishlistProduct={wishlistProduct} removeFromWishlist={removeFromWishlist} />
            <Service />
        </div>
    );
};

export default Main;
