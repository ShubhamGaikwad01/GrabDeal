import { useNavigate } from "react-router-dom";
import Button from "../../Common/Button/Button";
import "./WishlistCart.css";

const Wishlistcart = ({ wishlistProduct, addToCart, removeFromWishlist }) => {
    const navigate = useNavigate();

    const handleAddToCart = (product) => {
        addToCart(product);
        removeFromWishlist(product.id);
    };

    const handleRemove = (id) => {
        removeFromWishlist(id);
    };

    return (
        <div className="wishlist-page">
            <div className="wishlist-heading">
                <h1>Wishlist</h1>
                <p>{wishlistProduct.length} items saved for later</p>
            </div>

            {wishlistProduct.length > 0 ? (
                <div className="wishlist-layout">
                    <div className="wishlist-products-list">
                        {wishlistProduct.map((product) => (
                            <div className="wishlist-product" key={product.id}>
                                <div className="wishlist-product-image">
                                    <img src={product.image} alt={product.name} />
                                </div>

                                <div className="wishlist-product-info">
                                    <h3>{product.name}</h3>
                                    <p>{product.description}</p>
                                    <h4>₹ {product.price.toLocaleString()}</h4>

                                    <div className="wishlist-product-btn">
                                        <Button
                                            text={<><i className="fa-solid fa-cart-shopping"></i>{" "}Add Product to Cart</>}
                                            onClick={() => handleAddToCart(product)}
                                        />

                                        <Button
                                            text={<><i className="fa-solid fa-trash"></i>{" "}Remove</>}
                                            onClick={() => handleRemove(product.id)}
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}

                        <Button
                            text={<><i className="fa-solid fa-arrow-left"></i>{" "}Add Products</>}
                            onClick={() => navigate("/allProducts")}
                        />
                    </div>
                </div>
            ) : (
                <div className="wishlist-empty">
                    <i className="fa-regular fa-heart"></i>
                    <h2>Your wishlist is empty</h2>
                    <p>Save your favourite products here and find them whenever you need them.</p>
                    <Button
                        text="Add Products"
                        onClick={() => navigate("/allProducts")}
                    />
                </div>
            )}
        </div>
    );
};

export default Wishlistcart;
