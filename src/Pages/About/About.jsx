import "./About.css";

const About = () => {
    return (
        <div className="about-page">
            <section className="about-hero">
                <div className="about-hero-content">
                    <p className="about-small-title">Welcome To GrabDeal</p>
                    <h1>Shopping Made Simple</h1>
                    <p>Discover quality products, great deals, and a smooth shopping experience — all in one place.</p>
                </div>
            </section>
            <section className="about-section">
                <div className="about-image">
                    <img src="/image/About_shopping_bg.png" alt="Shopping" />
                </div>
                <div className="about-content">
                    <p className="about-heading">About Us</p>
                    <h2>Your Everyday Shopping Partner</h2>
                    <p>GrabDeal is an online shopping platform created to make everyday shopping easier and more convenient.</p>
                    <p>We bring different categories of products together in one place, helping customers discover products and find deals without making the shopping process complicated.</p>
                    <p>Our goal is to create a clean, simple, and user-friendly shopping experience for everyone.</p>
                </div>
            </section>
            <section className="about-features">
                <div className="about-title">
                    <p>Why GrabDeal?</p>
                    <h2>Everything You Need in One Place</h2>
                </div>
                <div className="feature-container">
                    <div className="feature-card">
                        <i className="fa-solid fa-tags"></i>
                        <h3>Great Deals</h3>
                        <p>Find attractive deals and offers across different product categories.</p>
                    </div>
                    <div className="feature-card">
                        <i className="fa-solid fa-cart-shopping"></i>
                        <h3>Easy Shopping</h3>
                        <p>Browse products and add your favorite items to your cart with ease.</p>
                    </div>
                    <div className="feature-card">
                        <i className="fa-solid fa-shield-halved"></i>
                        <h3>Best Experience</h3>
                        <p>We focus on providing a trusted, simple and reliable shopping experience.</p>
                    </div>
                </div>
            </section>
            <section className="about-stats">
                <div className="stat">
                    <h2>150+</h2>
                    <p>Products</p>
                </div>
                <div className="stat">
                    <h2>5+</h2>
                    <p>Categories</p>
                </div>
                <div className="stat">
                    <h2>24/7</h2>
                    <p>Support</p>
                </div>
                <div className="stat">
                    <h2>100%</h2>
                    <p>Clean Experience</p>
                </div>
            </section>
        </div>
    );
};

export default About;
