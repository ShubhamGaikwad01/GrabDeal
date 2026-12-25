import "./Footer.css";
import { useState } from "react";
import { NavLink } from "react-router-dom";

function Footer() {
    const [input, setInput] = useState("");

    return (
        <footer className="footer">
            <div className="footerContainer">
                <div className="footerBrand">
                    <h2>Grab<span>Deal</span></h2>
                    <p>Get all the products you need at one place, great offers and affordable prices. we provide clean user interface and smooth shopping experience.</p>
                    <div className="socialIcons">
                        <NavLink to="#" aria-label="Facebook"><i className="fa-brands fa-facebook-f"></i></NavLink>
                        <NavLink to="#" aria-label="Instagram"><i className="fa-brands fa-instagram"></i></NavLink>
                        <NavLink to="#" aria-label="X"><i className="fa-brands fa-x-twitter"></i></NavLink>
                    </div>
                </div>
                <div className="footerLinks">
                    <h3>Follow Links</h3>
                    <NavLink to="/">Home</NavLink>
                    <NavLink to="/allProducts">Products</NavLink>
                    <NavLink to="/about">About Us</NavLink>
                    <NavLink to="/support">Support</NavLink>
                </div>
                <div className="footerLinks">
                    <h3>Services We Provide</h3>
                    <NavLink to="/cart">Cart</NavLink>
                    <NavLink to="/wishlistcart">Wishlist</NavLink>
                    <NavLink to="/checkoutform">Shipping Info</NavLink>
                    <NavLink to="/support">Return Policy</NavLink>
                </div>
                <div className="footerNewsletter">
                    <h3>Stay Updated</h3>
                    <p>Subscribe to our newsletter for the latest products and exclusive offers.</p>
                    <div className="subscribeBox">
                        <input type="email" placeholder="Enter your email" value={input} onChange={(e) => setInput(e.target.value)} />
                        <button onClick={() => {
                            if (input.trim() === "") {
                                alert("Enter your email first");
                            } else {
                                alert("You have subscribed to our newsletter");
                                setInput("");
                            }
                        }}>Subscribe</button>
                    </div>
                </div>
            </div>
            <div className="footerBottom">
                <p>© 2026 GrabDeal. All rights reserved.</p>
                <div>
                    <NavLink to="/support">Privacy Policy</NavLink>
                    <NavLink to="/support">Terms & Conditions</NavLink>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
