import "./Cart.css";
import { useNavigate } from "react-router-dom";
import Button from "../../Common/Button/Button";

const Cart = ({ cartProducts, removeFromCart, increaseQuantity, decreaseQuantity }) => {
    const navigate = useNavigate();

    const subtotal = cartProducts.reduce(
        (total, product) => total + product.price * product.quantity,
        0
    );

    const totalItems = cartProducts.reduce(
        (total, product) => total + product.quantity,
        0
    );

    return (
        <div className="product-cart-page">
            <div className="cart-heading">
                <h1>Shopping cart</h1>
                <p>{totalItems} items in cart</p>
            </div>

            {cartProducts.length > 0 ? (
                <div className="cart-layout">
                    <div className="cart-products-list">
                        {cartProducts.map((product) => (
                            <div className="cart-product" key={product.id}>
                                <div className="cart-product-image">
                                    <img src={product.image} alt={product.name} />
                                </div>

                                <div className="cart-product-info">
                                    <h3>{product.name}</h3>
                                    <p>{product.description}</p>
                                    <h4>₹ {product.price.toLocaleString()}</h4>

                                    <div className="quantity-container">
                                        <button onClick={() => decreaseQuantity(product)}> - </button>
                                        <span>{product.quantity}</span>
                                        <button onClick={() => increaseQuantity(product)}> + </button>
                                    </div>

                                    <Button
                                        text={<><i className="fa-solid fa-trash"></i>{" "}Remove</>}
                                        className="remove-cart-btn"
                                        onClick={() => removeFromCart(product)}
                                    />
                                </div>
                            </div>
                        ))}

                        <Button
                            text={<><i className="fa-solid fa-arrow-left"></i>{" "}Add more products</>}
                            className="continue-shopping-btn"
                            onClick={() => navigate("/allProducts")}
                        />
                    </div>

                    <div className="cart-summary">
                        <h2>Order summary</h2>

                        <div className="summary-row">
                            <span>Total items</span>
                            <span>{totalItems}</span>
                        </div>

                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>₹ {subtotal.toLocaleString()}</span>
                        </div>

                        <div className="summary-row">
                            <span>Delivery</span>
                            <span className="free-delivery">Free</span>
                        </div>

                        <div className="summary-total">
                            <span>Total</span>
                            <span>₹ {subtotal.toLocaleString()}</span>
                        </div>

                        <Button
                            text={<>Proceed to checkout{" "}<i className="fa-solid fa-arrow-right"></i></>}
                            className="checkout-btn"
                            onClick={() => navigate("/checkoutForm")}
                        />

                        <p className="secure-message">
                            <i className="fa-solid fa-shield-halved"></i>{" "}Safe and secure shopping
                        </p>
                    </div>
                </div>
            ) : (
                <div className="empty-cart">
                    <i className="fa-solid fa-cart-shopping"></i>
                    <h2>Your cart is empty</h2>
                    <p>Discover something you'll love at GrabDeal.</p>

                    <Button
                        text="Browse Products"
                        className="checkout-btn"
                        onClick={() => navigate("/allProducts")}
                    />
                </div>
            )}
        </div>
    );
};

export default Cart;
