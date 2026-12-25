import Card from "../../Common/Card/Card";
import { allProducts } from "../../Data/Products";
import ArrowButton from "../../Common/ArrowButton/ArrowButton";
import "../../Common/CardContainerCss/CardContainer.css";

const AllProducts = ({ addToCart, cartProducts, addToWishlist, wishlistProduct, removeFromWishlist }) => {
    return (
        <div className="products-rendering-container">
            <ArrowButton />
            <Card products={allProducts} title="All Products" cartProducts={cartProducts} addToCart={addToCart} addToWishlist={addToWishlist} wishlistProduct={wishlistProduct} removeFromWishlist={removeFromWishlist} />
        </div>
    );
};

export default AllProducts;
