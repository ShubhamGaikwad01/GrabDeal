import { allProducts } from "../../Data/Products";
import ArrowButton from "../../Common/ArrowButton/ArrowButton";
import Card from "../../Common/Card/Card";
import NoProductInCategory from "../NoProducts/NoProductInCategory";
import "../../Common/CardContainerCss/CardContainer.css";

const BeautyProduct = ({ addToCart, cartProducts, addToWishlist, wishlistProduct, removeFromWishlist }) => {
    const beautyProducts = allProducts.filter(
        (product) => product.type === "beauty"
    );

    return (
        <div className="products-rendering-container">
            <ArrowButton />
            {beautyProducts.length > 0 ? (
                <Card title="Beauty Products" products={beautyProducts} cartProducts={cartProducts} addToCart={addToCart} addToWishlist={addToWishlist} wishlistProduct={wishlistProduct} removeFromWishlist={removeFromWishlist} />
            ) : (
                <NoProductInCategory />
            )}
        </div>
    );
};

export default BeautyProduct;
