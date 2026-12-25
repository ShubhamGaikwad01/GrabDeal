import { allProducts } from "../../Data/Products";
import Card from "../../Common/Card/Card";
import NoProductInCategory from "../NoProducts/NoProductInCategory";
import ArrowButton from "../../Common/ArrowButton/ArrowButton";
import "../../Common/CardContainerCss/CardContainer.css";

const ElectronicProduct = ({ addToCart, cartProducts, addToWishlist, wishlistProduct, removeFromWishlist }) => {
    const electronicProducts = allProducts.filter(
        (product) => product.type === "electronics"
    );

    return (
        <div className="products-rendering-container">
            <ArrowButton />
            {electronicProducts.length > 0 ? (
                <Card title="Electronics" products={electronicProducts} cartProducts={cartProducts} addToCart={addToCart} addToWishlist={addToWishlist} wishlistProduct={wishlistProduct} removeFromWishlist={removeFromWishlist} />
            ) : (
                <NoProductInCategory />
            )}
        </div>
    );
};

export default ElectronicProduct;
