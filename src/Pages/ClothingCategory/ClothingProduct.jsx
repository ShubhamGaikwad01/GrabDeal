import { allProducts } from "../../Data/Products";
import Card from "../../Common/Card/Card";
import NoProductInCategory from "../NoProducts/NoProductInCategory";
import ArrowButton from "../../Common/ArrowButton/ArrowButton";
import "../../Common/CardContainerCss/CardContainer.css";

const ClothingProduct = ({ addToCart, cartProducts, addToWishlist, wishlistProduct, removeFromWishlist }) => {
    const clothingProduct = allProducts.filter(
        (product) => product.type === "clothing"
    );

    return (
        <div className="products-rendering-container">
            <ArrowButton />
            {clothingProduct.length > 0 ? (
                <Card title="Clothes" products={clothingProduct} cartProducts={cartProducts} addToCart={addToCart} addToWishlist={addToWishlist} wishlistProduct={wishlistProduct} removeFromWishlist={removeFromWishlist} />
            ) : (
                <NoProductInCategory />
            )}
        </div>
    );
};

export default ClothingProduct;
