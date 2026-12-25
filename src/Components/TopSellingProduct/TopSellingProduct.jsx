import { topSellingProducts } from "../../Data/Products";
import Card from "../../Common/Card/Card";
import "./TopSellingProduct.css";

const TopSellingProduct = ({ cartProducts, addToCart, addToWishlist, wishlistProduct, removeFromWishlist }) => {
    return (
        <Card title="Top Sellers" products={topSellingProducts} cartProducts={cartProducts} addToCart={addToCart} addToWishlist={addToWishlist} wishlistProduct={wishlistProduct} removeFromWishlist={removeFromWishlist} />
    );
};

export default TopSellingProduct;
