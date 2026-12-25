import { allProducts } from "../../Data/Products";
import Card from "../../Common/Card/Card";
import NoProductInCategory from "../NoProducts/NoProductInCategory";
import ArrowButton from "../../Common/ArrowButton/ArrowButton";
import "../../Common/CardContainerCss/CardContainer.css";

const FootwearProduct = ({ addToCart, cartProducts, addToWishlist, wishlistProduct, removeFromWishlist }) => {
    const footwearProduts = allProducts.filter(
        (products) => products.type === "footwear"
    );

    return (
        <div className="products-rendering-container">
            <ArrowButton />
            {footwearProduts.length > 0 ? (
                <Card title="Footwear" products={footwearProduts} cartProducts={cartProducts} addToCart={addToCart} addToWishlist={addToWishlist} wishlistProduct={wishlistProduct} removeFromWishlist={removeFromWishlist} />
            ) : (
                <NoProductInCategory />
            )}
        </div>
    );
};

export default FootwearProduct;
