import { allProducts } from "../../Data/Products";
import Card from "../../Common/Card/Card";
import ArrowButton from "../../Common/ArrowButton/ArrowButton";
import NoProductInCategory from "../NoProducts/NoProductInCategory";
import "../../Common/CardContainerCss/CardContainer.css";

const MobileProduct = ({ addToCart, cartProducts, addToWishlist, wishlistProduct, removeFromWishlist }) => {
    const mobileProducts = allProducts.filter(
        (product) => product.type === "mobile"
    );

    return (
        <div className="products-rendering-container">
            <ArrowButton />
            {mobileProducts.length > 0 ? (
                <Card title="Mobiles" products={mobileProducts} cartProducts={cartProducts} addToCart={addToCart} addToWishlist={addToWishlist} wishlistProduct={wishlistProduct} removeFromWishlist={removeFromWishlist} />
            ) : (
                <NoProductInCategory />
            )}
        </div>
    );
};

export default MobileProduct;
