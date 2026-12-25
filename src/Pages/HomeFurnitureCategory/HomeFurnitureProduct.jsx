import { allProducts } from "../../Data/Products";
import Card from "../../Common/Card/Card";
import NoProductInCategory from "../NoProducts/NoProductInCategory";
import ArrowButton from "../../Common/ArrowButton/ArrowButton";
import "../../Common/CardContainerCss/CardContainer.css";

const HomeFurnitureProduct = ({ addToCart, cartProducts, addToWishlist, wishlistProduct, removeFromWishlist }) => {
    const homeFurnitureProduct = allProducts.filter(
        (product) => product.type === "homeFurniture"
    );

    return (
        <div className="products-rendering-container">
            <ArrowButton />
            {homeFurnitureProduct.length > 0 ? (
                <Card title="Home & Furniture" products={homeFurnitureProduct} cartProducts={cartProducts} addToCart={addToCart} addToWishlist={addToWishlist} wishlistProduct={wishlistProduct} removeFromWishlist={removeFromWishlist} />
            ) : (
                <NoProductInCategory />
            )}
        </div>
    );
};

export default HomeFurnitureProduct;
