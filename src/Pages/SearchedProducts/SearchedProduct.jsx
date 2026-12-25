import { useLocation } from "react-router-dom";
import { allProducts } from "../../Data/Products";
import Card from "../../Common/Card/Card";
import ProductNotFound from "../ProductNotFound/ProductNotFound";
import ArrowButton from "../../Common/ArrowButton/ArrowButton";
import "../../Common/CardContainerCss/CardContainer.css";

const SearchedProduct = ({ addToCart, cartProducts, addToWishlist, wishlistProduct, removeFromWishlist }) => {
    const location = useLocation();

    const searchText = new URLSearchParams(location.search).get("q") || "";

    const filteredProducts = allProducts.filter((product) => {
        return (
            product.name.toLowerCase().includes(searchText.toLowerCase()) ||
            product.keywords.toLowerCase().includes(searchText.toLowerCase())
        );
    });

    return (
        <div className="products-rendering-container">
            <ArrowButton />

            {filteredProducts.length > 0 ? (
                <Card title="Search Result" products={filteredProducts} cartProducts={cartProducts} addToCart={addToCart} addToWishlist={addToWishlist} wishlistProduct={wishlistProduct} removeFromWishlist={removeFromWishlist} />
            ) : (
                <ProductNotFound searchText={searchText} />
            )}
        </div>
    );
};

export default SearchedProduct;
