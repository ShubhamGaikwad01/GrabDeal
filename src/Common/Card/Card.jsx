import "./Card.css";
import Button from "../Button/Button";

const Card = ({ products, title, addToCart, addToWishlist, removeFromWishlist, cartProducts, wishlistProduct }) => {
    return (
        <div className="card-container">
            <div className="card-title-container">
                <h1 className="card-title">{title}</h1>
            </div>
            <div className="cards-container">
                {products.map((product) => {
                    const isAddedToCart = cartProducts?.some((item) => item.id === product.id);
                    const isAddedToWishlist = wishlistProduct?.some((item) => item.id === product.id);
                    const handleWishlist = () => {
                        if (isAddedToWishlist) {
                            removeFromWishlist(product.id);
                        } else {
                            addToWishlist(product);
                        }
                    };
                    return (
                        <div className="single-card" key={product.id}>
                            <div className="card">
                                <div className="card-image-container">
                                    <i className={`fa-heart ${isAddedToWishlist ? "fa-solid active-heart" : "fa-regular"}`} onClick={handleWishlist} title="Add to Wishlist"></i>
                                    <img src={product.image} alt={product.name} />
                                </div>
                                <div className="card-info-container">
                                    <p>{product.name}</p>
                                    <div className="price-container">
                                        <p>₹ {product.price}</p>
                                        <p>₹ {product.discount}</p>
                                    </div>
                                    <p>{product.description}</p>
                                    <div className="cart-button">
                                        <Button text={isAddedToCart ? "Added to Cart" : "Add To Cart"} onClick={() => addToCart(product)} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Card;
